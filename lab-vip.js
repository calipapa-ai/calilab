/* 시크릿 게임 문지기: 캘리랩 주인이 VIP로 켜 준 친구만 들어온다. 게임 파일의 맨 앞에서 부른다. */
(()=>{
 const out=()=>{document.documentElement.style.display='none';location.replace('./')};
 let s=null;try{s=JSON.parse(localStorage.getItem('calilab:session'))}catch{}
 if(!s||!s.token||!s.vip){out();return}
 fetch('https://cpxyozkhijzlaukbybrz.supabase.co/rest/v1/rpc/cl_me',{method:'POST',headers:{apikey:'sb_publishable_Ex7i1023EL3Qmy4ApZzP-A_iExrPqBR','Content-Type':'application/json'},body:JSON.stringify({p_token:s.token})})
  .then(async r=>{const j=await r.json().catch(()=>null);if(r.ok?!j||!j.vip:/bad_token/.test(j&&j.message||''))out()})
  .catch(()=>{});
})();
