(()=>{
 if(self!==top)return;
 if(!document.querySelector('link[href*="family=Jua"]')){const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Jua&display=swap';document.head.appendChild(l)}
 if(!window.supabase&&!document.querySelector('script[src*="lab-sb3"]')){const sc=document.createElement('script');sc.src=new URL('lab-sb3.js',location.href).href;document.head.appendChild(sc)}
 const HOME='<svg viewBox="0 0 12 12" width="18" height="18" shape-rendering="crispEdges" style="vertical-align:-4px"><path fill="#2b1a12" d="M5 0h2v1H5zM4 1h1v1H4zM7 1h1v1H7zM3 2h1v1H3zM8 2h1v1H8zM2 3h1v1H2zM9 3h1v1H9zM1 4h1v1H1zM10 4h1v1h-1zM0 5h2v1H0zM10 5h2v1h-2zM2 6h1v6H2zM9 6h1v6H9zM3 11h6v1H3zM5 8h2v1H5zM5 9h1v2H5zM6 9h1v2H6z"/><path fill="#ffb3cf" d="M5 1h2v1H5zM4 2h4v1H4zM3 3h6v1H3zM2 4h8v1H2zM2 5h8v1H2z"/><path fill="#fff3dc" d="M3 6h6v5H3z"/><path fill="#9a6a48" d="M5 9h2v2H5z"/><path fill="#7fb2ff" d="M3 7h2v1H3zM7 7h2v1H7z"/></svg>';
 const BELL='<svg viewBox="0 0 12 12" width="18" height="18" shape-rendering="crispEdges" style="vertical-align:-4px"><path fill="#2b1a12" d="M5 0h2v1H5zM4 1h4v1H4zM3 2h1v1H3zM8 2h1v1H8zM2 3h1v4H2zM9 3h1v4H9zM1 7h1v2H1zM10 7h1v2H10zM1 9h10v1H1zM5 10h2v1H5z"/><path fill="#ffd27a" d="M4 2h4v1H4zM3 3h6v4H3zM2 7h8v2H2z"/><path fill="#fff3c4" d="M4 3h1v3H4z"/><path fill="#e8a93c" d="M8 4h1v3H8zM3 8h7v1H3z"/><path fill="#c9852a" d="M5 10h2v1H5z"/></svg>';
 const dlg=document.getElementById('party'),root=document.createElement('div'),ui=root.attachShadow({mode:'open'});
 root.style.cssText='position:fixed;z-index:2147483600;right:6px;top:calc(15% + env(safe-area-inset-top));width:0;height:0;pointer-events:none';
 document.body.append(root);
 ui.innerHTML=`<style>
 *{box-sizing:border-box;font:400 14px/1.5 Quack,Jua,system-ui,sans-serif;color:#fff4ff}
 button{border:0;background:#503880;border-radius:16px;padding:7px 11px;cursor:pointer;pointer-events:auto}
 #bell{position:absolute;right:0;background:#251a47e8;border:1px solid #cdaaff8f;white-space:nowrap;box-shadow:0 2px 8px #15102c40;touch-action:none}
 #box,#pop{position:absolute;right:0;top:43px;padding:12px;width:min(325px,92vw);background:#211735fa;border:1px solid #826ea5;border-radius:18px;box-shadow:0 6px 34px #0004;pointer-events:auto}
 #home{position:absolute;right:0;top:-44px;background:#251a47e8;border:1px solid #cdaaff8f;white-space:nowrap;box-shadow:0 2px 8px #15102c40}
 #say{display:flex;gap:6px;margin-top:8px}#say[hidden]{display:none}#say input{flex:1;min-width:0;padding:8px 10px;border-radius:12px;border:1px solid #6a5a95;background:#120c24;color:#fff;font:400 15px/1.3 Quack,Jua,system-ui,sans-serif;user-select:text;-webkit-user-select:text}#say button{background:#ffdb86;color:#2d153e}#hint{color:#ffdfa1}
 #pop{pointer-events:none;color:#ffebad;overflow-wrap:anywhere}
 #feed{max-height:36dvh;overflow:auto;overscroll-behavior:contain;touch-action:pan-y}
 p{margin:7px 0;overflow-wrap:anywhere;font-weight:450}
 b{color:#94ebff}small{font-size:11px;color:#ccbce7}header{display:flex;align-items:center;justify-content:space-between}
 #box{max-height:calc(100dvh - 16px);overflow:auto;overscroll-behavior:contain;touch-action:pan-y}#box button{min-height:36px}#feed p{padding:8px 9px;border-radius:12px;background:#ffffff0c}#clear{margin-top:6px}
 </style><button id="home" hidden aria-label="광장으로 돌아가기"></button><button id="bell" aria-label="광장 알림 열기"></button>
 <section id="box" hidden><header>광장 알림<button id="quiet">소리 없이</button><button id="close">닫기</button></header>
 <small>이 기기에서 받은 최근 24시간 · 최대 80개</small><div id="feed"></div>
 <form id="say" hidden><input id="text" maxlength="70" autocomplete="off" placeholder="광장에 한마디" aria-label="광장에 한마디"><button>보내기</button></form><small id="hint"></small>
 <button id="clear">내 기록 지우기</button></section><div hidden id="pop" role="status"></div>`;
 const el=x=>ui.getElementById(x),box=el('box'),bell=el('bell'),pop=el('pop'),feed=el('feed');
 let db,ch,acct='',hist=[],blocked=[],unread=0,quiet=false,timer,watch=false;
 const me=Array.from(crypto.getRandomValues(new Uint8Array(14)),x=>x.toString(16).padStart(2,'0')).join('');
 const inGame=!dlg&&!document.getElementById('plaza');
 let tracked='',lastSay=0;
 function gameName(){
  let t='';try{t=document.querySelector('iframe')?.contentDocument?.title||''}catch{}
  t=(t||document.title||'').split('·')[0].replace(/\s+/g,' ').trim().slice(0,14);
  return t&&t!=='함께 놀기'?t:'게임'
 }
 function track(){
  if(!inGame||!ch||!watch||!acct)return;
  const g=gameName(),key=acct+'|'+g;if(key===tracked)return;tracked=key;
  let av=null,pos={};try{av=localStorage.getItem('calilab:avatar:'+acct);pos=JSON.parse(localStorage.getItem('calilab:plazapos:'+acct))||{}}catch{}
  const xy=v=>typeof v==='number'&&v>=0&&v<=1?v:undefined;
  ch.track({id:me,name:acct.slice(0,12),busy:true,listing:null,game:g,av,x:xy(pos.x),y:xy(pos.y)}).catch(()=>{tracked=''})
 }
 function hint(t){el('hint').textContent=t;clearTimeout(hint.t);hint.t=setTimeout(()=>el('hint').textContent='',3000)}
 function who(id){if(!ch)return null;const u=Object.values(ch.presenceState()).flat().find(p=>p.id===id);return u}
 function read(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}}
 function save(k,v){try{localStorage.setItem('lab3:'+acct+':'+k,JSON.stringify(v))}catch{}}
 function get(k,d){return read('lab3:'+acct+':'+k,d)}
 function list(){return hist=hist.filter(x=>x.at>Date.now()-86400000).slice(-80)}
 function paint(){
  bell.innerHTML=BELL+(unread?' '+unread:'');el('quiet').textContent=quiet?'알림 켜기':'알림 끄기';
  if(box.hidden)return;
  feed.replaceChildren();
  for(const m of list()){
   if(blocked.includes(m.id))continue;
   const p=document.createElement('p'),b=document.createElement('b'),t=document.createElement('small');
   b.textContent=(m.mine?'나':m.name)+(m.game&&!m.mine?' ('+m.game+')':'')+'  ';t.textContent='  '+new Date(m.at).toTimeString().slice(0,5);
   p.append(b,document.createTextNode(m.body),t);feed.append(p)
  }
  if(!feed.children.length)feed.textContent='아직 받은 대화가 없어.';fit();
  feed.scrollTop=feed.scrollHeight
 }
 function toast(n,body){
  if(quiet||!box.hidden)return;
  pop.style.top=root.getBoundingClientRect().top>innerHeight-145?'-120px':'43px';pop.textContent=n+' · '+body;pop.hidden=false;clearTimeout(timer);timer=setTimeout(()=>pop.hidden=true,3200)
 }
 function add(m,notify){
  if(!acct||blocked.includes(m.id)||!m.body||!m.name)return;
  if(m.key&&hist.some(p=>p.key===m.key&&p.id===m.id))return;
  hist.push({...m,key:typeof m.key==='string'?m.key.slice(0,32):'',at:Date.now()});save('messages',list());
  if(notify&&box.hidden){unread++;save('count',unread);toast(m.name,m.body)}
  paint()
 }
 const home=el('home');
 if(inGame){home.hidden=false;home.innerHTML=HOME+' 광장';home.onclick=()=>{try{top.location.href=new URL('./',location.href).href}catch{location.href='./'}}}
 el('say').onsubmit=async e=>{
  e.preventDefault();const i=el('text'),body=i.value.replace(/[\u0000-\u001f\u202a-\u202e\u2066-\u2069]/g,' ').trim().slice(0,70);
  if(!body)return;if(!ch||!watch){hint('아직 광장에 연결 중이야.');return}
  if(/#party=[a-f0-9]{28}/i.test(body)){hint('초대 링크는 보낼 수 없어.');return}
  if(Date.now()-lastSay<900){hint('조금 천천히 말해 줘.');return}
  lastSay=Date.now();const key=Array.from(crypto.getRandomValues(new Uint8Array(8)),x=>x.toString(16).padStart(2,'0')).join('');
  i.value='';
  let ok=false;try{ok=await ch.send({type:'broadcast',event:'say',payload:{id:me,body,key}})==='ok'}catch{}
  if(ok)add({id:me,name:acct,body,key,mine:true},false);else{i.value=body;hint('전송이 안 됐어. 다시 보내 줘.')}
 };
 bell.onclick=()=>{box.hidden=!box.hidden;pop.hidden=true;unread=0;save('count',0);paint()};
 el('close').onclick=()=>box.hidden=true;el('quiet').onclick=()=>{quiet=!quiet;save('quiet',quiet);paint()};
 el('clear').onclick=()=>{hist=[];save('messages',[]);document.getElementById('pPublic')?.replaceChildren();paint()};
 let start;
 bell.onpointerdown=e=>{start=e.clientY;bell.setPointerCapture(e.pointerId)};
 bell.onpointermove=e=>{if(start!=null&&Math.abs(e.clientY-start)>6)root.style.top=Math.max(4,Math.min(innerHeight-60,e.clientY-16))+'px'};
 bell.onlostpointercapture=()=>start=null;
 function fit(){if(!box.hidden){const y=root.getBoundingClientRect().top;box.style.top=Math.min(43,innerHeight-y-box.offsetHeight-6)+'px'}}
 bell.addEventListener('click',fit);window.addEventListener('resize',fit);
 function refresh(){
  const s=read('calilab:session',null),n=s?.token?s.name:'';
  if(acct!==n){
   acct=n;hist=get('messages',[]);blocked=get('muted',[]);quiet=get('quiet',false);unread=get('count',0);
   box.hidden=pop.hidden=true;paint()
  }
  root.hidden=!acct;
  const dest=dlg?.open?dlg:document.body;
  if(root.parentElement!==dest)dest.append(root);
  const need=!!acct&&!dlg?.open&&!window.labPlazaOn;
  if(!need&&ch){const old=ch;ch=null;db.removeChannel(old);watch=false}
  el('say').hidden=!inGame;
  if(ch&&watch)track();
  if(!need||ch||!window.supabase)return;
  db??=window.supabase.createClient('https://cpxyozkhijzlaukbybrz.supabase.co','sb_publishable_Ex7i1023EL3Qmy4ApZzP-A_iExrPqBR',{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false}});
  const c=ch=db.channel('calilab:hall:v1',{config:{presence:{key:me},broadcast:{self:false,ack:true}}});tracked='';
  const clocks=new Map();
  c.on('presence',{event:'sync'},()=>{}).on('broadcast',{event:'say'},({payload:m})=>{
    if(ch!==c||dlg?.open||!m||typeof m.body!=='string'||!/^[a-f0-9]{28}$/.test(m.id))return;
    const u=Object.values(c.presenceState()).flat().find(p=>p.id===m.id);
    if(!u||typeof u.name!=='string'||m.id===me||Date.now()-(clocks.get(m.id)||0)<650)return;
    clocks.set(m.id,Date.now());add({id:m.id,name:u.name.slice(0,12),body:m.body.slice(0,70),key:m.key,game:typeof u.game==='string'?u.game.slice(0,14):''},u.name!==acct)
  }).subscribe(st=>{if(ch!==c)return;watch=st==='SUBSCRIBED';if(watch)track();else tracked=''})
 }
 window.labBell={add,list,refresh,room:(n,b)=>toast('우리 방 · '+n,b),muted:()=>blocked,mute:(id,on)=>{blocked=blocked.filter(x=>x!==id);if(on)blocked.push(id);save('muted',blocked.slice(-150));paint()}};
 refresh();setInterval(refresh,1500);addEventListener('pageshow',refresh);
 addEventListener('storage',e=>{if(e.key==='calilab:session')refresh();if(e.key==='lab3:'+acct+':messages'){hist=get('messages',[]);paint()}});
})();
