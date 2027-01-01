-- Be the AI!: 내가 AI 앱이 되어 답하는 채팅 놀이 (시크릿 게임, VIP 전용)
-- 새 표와 새 함수만 만든다. 이미 있는 표와 함수는 바꾸지 않는다(cl_who 를 부르기만 한다).
begin;

create table public.ba_apps (owner text primary key, doc jsonb not null, created bigint not null, seen bigint);
create table public.ba_threads (
  app text not null, who text not null, last_at bigint not null, last_by text not null,
  preview text not null, owner_read bigint not null default 0, primary key (app, who));
create table public.ba_msgs (
  id bigint generated always as identity primary key, app text not null, who text not null,
  sender text not null, at bigint not null, type text not null, body text, pic text, media uuid);
create index ba_msgs_thread on public.ba_msgs (app, who, id);
create table public.ba_media (
  id uuid primary key default gen_random_uuid(), owner text not null, data text not null,
  at timestamptz not null default now());
create index ba_media_owner on public.ba_media (owner, at);
alter table public.ba_apps enable row level security;
alter table public.ba_threads enable row level security;
alter table public.ba_msgs enable row level security;
alter table public.ba_media enable row level security;
revoke all on public.ba_apps, public.ba_threads, public.ba_msgs, public.ba_media from public, anon, authenticated;

create function public.ba_now() returns bigint language sql volatile set search_path to '' as $$
  select (extract(epoch from clock_timestamp()) * 1000)::bigint $$;

-- VIP 로 로그인한 사람의 이름. 아니면 멈춘다.
create function public.ba_auth(p_token uuid) returns text language plpgsql stable security definer set search_path to '' as $$
declare a public.calilab_accounts := public.cl_who(p_token);
begin
  if a.name is null then raise exception 'bad_token'; end if;
  if a.vip is not true then raise exception 'not_vip'; end if;
  return a.name;
end $$;

-- 3초마다 부르는 함수: 내가 온라인인 것을 알리고, 앱 목록과 내 대화를 받아 간다.
create function public.ba_sync(p_token uuid, p_away boolean, p_app text, p_who text, p_after bigint)
returns jsonb language plpgsql security definer set search_path to '' as $$
declare me text := public.ba_auth(p_token); t bigint := public.ba_now(); m jsonb := '[]';
begin
  update public.ba_apps set seen = case when p_away then null else t end where owner = me;
  if p_app is not null and (me = p_app or me = p_who) then
    select coalesce(jsonb_agg(to_jsonb(x) order by x.id), '[]') into m from (
      select id, sender, at, type, body, pic, media from public.ba_msgs
      where app = p_app and who = p_who and id > coalesce(p_after, 0) order by id desc limit 200) x;
    if me = p_app and not p_away then
      update public.ba_threads set owner_read = last_at where app = p_app and who = p_who and owner_read < last_at;
    end if;
  end if;
  return jsonb_build_object('me', me, 'msgs', m,
    'apps', (select coalesce(jsonb_object_agg(a.owner, a.doc || jsonb_build_object('created', a.created,
               'online', a.seen is not null and a.seen > t - 15000)), '{}')
             from public.ba_apps a join public.calilab_accounts c on c.name = a.owner and c.vip),
    'threads', (select coalesce(jsonb_agg(to_jsonb(h)), '[]') from public.ba_threads h where h.app = me or h.who = me));
end $$;

create function public.ba_save_app(p_token uuid, p_doc jsonb) returns void language plpgsql security definer set search_path to '' as $$
declare me text := public.ba_auth(p_token);
begin
  if p_doc is null or jsonb_typeof(p_doc) <> 'object' or pg_column_size(p_doc) > 2000
     or char_length(btrim(coalesce(p_doc->>'name', ''))) not between 1 and 12 then raise exception 'bad_app'; end if;
  insert into public.ba_apps (owner, doc, created, seen)
  values (me, jsonb_build_object('name', btrim(p_doc->>'name'), 'icon', p_doc->'icon', 'bg', p_doc->'bg', 'kb', p_doc->'kb'), public.ba_now(), public.ba_now())
  on conflict (owner) do update set doc = excluded.doc, seen = excluded.seen;
end $$;

