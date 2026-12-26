-- 매직 아일랜드: 섬 저장과 친구 섬 놀러 가기
-- 새 표 하나와 새 함수만 만든다. 이미 있는 표와 함수는 바꾸지 않는다(cl_who 를 부르기만 한다).
begin;

create table public.magic_islands (
  owner text primary key,
  name text not null,
  name_key text not null unique,      -- 띄어쓰기와 대소문자를 뺀 이름: 겹치지 않게
  money numeric not null default 200 check (money >= 0),
  pets jsonb not null default '[]',
  deco jsonb not null default '[]',
  skies jsonb not null default '[]',
  sky text not null default 'dusk',
  wide int not null default 0 check (wide between 0 and 4),
  rev int not null default 1,
  at timestamptz not null default now(),
  created_at timestamptz not null default now()
);
alter table public.magic_islands enable row level security;
revoke all on public.magic_islands from public, anon, authenticated;

-- 값(p)과 신비함(m). 게임 파일의 값과 같아야 한다.
create function public.magic_items() returns jsonb language sql immutable set search_path to '' as $$ select '{
 "pets":{"butterfly":[60,6],"pegasus":[150,15],"bunny":[220,22],"dragon":[350,35],"whale":[700,70]},
 "deco":{"flowers":[25,2],"lamp":[30,3],"shroom":[35,3],"tree":[50,5],"crystal":[80,8],"fountain":[160,16],"rainbow":[250,25],"tower":[400,40]},
 "skies":{"morning":[120,12],"night":[150,15],"snow":[200,20],"rain":[200,20],"aurora":[400,45]}}'::jsonb $$;

-- 섬에 들어간 돈(i=0) 또는 신비함(i=1)을 모두 더하기
create function public.magic_sum(i int, p_pets jsonb, p_deco jsonb, p_skies jsonb, p_wide int) returns numeric language sql immutable set search_path to '' as $$
  select coalesce((select sum((public.magic_items()->'pets'->k->>i)::numeric) from jsonb_array_elements_text(p_pets) k), 0)
       + coalesce((select sum((public.magic_items()->'skies'->k->>i)::numeric) from jsonb_array_elements_text(p_skies) k), 0)
       + coalesce((select sum((public.magic_items()->'deco'->(d->>'k')->>i)::numeric) from jsonb_array_elements(p_deco) d), 0)
       + case when i = 0 then (array[0, 200, 600, 1300, 2300])[p_wide + 1] else 10 + 10 * p_wide end $$;

create function public.magic_view(r public.magic_islands, p_mine boolean) returns jsonb language sql immutable set search_path to '' as $$
  select jsonb_build_object('name', r.name, 'pets', r.pets, 'deco', r.deco, 'skies', r.skies, 'sky', r.sky, 'wide', r.wide)
      || case when p_mine then jsonb_build_object('money', r.money, 'rev', r.rev) else '{}'::jsonb end $$;

create function public.magic_key(p text) returns text language sql immutable set search_path to '' as $$
  select lower(regexp_replace(normalize(coalesce(p, ''), NFC), '\s', '', 'g')) $$;

-- 내 섬 읽기. 아직 없으면 null
create function public.magic_mine(p_token uuid) returns jsonb language plpgsql security definer set search_path to '' as $$
declare a public.calilab_accounts := public.cl_who(p_token); r public.magic_islands;
begin
  if a.name is null then raise exception 'bad_token'; end if;
  select * into r from public.magic_islands where owner = a.name;
  if not found then return null; end if;
  return public.magic_view(r, true);
end $$;

-- 이름으로 친구 섬 보기. 누구 섬인지와 돈은 알려 주지 않는다. 없으면 null
create function public.magic_visit(p_name text) returns jsonb language plpgsql stable security definer set search_path to '' as $$
declare r public.magic_islands;
begin
  if char_length(coalesce(p_name, '')) > 40 then return null; end if;
  select * into r from public.magic_islands where name_key = public.magic_key(p_name);
  if not found then return null; end if;
  return public.magic_view(r, false);
end $$;

-- 내 섬 저장. 돈은 서버가 센다: 가진 돈 + 섬에 쓴 돈 + 그동안 모인 돈보다 더 쓸 수 없다.
create function public.magic_save(p_token uuid, p_rev int, p_state jsonb) returns jsonb language plpgsql security definer set search_path to '' as $$
declare
  a public.calilab_accounts := public.cl_who(p_token);
  r public.magic_islands; it jsonb := public.magic_items(); isnew boolean;
  n text; pt jsonb; dc jsonb; sk jsonb; s text; w int; m numeric; d jsonb;