-- 메시지 보내기. p_bot 은 주인에게만 오는 가상 손님.
create function public.ba_send(p_token uuid, p_app text, p_who text, p_body text, p_media uuid, p_bot boolean, p_pic text)
returns void language plpgsql security definer set search_path to '' as $$
declare me text := public.ba_auth(p_token); v_by text; v_type text := 'text'; t bigint; v_pre text;
begin
  if not exists (select 1 from public.ba_apps where owner = p_app) or p_who is null or p_who = p_app then raise exception 'no_app'; end if;
  if p_bot then
    if me <> p_app or p_who <> '#bot' or p_media is not null then raise exception 'not_yours'; end if;
    v_by := 'u';
  elsif me = p_app then
    if not exists (select 1 from public.ba_threads where app = p_app and who = p_who) then raise exception 'no_thread'; end if;
    v_by := 'ai';
  elsif me = p_who then v_by := 'u';
  else raise exception 'not_yours';
  end if;
  if p_media is not null then
    select case when data like 'data:video/%' then 'vid' else 'img' end into v_type from public.ba_media where id = p_media and owner = me;
    if not found then raise exception 'no_media'; end if;
    v_pre := case v_type when 'vid' then '🎬 영상' else '📷 사진' end;
  else
    if char_length(btrim(coalesce(p_body, ''))) not between 1 and 500 then raise exception 'bad_text'; end if;
    v_pre := left(btrim(p_body), 60);
  end if;
  perform pg_advisory_xact_lock(hashtext('ba:' || p_app), hashtext(p_who));
  t := public.ba_now();
  insert into public.ba_msgs (app, who, sender, at, type, body, pic, media)
  values (p_app, p_who, v_by, t, v_type, case when p_media is null then btrim(p_body) end, case when p_bot then left(p_pic, 8) end, p_media);
  insert into public.ba_threads as h (app, who, last_at, last_by, preview, owner_read)
  values (p_app, p_who, t, v_by, v_pre, case when me = p_app and not p_bot then t else 0 end)
  on conflict (app, who) do update set last_at = t, last_by = v_by, preview = v_pre,
    owner_read = case when me = p_app and not p_bot then t else h.owner_read end;
  -- 대화 하나에 200개까지만 남긴다
  delete from public.ba_msgs where app = p_app and who = p_who and id <=
    (select id from public.ba_msgs where app = p_app and who = p_who order by id desc offset 200 limit 1);
end $$;

-- 사진·영상 올리기. 한 사람 40MB, 전체 200MB. 넘치면 내 오래된 대화 사진부터 지운다.
create function public.ba_media_put(p_token uuid, p_data text) returns uuid language plpgsql security definer set search_path to '' as $$
declare me text := public.ba_auth(p_token); v_id uuid; old uuid;
begin
  if p_data is null or length(p_data) > 6000000
     or p_data !~ '^data:(image/(jpeg|png|webp|gif)|video/(mp4|webm|quicktime));base64,' then raise exception 'bad_media'; end if;
  perform pg_advisory_xact_lock(hashtext('ba_media'));
  while (select coalesce(sum(length(data)), 0) from public.ba_media where owner = me) + length(p_data) > 40000000 loop
    select x.id into old from public.ba_media x where x.owner = me and not exists (
      select 1 from public.ba_apps a where position(x.id::text in a.doc::text) > 0) order by x.at limit 1;
    exit when old is null;
    delete from public.ba_media where id = old;
  end loop;
  if (select coalesce(sum(length(data)), 0) from public.ba_media) + length(p_data) > 200000000 then raise exception 'full'; end if;
  insert into public.ba_media (owner, data) values (me, p_data) returning id into v_id;
  return v_id;
end $$;

create function public.ba_media_get(p_token uuid, p_id uuid) returns text language plpgsql stable security definer set search_path to '' as $$
begin
  perform public.ba_auth(p_token);
  return (select data from public.ba_media where id = p_id);
end $$;

revoke all on function public.ba_now(), public.ba_auth(uuid), public.ba_sync(uuid, boolean, text, text, bigint), public.ba_save_app(uuid, jsonb),
  public.ba_send(uuid, text, text, text, uuid, boolean, text), public.ba_media_put(uuid, text), public.ba_media_get(uuid, uuid) from public, anon, authenticated;
grant execute on function public.ba_sync(uuid, boolean, text, text, bigint), public.ba_save_app(uuid, jsonb),
  public.ba_send(uuid, text, text, text, uuid, boolean, text), public.ba_media_put(uuid, text), public.ba_media_get(uuid, uuid) to anon, authenticated;

commit;