begin
  if a.name is null then raise exception 'bad_token'; end if;
  if p_state is null or jsonb_typeof(p_state) <> 'object' or pg_column_size(p_state) > 40000 then raise exception 'bad_state'; end if;
  perform pg_advisory_xact_lock(hashtext('magic_islands'), hashtext(a.name));
  select * into r from public.magic_islands where owner = a.name;
  isnew := not found;
  if not isnew and p_rev is distinct from r.rev then return jsonb_build_object('ok', false, 'why', 'old', 'me', public.magic_view(r, true)); end if;

  n := btrim(regexp_replace(normalize(coalesce(p_state->>'name', ''), NFC), '\s+', ' ', 'g'));
  if char_length(n) not between 1 and 10 or n !~ '^[가-힣a-zA-Z0-9 ]+$' then raise exception 'bad_name'; end if;
  if coalesce(jsonb_typeof(p_state->'pets'), '') <> 'array' or coalesce(jsonb_typeof(p_state->'skies'), '') <> 'array' or coalesce(jsonb_typeof(p_state->'deco'), '') <> 'array'
     or coalesce(p_state->>'wide', '') !~ '^[0-4]$' then raise exception 'bad_state'; end if;
  w := (p_state->>'wide')::int; s := coalesce(p_state->>'sky', '');
  select coalesce(jsonb_agg(distinct k), '[]') into pt from jsonb_array_elements_text(p_state->'pets') k;
  select coalesce(jsonb_agg(distinct k), '[]') into sk from jsonb_array_elements_text(p_state->'skies') k;
  if exists (select 1 from jsonb_array_elements_text(pt) k where k is null or not (it->'pets') ? k)
     or exists (select 1 from jsonb_array_elements_text(sk) k where k is null or not (it->'skies') ? k)
     or (s <> 'dusk' and not sk ? s) then raise exception 'bad_state'; end if;
  if jsonb_array_length(p_state->'deco') > 40 + 10 * w then raise exception 'bad_state'; end if;
  dc := '[]';
  for d in select * from jsonb_array_elements(p_state->'deco') loop
    if jsonb_typeof(d) <> 'object' or not (it->'deco') ? coalesce(d->>'k', '') or coalesce(jsonb_typeof(d->'x'), '') <> 'number' or coalesce(jsonb_typeof(d->'z'), '') <> 'number' or coalesce(jsonb_typeof(d->'r'), '') <> 'number'
      then raise exception 'bad_state'; end if;
    if abs((d->>'x')::numeric) > 30 or abs((d->>'z')::numeric) > 30 or abs((d->>'r')::numeric) > 100000 then raise exception 'bad_state'; end if;
    dc := dc || jsonb_build_object('k', d->>'k', 'x', round((d->>'x')::numeric, 2), 'z', round((d->>'z')::numeric, 2), 'r', round((d->>'r')::numeric, 2));
  end loop;

  if isnew then
    -- 처음 한 번은 기기에서 놀던 섬을 그대로 올려 준다. 들고 오는 돈은 3000까지.
    m := case when jsonb_typeof(p_state->'money') = 'number' then least(3000, greatest(0, round((p_state->>'money')::numeric, 3))) else 200 end;
  else
    if not pt @> r.pets or not sk @> r.skies or w < r.wide then raise exception 'bad_state'; end if;
    m := r.money + public.magic_sum(0, r.pets, r.deco, r.skies, r.wide) - public.magic_sum(0, pt, dc, sk, w)
       + least(900, greatest(0, extract(epoch from now() - r.at)))::numeric * public.magic_sum(1, r.pets, r.deco, r.skies, r.wide) * 2 / 60;
    -- 기기 시계와 조금 다를 수 있어서 20까지는 봐준다
    if m < -20 then return jsonb_build_object('ok', false, 'why', 'money', 'me', public.magic_view(r, true)); end if;
    m := round(greatest(0, m), 3);
  end if;

  begin
    if isnew then
      insert into public.magic_islands(owner, name, name_key, money, pets, deco, skies, sky, wide) values (a.name, n, public.magic_key(n), m, pt, dc, sk, s, w) returning * into r;
    else
      update public.magic_islands set name = n, name_key = public.magic_key(n), money = m, pets = pt, deco = dc, skies = sk, sky = s, wide = w, rev = rev + 1, at = now() where owner = a.name returning * into r;
    end if;
  exception when unique_violation then return jsonb_build_object('ok', false, 'why', 'taken');
  end;
  return jsonb_build_object('ok', true, 'money', r.money, 'rev', r.rev);
end $$;

revoke all on function public.magic_items(), public.magic_sum(int, jsonb, jsonb, jsonb, int), public.magic_view(public.magic_islands, boolean), public.magic_key(text), public.magic_mine(uuid), public.magic_visit(text), public.magic_save(uuid, int, jsonb) from public, anon, authenticated;
grant execute on function public.magic_mine(uuid), public.magic_visit(text), public.magic_save(uuid, int, jsonb) to anon, authenticated;

commit;
