/* CALI LAB 광장 — 로그인하면 첫 화면에 보이는 작은 2D 도트 광장 */
(()=>{
const SP={"girl":{"n":"여자아이","w":23,"h":40,"f":5,"d":"r","src":"data:image/png;base64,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"},"boy":{"n":"남자아이","w":23,"h":40,"f":5,"d":"r","src":"data:image/png;base64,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"},"coco":{"n":"코코","w":37,"h":31,"f":3,"d":"r","src":"data:image/png;base64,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"},"dot":{"n":"도토링","w":26,"h":34,"f":5,"d":"r","src":"data:image/png;base64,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"},"cheese":{"n":"치즈 고양이","w":32,"h":30,"f":1,"d":"l","src":"data:image/png;base64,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"},"witch":{"n":"마법 고양이","w":31,"h":33,"f":1,"d":"l","src":"data:image/png;base64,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"},"snow":{"n":"하얀 고양이","w":33,"h":30,"f":1,"d":"l","src":"data:image/png;base64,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"},"pup":{"n":"하얀 강아지","w":34,"h":30,"f":1,"d":"l","src":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACIAAAAeCAYAAABJ/8wUAAAFMUlEQVR42rVWS2gbVxQ985GQmoQhiaJQ+YMCKVjISMFopaWctIukziIKaTEJpbsWp60NIRsnlC4KJuCQEtpdCf2QGmtRK1Ygjd0uClkJEw0W8aLQWP5AEzdB2MmMNU+6XUjveWYk2Sa4Dx4jzbzPefedc+4F3qCFA1EKB6KEPWzydh/jAIioCUAipsEvLyMciJJHkf9/IAUAx470Egfgl5ex8vIJAGAmr8MvL6PjYIT2IkJqq5fpVBJ5vUwA4JeXcW7wIuL9p7YAzj5EqKsb5wYv1iPXfwoT42OAHqW/n89LkiTtzX2FA1GKAzQ6PEQrpUVq1RhjxDbWiYhodHiIIkFt73jDQ+xRZBodHhKbWpZFm4bh6IwxIiLaNAxaKS3uHZhwIEqRoNYEgm/aqluWRZZlibGjw0MUB6gR0TcHEQlqlE4lxaKT01M7gnEDSqeSIirxFiqMBDXEt1NNtDeKmbyOn3OzAICFwlxL0ETkkDQASJKEGmMAgAsjV4W03XPLgSgZtU4q7KSaUFc3AKBimph4+CfIeA3GGBSvF2gAUNX6lGq16lzI6wUAJGMnxLt3UkkUfn8koq6tFVEJagLk07WikJfEDaon3icW+GT4Co4eOoR/XrwAABwNdQgQmVy2LvHTA6iYJmRVhSRJgGlA8r8FMl7jg4H3kNfLuHHna+n8mbPgHvTV9z8I+S8U5pDXy1tgwoEopVNJmpyeonQqKeS6aRjENtaJbayTZVnEGKNNwxBj7Wpyc2pyeoqrD0SEcCDqEACfa+eTbDepCyNXEerqRsU0oXg8kPbth7RvPwBAURRkZ39DT7xPRMNuXPH+UyjMPnRcV8fBCB070kvaWlEYYsU0UTFNqKrquAX56VpRyutljH3zbROBaoyJzsHaHZaIIDc4Y+fGxPgY/PIyEjENiZiGSlDDxPgYVpdKWHv+DIrHIyiQiNU5I3PSdByM1G26QbyqZW2hbWy2UJgTG/J37nZt5DJ64n2Yyev4JfsAt+7cxUxeR0+8DycTMXx38wYURUHFNHE01NGsb7ut282sHQ/c39wcq7eqgxfcge1zWrqx3d75gqxa3WEzIrax7iAxB8k7Twv28SulRQdZ2+abSFAT6KvVqnBODmZyeopWSouO/3YQrdx3u0g0XbRfXpaePCsL0/H6vGCsBkmSwBhD+vSAIC5Xya07dxHq6q6bX4OI7iZJEhSPB7VaDQP972KiN4q8Xsbk9BTOnznbuirjV9Qq19iTnNsX7L1dXrLzzR6RlhUaV5HbF/jJGGOomKbj2S4vtS1DbTbQEog9IS0U5rC6VILX53MkOx5m+9PddwLkPmTbmnXl5RMpr5fx+Ucfis1Vnle2ycpEhKplORIkn0NE8Pp8qL7aaMrubYFc/exTAEBxvojVpRIURUEmlwUZr6EoStMpVVUV3evzQVVVrC6VWkajqqi7r+Lv3bwNAPjr33U80h8L6+YZmZ9QURR8eeULZHJZrC6VkMllkcllcW3kMk4mYvj1wX0BnPPL6/PtrooHgPeHh/DTj3/g+OEDjjxiz0Oq1yvCfO/mbVSCGgCIqp9X98nYCQTfDqFqWZBVtamW2bbx9J1OJR0Fsl2qbnPiRshlz93T3exz4jtFpEEwCXqUBk/3b93vqw3UGneceXAfE+NjMGqdSMQ0CQDyOuj6x5dQGLyIhcIcivNFZHJZEdVH+mNc//gSjFonnq4VJQ5E2m1xzX8nYpp4X5wvigXbjW8oEMcPHwAAGLVOuMvEXQPZbhP3gjvNaTf+P0Yg+uSvxgzcAAAAAElFTkSuQmCC"}};
const ORDER=['girl','boy','coco','dot','cheese','witch','snow','pup'];
const SAY={girl:'안녕!',boy:'안녕!',coco:'꽥!',dot:'도토링!',cheese:'야옹',witch:'냐아옹',snow:'미야',pup:'멍!'};
const $=id=>document.getElementById(id);
const root=$('plaza');if(!root)return;
const cv=$('plazaPix'),ov=$('plazaTop'),g=cv.getContext('2d'),o=ov.getContext('2d');
const valid=x=>typeof x==='string'&&/^[a-f0-9]{28}$/.test(x);
const clean=(s,n=30)=>typeof s==='string'?s.replace(/[\u0000-\u001f‪-‮⁦-⁩]/g,' ').trim().slice(0,n):'';
const num=v=>typeof v==='number'&&isFinite(v)?Math.min(1,Math.max(0,v)):null;
const rand=()=>Array.from(crypto.getRandomValues(new Uint8Array(14)),x=>x.toString(16).padStart(2,'0')).join('');
const lget=k=>{try{return localStorage.getItem(k)}catch{return null}};
const lput=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};

/* ---------- 캐릭터 이미지 ---------- */
const IMG={};
for(const k of ORDER){const im=new Image();im.src=SP[k].src;IMG[k]=im}
function frameOf(c,t){
 const s=SP[c.av];
 if(s.f>=5)return c.moving?1+Math.floor(t*9)%4:0;
 if(s.f===3)return c.moving?1+Math.floor(t*7)%2:0;
 return 0
}
function drawSprite(ctx,av,f,x,y,flip,scale=1){
 const s=SP[av],im=IMG[av];if(!im.complete)return;
 const w=s.w*scale,h=s.h*scale;
 ctx.save();ctx.translate(Math.round(x),Math.round(y));if(flip)ctx.scale(-1,1);
 ctx.drawImage(im,f*s.w,0,s.w,s.h,-Math.floor(w/2),-h,w,h);ctx.restore()
}

/* ---------- 광장 그림 (한 번 그려 두기) ---------- */
let W=180,H=112,S=2,FT=50,bg,fountain,lampGlow,bench,pot,dpr=1,cssW=0;
const BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
function rng(seed){return()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function canvas(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
function px(ctx,x,y,col,w=1,h=1){ctx.fillStyle=col;ctx.fillRect(x,y,w,h)}
function shade(hex,k){const n=parseInt(hex.slice(1),16);let r=n>>16,g2=n>>8&255,b=n&255;r=Math.min(255,Math.round(r*k));g2=Math.min(255,Math.round(g2*k));b=Math.min(255,Math.round(b*k));return'#'+((1<<24)|(r<<16)|(g2<<8)|b).toString(16).slice(1)}
function ellipseFill(ctx,cx,cy,rx,ry,col){for(let y=-ry;y<=ry;y++){const w=Math.round(rx*Math.sqrt(Math.max(0,1-(y*y)/(ry*ry))));px(ctx,cx-w,cy+y,col,w*2+1,1)}}
function fountainPos(){return{x:Math.round(W/2),y:FT+Math.round((H-FT)*.3),rx:Math.min(30,Math.round(W*.12)),ry:0}}

function paintBackground(){
 const r=rng(77);bg=canvas(W,H);const c=bg.getContext('2d');
 /* 하늘: 디더링 그러데이션 */
 const sky=['#130f33','#1c1847','#27245e','#343378','#46468f','#5d5ca8'];
 const hz=FT-10;
 for(let y=0;y<hz;y++){const t=y/hz*(sky.length-1),i=Math.floor(t),f=t-i;
  for(let x=0;x<W;x++){const th=(BAYER[(y&3)*4+(x&3)]+.5)/16;px(c,x,y,f>th?sky[Math.min(i+1,sky.length-1)]:sky[i])}}
 /* 별 */
 for(let i=0;i<W*.35;i++){const x=Math.floor(r()*W),y=Math.floor(r()*hz*.8);px(c,x,y,r()<.25?'#fff4c2':'#c9c7ff')}
 for(let i=0;i<4;i++){const x=4+Math.floor(r()*(W-8)),y=3+Math.floor(r()*hz*.45);px(c,x,y,'#fff7d6');px(c,x-1,y,'#9d9be0');px(c,x+1,y,'#9d9be0');px(c,x,y-1,'#9d9be0');px(c,x,y+1,'#9d9be0')}
 /* 달 */
 const mx=W-Math.round(W*.13),my=Math.max(9,Math.round(hz*.3));
 ellipseFill(c,mx,my,7,7,'#fff1c4');ellipseFill(c,mx+3,my-2,6,6,sky[0]);
 for(let y=-7;y<=7;y++)for(let x=-7;x<=7;x++){const d=x*x+y*y,e=(x-3)*(x-3)+(y+2)*(y+2);if(d<=49&&d>34&&e>36)px(c,mx+x,my+y,'#ffe08a')}
 /* 멀리 보이는 캘리랩 마을 */
 let x=0;
 while(x<W){const w=10+Math.floor(r()*10),h=8+Math.floor(r()*9),base=hz+2,col=r()<.5?'#2a2657':'#312c63';
  px(c,x,base-h,col,w,h);for(let k=0;k<=Math.floor(w/2);k++)px(c,x+k,base-h-k+(k>w/2?0:0),col,w-2*k,1);
  for(let wy=base-h+3;wy<base-3;wy+=4)for(let wx=x+2;wx<x+w-2;wx+=4)if(r()<.55){px(c,wx,wy,'#ffd76b',2,2);px(c,wx,wy+1,'#e8a93c',2,1)}
  x+=w+1+Math.floor(r()*3)}
 /* 성 탑 (캘리랩 성) */
 const tx=Math.round(W*.27),th=hz+2;
 px(c,tx,th-24,'#3a3470',8,24);px(c,tx-1,th-26,'#3a3470',10,2);for(let i=0;i<5;i++)px(c,tx-1+i*2,th-28,'#3a3470',1,2);
 px(c,tx+3,th-20,'#ffd76b',2,3);px(c,tx+3,th-12,'#ffd76b',2,3);px(c,tx+3,th-38,'#5b4a2a',1,10);
 for(let i=0;i<4;i++)px(c,tx+4,th-38+i,i<2?'#ff7fae':'#ff5a94',4-i,1);
 /* 생울타리 */
 const hy=hz+2;
 for(let x2=0;x2<W;x2++){const bump=Math.round(2+1.6*Math.sin(x2*.55)+1.2*Math.sin(x2*.21+1));
  for(let y=hy-bump;y<FT+1;y++){const dark=(y-(hy-bump))<2?'#4f9a6b':(BAYER[(y&3)*4+(x2&3)]<5?'#2c6b4a':'#24573f');px(c,x2,y,dark)}}
 for(let i=0;i<W*.25;i++)px(c,Math.floor(r()*W),hy+Math.floor(r()*(FT-hy)),r()<.5?'#ff9ec4':'#fff0a6');
 /* 돌바닥 */
 const fp=fountainPos();
 const cold=['#6d68a6','#7973b2','#635e9b','#847ec0','#706ba9'],warm=['#9a87c4','#a996cf','#8f7cb8','#b5a3d8'];
 let y=FT+1;
 while(y<H){const t=(y-FT)/(H-FT),rh=3+Math.floor(t*4);let x2=-Math.floor(r()*8);
  while(x2<W){const sw=rh*2+Math.floor(r()*rh*1.4),cx=x2+sw/2,cy=y+rh/2;
   const dx=(cx-fp.x)/(fp.rx*2.1),dy=(cy-fp.y-2)/((fp.rx*2.1)*.42),inMosaic=dx*dx+dy*dy<1;
   const pal=inMosaic?warm:cold,col=pal[Math.floor(r()*pal.length)];
   px(c,x2,y,'#3d3870',sw,rh);
   px(c,x2+1,y+1,col,sw-1,rh-1);px(c,x2+1,y+1,shade(col,1.16),sw-2,1);px(c,x2+1,y+rh-1,shade(col,.8),sw-1,1);
   if(r()<.18)px(c,x2+2+Math.floor(r()*(sw-4)),y+2,shade(col,.88));
   x2+=sw}
  y+=rh}
 const aura=c.createRadialGradient(fp.x,fp.y,2,fp.x,fp.y,fp.rx*2.7);
 aura.addColorStop(0,'#8fe7ff50');aura.addColorStop(1,'#8fe7ff00');c.fillStyle=aura;c.fillRect(0,FT,W,H-FT);
 for(let k=0;k<2;k++){
  const start=k?W-1:0,dir=k?-1:1,len=Math.round(W*.27);
  for(let i=0;i<len;i++){
   const x=start+i*dir,y=Math.round(FT*.095+Math.sin(i/len*Math.PI)*FT*.09);
   px(c,x,y,'#312338');
   if(i%7===3){px(c,x,y+1,'#423057',1,3);px(c,x-1,y+3,['#ffc5a3','#ffe385','#e9b4fc'][Math.floor(i/7)%3],3,3);px(c,x,y+3,'#fffce5',1,2)}
  }
 }
 /* 바닥에 떨어진 꽃잎 */
 for(let i=0;i<W*.12;i++)px(c,Math.floor(r()*W),FT+3+Math.floor(r()*(H-FT-4)),r()<.5?'#ffb7d2':'#fff2b0');
 /* 분수 */
 fountain=canvas(fp.rx*2+6,40);const f=fountain.getContext('2d'),fx=fp.rx+3,fb=30;
 ellipseFill(f,fx,fb,fp.rx+2,Math.round(fp.rx*.36)+2,'#2f2a5c');
 ellipseFill(f,fx,fb-1,fp.rx+1,Math.round(fp.rx*.36)+1,'#c9c1ec');
 ellipseFill(f,fx,fb-2,fp.rx-1,Math.round(fp.rx*.36)-1,'#9d93cf');
 ellipseFill(f,fx,fb-2,fp.rx-3,Math.round(fp.rx*.36)-2,'#3f7fd6');
 ellipseFill(f,fx,fb-3,fp.rx-5,Math.round(fp.rx*.36)-3,'#5aa6f0');
 px(f,fx-2,fb-17,'#2f2a5c',5,15);px(f,fx-1,fb-17,'#c9c1ec',3,15);px(f,fx-1,fb-17,'#e6e0ff',1,15);
 ellipseFill(f,fx,fb-18,8,3,'#2f2a5c');ellipseFill(f,fx,fb-18,7,2,'#c9c1ec');ellipseFill(f,fx,fb-19,5,1,'#5aa6f0');
 px(f,fx-1,fb-25,'#2f2a5c',3,6);px(f,fx,fb-25,'#e6e0ff',1,6);px(f,fx-1,fb-26,'#ffd76b',3,1);
 /* 가로등 빛 */
 lampGlow=canvas(41,41);const l=lampGlow.getContext('2d');
 for(let y2=0;y2<41;y2++)for(let x2=0;x2<41;x2++){const d=Math.hypot(x2-20,y2-20)/20;if(d<1&&(BAYER[(y2&3)*4+(x2&3)]+.5)/16>d*1.05)px(l,x2,y2,d<.35?'#ffe7a0':'#ffc86b')}
 /* 벤치, 화분 */
 bench=canvas(20,10);const b=bench.getContext('2d');
 px(b,1,2,'#3a2416',18,6);px(b,2,3,'#b9783f',16,1);px(b,2,5,'#a8682f',16,1);px(b,2,3,'#d6955a',16,1);
 px(b,3,7,'#3a2416',2,3);px(b,15,7,'#3a2416',2,3);px(b,0,6,'#3a2416',20,2);px(b,1,6,'#8c5428',18,1);
 pot=canvas(11,12);const p=pot.getContext('2d');
 px(p,2,7,'#3a2416',7,5);px(p,3,7,'#c46a3a',5,4);px(p,3,7,'#e08a52',5,1);
 const fl=[[2,3,'#ff7fae'],[5,1,'#ffd76b'],[8,3,'#b590ff'],[4,4,'#ff9ec4'],[7,5,'#fff0a6']];
 px(p,3,3,'#3f8f55',1,4);px(p,5,2,'#3f8f55',1,5);px(p,7,4,'#3f8f55',1,3);
 for(const [a,b2,col] of fl){px(p,a-1,b2,col,3,1);px(p,a,b2-1,col,1,3);px(p,a,b2,'#fff6d8')}
}
function props(){
 const fp=fountainPos(),side=Math.round(W*.1);
 return[
  {y:fp.y+Math.round(fp.rx*.36)+1,draw:(t)=>{g.drawImage(fountain,fp.x-fp.rx-3,fp.y+Math.round(fp.rx*.36)+1-30+2);water(fp,t)}},
  {y:FT+14,draw:()=>lamp(side,FT+14)},{y:FT+14,draw:()=>lamp(W-side,FT+14)},
  {y:FT+9,draw:()=>g.drawImage(bench,side+8,FT+1)},{y:FT+9,draw:()=>g.drawImage(bench,W-side-28,FT+1)},
  {y:H-2,draw:()=>g.drawImage(pot,2,H-13)},{y:H-2,draw:()=>g.drawImage(pot,W-13,H-13)}
 ]
}
function lamp(x,base){
 px(g,x-1,base-30,'#1d1838',3,30);px(g,x,base-30,'#4c4680',1,30);px(g,x-3,base-2,'#1d1838',7,2);
 px(g,x-3,base-36,'#1d1838',7,7);px(g,x-2,base-35,'#ffe7a0',5,5);px(g,x-2,base-35,'#fff8dc',2,2);px(g,x-4,base-37,'#1d1838',9,2)
}
function water(fp,t){
 const top=fp.y+Math.round(fp.rx*.36)-27;
 for(let i=0;i<10;i++){const k=((t*.9+i/10)%1),side=i%2?1:-1,dx=side*(3+k*9),dy=-6*Math.sin(k*Math.PI)+k*13;
  px(g,Math.round(fp.x+dx),Math.round(top+dy),k<.6?'#cfe9ff':'#8fc6ff')}
 for(let i=0;i<5;i++){const a=t*1.3+i*1.7,x=fp.x+Math.round(Math.cos(a)*(fp.rx-6)*.8),y=fp.y+Math.round(Math.sin(a)*fp.rx*.12)-1;px(g,x,y,'#d8f0ff',2,1)}
}

/* ---------- 사람들 ---------- */
let me=null,chars=new Map(),npcs=[],bubbles=new Map(),muted=new Set();
function toPx(c){return{x:4+c.x*(W-8),y:FT+4+c.y*(H-FT-6)}}
function newChar(id,name,av,x,y,isMe=false,npc=false){return{id,name,av,x,y,tx:x,ty:y,moving:false,face:1,hop:0,isMe,npc,wait:2+Math.random()*4}}
function blocked(x,y){
 const fp=fountainPos(),p=toPx({x,y}),dx=(p.x-fp.x)/(fp.rx+4),dy=(p.y-(fp.y+Math.round(fp.rx*.36)-2))/(fp.rx*.36+5);return dx*dx+dy*dy<1
}
function fromPx(x,y){return{x:Math.min(1,Math.max(0,(x-4)/(W-8))),y:Math.min(1,Math.max(0,(y-FT-4)/(H-FT-6)))}}
function step(c,dt){
 const p=toPx(c),q=toPx({x:c.tx,y:c.ty}),dx=q.x-p.x,dy=q.y-p.y,d=Math.hypot(dx,dy),sp=Math.max(26,W*.16)*dt;
 if(d<.6){c.moving=false;c.x=c.tx;c.y=c.ty;return}
 c.moving=true;if(Math.abs(dx)>.3)c.face=dx>0?1:-1;
 const m=Math.min(sp,d);let n=fromPx(p.x+dx/d*m,p.y+dy/d*m);
 if(blocked(n.x,n.y)){
  const fp=fountainPos(),side=p.x<fp.x?-1:1;
  n=fromPx(p.x+side*m,p.y+(dy>0?.5:-.5)*m);
  if(blocked(n.x,n.y))n=fromPx(p.x,p.y+m)
 }
 c.x=n.x;c.y=n.y
}
function wander(c,dt){
 if(c.moving)return;c.wait-=dt;if(c.wait>0)return;
 c.wait=3+Math.random()*6;let x,y,n=0;do{x=Math.random();y=Math.random();n++}while(blocked(x,y)&&n<20);c.tx=x;c.ty=y
}
function setNpcs(){npcs=[]} /* 광장에는 실제로 접속한 사람만 보인다 */

/* ---------- 그리기 ---------- */
let raf=0,last=0,shown=false;
let lastLayoutW=0;
function layout(force){
 const w=root.clientWidth;if(!w)return false;
 if(!force&&w===lastLayoutW&&W)return true;lastLayoutW=w;
 const mobile=w<700,top=root.getBoundingClientRect().top+scrollY;
 const fixed=$('plazaBar').offsetHeight+$('plazaSub').offsetHeight+2;
 let ch,lh;
 if(mobile){
  const avail=Math.max(420,innerHeight-Math.min(top,innerHeight*.4)-14);
  lh=Math.round(Math.max(92,Math.min(170,avail*.22)));
  ch=Math.max(230,avail-lh-fixed)
 }else{ch=Math.max(220,Math.min(330,w*.34));lh=140}
 $('plazaLog').style.height=lh+'px';
 S=mobile?2:Math.max(2,Math.round(ch/116));const nh=Math.round(ch/S),nw=Math.ceil(w/S);
 dpr=Math.min(3,window.devicePixelRatio||1);
 if(nw!==W||nh!==H||w!==cssW){W=nw;H=nh;FT=Math.max(46,Math.min(64,Math.round(H*.3)));cssW=w;
  cv.width=W;cv.height=H;cv.style.width=W*S+'px';cv.style.height=H*S+'px';
  ov.width=Math.round(W*S*dpr);ov.height=Math.round(H*S*dpr);ov.style.width=W*S+'px';ov.style.height=H*S+'px';
  $('plazaStage').style.height=H*S+'px';paintBackground();PROPS=props()}
 return true
}
let PROPS=[];
const reduceMotion=matchMedia('(prefers-reduced-motion:reduce)').matches;
function frame(now){
 raf=0;if(!visible())return;
 const t=now/1000,dt=Math.min(.05,last?t-last:0);last=t;
 g.imageSmoothingEnabled=false;g.drawImage(bg,0,0);
 if(!reduceMotion){
  const k=(t%11)/1.55;
  if(k<1){const x=Math.floor(W*(.05+.63*k)),y=Math.floor(3+k*FT*.35);for(let i=0;i<16;i++)px(g,x-i,y-Math.floor(i*.28),'rgba(255,237,193,'+(.94-i*.056)+')');px(g,x,y-1,'#fff',1,3)}
  for(let i=0;i<12;i++){const x=(i*71+18)%W,y=Math.round((.08+.29*(i%5)/5)*FT);if(Math.sin(t*2.1+i*3.3)>.91){px(g,x-1,y,'#efe2ff',3,1);px(g,x,y-1,'#ffecb9',1,3)}}
 }
 /* 가로등 빛 */
 const fl=.82+.08*Math.sin(t*7)+.05*Math.sin(t*13.1),side=Math.round(W*.1);
 g.globalAlpha=.32*fl;g.globalCompositeOperation='lighter';g.drawImage(lampGlow,side-20,FT-41);g.drawImage(lampGlow,W-side-20,FT-41);
 g.globalAlpha=1;g.globalCompositeOperation='source-over';
 if(!reduceMotion)for(let j=0;j<8;j++){
  const x=Math.round((j*83+t*4+Math.sin(t+j)*3)%W),y=Math.round(FT-18+(t*9+j*27)%(H-FT+20));
  px(g,x,y,j%2?'#ffbacf':'#ffedba',Math.sin(t*3+j)>0?2:1,1)
 }
 /* 반딧불 */
 for(let i=0;i<7;i++){const x=(i*53.7+t*(6+i))%W,y=FT-14+Math.sin(t*1.3+i*2.1)*9+i*3;if(Math.sin(t*3+i*5)>-.2)px(g,Math.round(x),Math.round(y),'#fff4a8')}
 const list=[];
 for(const c of [...chars.values(),...npcs]){step(c,dt);if(c.npc)wander(c,dt);c.hop=Math.max(0,c.hop-dt);const p=toPx(c);list.push({y:p.y,c,p})}
 for(const pr of PROPS)list.push({y:pr.y,pr});
 list.sort((a,b)=>a.y-b.y);
 for(const it of list){
  if(it.pr){it.pr.draw(t);continue}
  const {c,p}=it,s=SP[c.av];
  for(let k=-4;k<=4;k++)px(g,Math.round(p.x)+k,Math.round(p.y),'rgba(18,10,40,.35)');px(g,Math.round(p.x)-3,Math.round(p.y)+1,'rgba(18,10,40,.25)',7,1);
  const f=frameOf(c,t),bob=(s.f===1&&c.moving&&Math.floor(t*8)%2)?1:0,hop=c.hop>0?Math.round(Math.sin(c.hop/.45*Math.PI)*6):0;
  const flip=(s.d==='r')!==(c.face>0);
  drawSprite(g,c.av,f,p.x,p.y+1-bob-hop,flip)
 }
 /* 이름표와 말풍선 */
 o.setTransform(1,0,0,1,0,0);o.clearRect(0,0,ov.width,ov.height);
 const k=S*dpr;o.textAlign='center';o.textBaseline='middle';
 const tags=[],boxes=[],later=[];
 const hitR=(a,b)=>a.x<b.x+b.w&&b.x<a.x+a.w&&a.y<b.y+b.h&&b.y<a.y+a.h;
 /* 1) 이름표: 겹치면 위로 쌓기 */
 o.font=`${Math.round(10.5*dpr)}px Quack,Jua,sans-serif`;
 for(const it of [...list].reverse()){
  if(it.pr||it.c.npc)continue;
  const {c,p}=it,s=SP[c.av],hx=p.x*k,th=15*dpr;let top=(p.y-s.h-2)*k;
  if(!c.name){later.push({c,hx,top});continue}
  const tw=o.measureText(c.name).width+8*dpr;
  let r={x:hx-tw/2,y:top-th,w:tw,h:th};
  for(let n=0;n<5&&tags.some(t=>hitR(r,t));n++){top-=th+3*dpr;r={x:hx-tw/2,y:top-th,w:tw,h:th}}
  tags.push(r);later.push({c,hx,top,tag:true});
  o.fillStyle=c.isMe?'#ffd86e':'#1a1236e0';rr(o,r.x,r.y,tw,th,4*dpr);o.fill();
  o.fillStyle=c.isMe?'#2b1838':'#f3ecff';o.fillText(c.name,hx,top-th/2+dpr*.5)
 }
 /* 2) 말풍선: 이름표와 다른 말풍선을 피해서 위로 */
 o.font=`${Math.round(12*dpr)}px Quack,Jua,sans-serif`;
 for(const {c,hx,top,tag} of later){
  let b=bubbles.get(c.id);if(b&&performance.now()>b.until){bubbles.delete(c.id);b=null}
  if(!b&&c.game)b={text:c.game+' 하는 중',game:true};
  if(!b)continue;
  const lines=wrap(o,b.text,130*dpr),lh=15*dpr,bw=Math.max(...lines.map(l=>o.measureText(l).width))+14*dpr,bh=lines.length*lh+9*dpr;
  let bx=Math.min(ov.width-bw-3*dpr,Math.max(3*dpr,hx-bw/2)),by=top-(tag?19:4)*dpr-bh;
  for(let n=0;n<6&&[...boxes,...tags].some(t=>hitR({x:bx,y:by,w:bw,h:bh+5*dpr},t));n++)by-=lh;
  by=Math.max(2*dpr,by);boxes.push({x:bx,y:by,w:bw,h:bh+5*dpr});
  const tailTop=by+bh;
  o.fillStyle='#2b1838';rr(o,bx-1.5*dpr,by-1.5*dpr,bw+3*dpr,bh+3*dpr,7*dpr);o.fill();
  o.fillStyle=b.game?'#e6dcff':'#fffaf0';rr(o,bx,by,bw,bh,6*dpr);o.fill();
  o.beginPath();o.moveTo(hx-4*dpr,tailTop);o.lineTo(hx,tailTop+5*dpr);o.lineTo(hx+4*dpr,tailTop);o.fill();
  o.fillStyle=b.game?'#4a3480':'#2b1838';lines.forEach((l,i)=>o.fillText(l,bx+bw/2,by+4.5*dpr+lh*(i+.5)))
 }
 schedule()
}
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
function wrap(c,text,max){const out=[];let line='';for(const ch of text){if(c.measureText(line+ch).width>max&&line){out.push(line);line=ch}else line+=ch}if(line)out.push(line);return out.slice(0,3)}
function visible(){return shown&&!document.hidden&&!document.querySelector('dialog#party[open]')}
function schedule(){if(!raf&&visible())raf=requestAnimationFrame(frame)}

/* ---------- 누르기 ---------- */
function hit(ix,iy){
 let best=null;
 for(const c of [...chars.values(),...npcs]){const p=toPx(c),s=SP[c.av];if(Math.abs(ix-p.x)<=s.w/2&&iy<=p.y+2&&iy>=p.y-s.h&&(!best||p.y>best.p.y))best={c,p}}
 return best?.c
}
cv.parentElement.addEventListener('pointerdown',e=>{
 if(!me)return;const r=cv.getBoundingClientRect(),ix=(e.clientX-r.left)/S,iy=(e.clientY-r.top)/S;
 const c=hit(ix,iy);
 if(c&&c!==me){
  if(c.npc){c.hop=.45;say(c.id,SAY[c.av]);return}
  say(me.id,c.name+'! 같이 놀자!',1800);setTimeout(()=>$('partyOpen')?.click(),350);return
 }
 if(c===me){me.hop=.45;send('hop',{id:me.id});return}
 const x=Math.min(1,Math.max(0,(ix-4)/(W-8))),y=Math.min(1,Math.max(0,(iy-FT-4)/(H-FT-6)));
 if(iy<FT-2)return;
 me.tx=x;me.ty=y;if(blocked(x,y)){me.ty=Math.min(1,y+.25)}
 moveOut()
});
function say(id,text,ms=5200){bubbles.set(id,{text,until:performance.now()+ms})}

/* ---------- 온라인 (같이 놀기와 같은 광장 채널) ---------- */
let db=null,ch=null,online=false,retry=0,retryT=0,mvT=0,trackT=0,lastMv=0,lastSay=0,away=false;
const clocks=new Map(),seenKeys=new Set();
let gamers=[],lastOnline=0;
function status(){
 const n=[...chars.values()].filter(c=>!c.game).length;
 if(online)lastOnline=Date.now();
 /* 잠깐 끊겼다 다시 붙는 동안엔 글자를 바꾸지 않는다 (깜빡임 방지) */
 if(!online&&Date.now()-lastOnline<6000){clearTimeout(status.t);status.t=setTimeout(status,6100);return}
 const txt=online?`광장에 ${n}명`+(gamers.length?` · 게임 중 ${gamers.length}명`:''):(db?'광장에 연결 중…':'혼자 있는 광장');
 if($('plazaN').textContent!==txt)$('plazaN').textContent=txt;
 let box=$('plazaGame');
 if(!box){box=document.createElement('div');box.id='plazaGame';box.setAttribute('aria-label','게임 하는 중인 친구');$('plazaSub').after(box)}
 box.textContent='';box.hidden=true;
}
async function send(event,payload){try{return online&&await ch.send({type:'broadcast',event,payload})==='ok'}catch{return false}}
function track(){clearTimeout(trackT);trackT=setTimeout(()=>{if(online&&me&&!away)ch.track({id:me.id,name:me.name,busy:false,listing:null,av:me.av,x:+me.tx.toFixed(3),y:+me.ty.toFixed(3)}).catch(()=>{})},400)}
function moveOut(){
 lput('calilab:plazapos:'+me.name,JSON.stringify({x:+me.tx.toFixed(3),y:+me.ty.toFixed(3)}));
 const now=Date.now(),go=()=>{lastMv=Date.now();send('mv',{id:me.id,x:+me.tx.toFixed(3),y:+me.ty.toFixed(3)});track()};
 clearTimeout(mvT);if(now-lastMv>220)go();else mvT=setTimeout(go,220)
}
function hash(s){let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))>>>0;return h}
function people(){return ch?Object.values(ch.presenceState()).map(a=>a[a.length-1]).filter(p=>p&&valid(p.id)&&clean(p.name,12)):[]}
function sync(){
 const seen=new Set([me.id]),gs=new Map();
 for(const p of people()){
  if(p.id===me.id||seen.has(p.id))continue;
  const name=clean(p.name,12);if(name===me.name)continue;
  const game=typeof p.game==='string'?clean(p.game,14):'';if(game)gs.set(name,game);
  const h=hash(p.id),av=ORDER.includes(p.av)?p.av:(chars.get(p.id)?.av||ORDER[h%ORDER.length]),x=num(p.x)??(.1+(h%80)/100),y=num(p.y)??(.5+(h>>8)%45/100);
  seen.add(p.id);
  let c=chars.get(p.id);
  if(!c){c=newChar(p.id,name,av,x,y);chars.set(p.id,c)}
  c.name=name;c.av=av;c.busy=!!p.busy;c.game=game;if(!c.moving&&p.x!=null){c.tx=x;c.ty=y}
 }
 const now=Date.now();
 for(const [id,c] of [...chars]){
  if(seen.has(id)){c.goneAt=0;continue}
  if(!c.goneAt){c.goneAt=now;setTimeout(()=>{if(ch)sync()},4100);seen.add(id);if(c.game)gs.set(c.name,c.game);continue}
  if(now-c.goneAt<4000){seen.add(id);if(c.game)gs.set(c.name,c.game);continue}
  chars.delete(id);bubbles.delete(id)
 }
 gamers=[...gs].map(([name,game])=>({name,game}));
 setNpcs();status()
}
function heard(p){
 if(!p||!valid(p.id)||typeof p.body!=='string')return;
 const body=clean(p.body,70);if(!body)return;
 const key=typeof p.key==='string'?p.key.slice(0,32):'';if(key&&seenKeys.has(p.id+key))return;
 const u=people().find(x=>x.id===p.id);if(!u)return;
 const name=clean(u.name,12),mine=p.id===me.id||name===me.name;
 if(!mine&&Date.now()-(clocks.get(p.id)||0)<650)return;clocks.set(p.id,Date.now());
 if(key)seenKeys.add(p.id+key);
 const game=typeof u.game==='string'?clean(u.game,14):'';
 const m={id:p.id,name,body,mine,key,game,at:Date.now()};
 if(!mine&&muted.has(p.id))return;
 try{window.labBell?.add({id:m.id,name,body,mine,key,game},!mine&&!inView)}catch{}
 logAdd(m);if(chars.has(p.id))say(p.id,body)
}
function invited(p){
 if(!p||p.to!==me?.id||muted.has(p.from))return;
 const u=people().find(x=>x.id===p.from);if(!u)return;
 const n=clean(u.name,12);if(chars.has(p.from))say(p.from,'같이 놀자!');
 logAdd({id:p.from,name:n,body:'같이 놀자고 초대했어! 여기를 누르면 같이 놀기가 열려.',invite:true,at:Date.now()})
}
async function connect(){
 clearTimeout(retryT);
 try{
  if(!window.supabase){status();return}
  if(!db)db=supabase.createClient("https://cpxyozkhijzlaukbybrz.supabase.co","sb_publishable_Ex7i1023EL3Qmy4ApZzP-A_iExrPqBR",{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false}});
  if(ch){db.removeChannel(ch);ch=null}
  online=false;status();
  const c=ch=db.channel('calilab:hall:v1',{config:{presence:{key:me.id},broadcast:{ack:true}}});
  setTimeout(()=>{if(!online&&ch===c)$('plazaN').textContent='광장 연결을 기다리는 중'},9000);
  c.on('presence',{event:'sync'},()=>{if(ch===c)sync()})
  .on('broadcast',{event:'mv'},({payload:p})=>{if(ch!==c||!p||!valid(p.id))return;const u=chars.get(p.id),x=num(p.x),y=num(p.y);if(u&&x!=null&&y!=null){u.tx=x;u.ty=y}})
  .on('broadcast',{event:'hop'},({payload:p})=>{const u=p&&chars.get(p.id);if(u)u.hop=.45})
  .on('broadcast',{event:'say'},({payload:p})=>{if(ch===c)heard(p)})
  .on('broadcast',{event:'invite'},({payload:p})=>{if(ch===c)invited(p)})
  .subscribe(st=>{
   if(ch!==c)return;
   if(st==='SUBSCRIBED'){online=true;retry=0;track();status()}
   else if(['CHANNEL_ERROR','TIMED_OUT','CLOSED'].includes(st)){online=false;status();if(shown){retryT=setTimeout(connect,Math.min(30000,2000*2**retry++))}}
  })
 }catch{online=false;status()}
}
function disconnect(){clearTimeout(retryT);online=false;if(ch&&db)db.removeChannel(ch);ch=null;chars.clear();bubbles.clear();if(me)chars.set(me.id,me)}
/* 같이 놀기 창이 열려 있는 동안엔 그 창이 같은 아이디로 광장에 들어가니까 여기서는 잠깐 빠진다 */
function setAway(on){if(away===on)return;away=on;if(!ch||!online)return;if(on)ch.untrack().catch(()=>{});else track()}

/* ---------- 채팅 기록 ---------- */
const logEl=$('plazaLog');let inView=true;
function logAdd(m){
 const p=document.createElement('p');if(m.mine)p.className='mine';
 const b=document.createElement(m.mine?'b':'button');b.textContent=m.mine?'나':m.name;
 if(!m.mine){b.type='button';b.title='누르면 이 친구 말을 숨기거나 다시 보여 줘';b.onclick=()=>toggleMute(m.id,m.name)}
 const t=document.createElement('small');t.textContent=new Date(m.at||Date.now()).toTimeString().slice(0,5);
 const body=m.invite?document.createElement('button'):document.createElement('span');body.textContent=m.body;
 if(m.invite){body.type='button';body.className='inv';body.onclick=()=>$('partyOpen')?.click()}
 p.dataset.id=m.id;p.append(b);if(m.game&&!m.mine){const g=document.createElement('i');g.className='where';g.textContent=m.game+'에서';p.append(g)}p.append(body,t);
 const stick=logEl.scrollHeight-logEl.scrollTop-logEl.clientHeight<30;
 logEl.append(p);while(logEl.children.length>80)logEl.firstChild.remove();
 if(stick||m.mine)logEl.scrollTop=logEl.scrollHeight
}
function logHistory(){
 logEl.textContent='';seenKeys.clear();
 let list=[];try{list=window.labBell?.list?.()||[]}catch{}
 for(const m of list.slice(-60)){if(!m||typeof m.body!=='string'||muted.has(m.id))continue;if(m.key)seenKeys.add(m.id+m.key);logAdd({id:m.id,name:clean(m.name,12),body:clean(m.body,70),mine:!!m.mine,game:typeof m.game==='string'?clean(m.game,14):'',at:m.at})}
 logEl.scrollTop=logEl.scrollHeight
}
function withBell(n){
 /* 알림 종 스크립트가 늦게 불러와지니까 준비될 때까지 잠깐 기다렸다가 지난 대화를 채운다 */
 if(!window.labBell&&n<20){setTimeout(()=>withBell(n+1),150);return}
 try{window.labBell?.refresh?.();muted=new Set(window.labBell?.muted?.()||[])}catch{muted=new Set()}
 logHistory()
}
function toggleMute(id,name){
 const on=!muted.has(id);if(on)muted.add(id);else muted.delete(id);
 try{window.labBell?.mute?.(id,on)}catch{}
 for(const p of logEl.querySelectorAll('p'))if(p.dataset.id===id)p.classList.toggle('hid',on);
 hint(on?`${name} 친구 말을 숨겼어. 이름을 다시 누르면 보여.`:`${name} 친구 말을 다시 보여 줄게.`)
}
if('IntersectionObserver' in window)new IntersectionObserver(e=>{inView=e[0].isIntersecting}).observe(root);

/* ---------- 말하기 ---------- */
async function talk(text,input){
 const body=clean(text,70);if(!body||!me)return;
 if(/#party=[a-f0-9]{28}/i.test(body)){hint('초대 링크는 같이 놀기 창의 공유 버튼으로 전해 줘.');return}
 if(Date.now()-lastSay<900){hint('조금 천천히 말해 줘.');return}
 lastSay=Date.now();
 const p={id:me.id,body,key:rand()};
 if(!online){say(me.id,body);logAdd({id:me.id,name:me.name,body,mine:true,at:Date.now()});hint('아직 광장에 연결 중이라 나만 볼 수 있어.');return}
 if(input)input.value='';
 if(await send('say',p)){heard(p)}
 else{if(input&&!input.value)input.value=body;hint('전송이 안 됐어. 다시 보내 줘.')}
}
function hint(t){const h=$('plazaHint');h.textContent=t;clearTimeout(hint.t);hint.t=setTimeout(()=>h.textContent='',3200)}
$('plazaTalk').onsubmit=e=>{e.preventDefault();const i=$('plazaText');talk(i.value,i)};
for(const b of document.querySelectorAll('#plazaQuick button'))b.onclick=()=>talk(b.textContent);

/* ---------- 아바타 고르기 ---------- */
const pick=$('plazaPick'),grid=$('plazaPickGrid');
let previews=[],pickRaf=0;
function key(){return 'calilab:avatar:'+(me?.name||'')}
function buildPicker(){
 grid.textContent='';previews=[];
 for(const k of ORDER){
  const b=document.createElement('button');b.type='button';b.dataset.av=k;b.setAttribute('aria-pressed',String(me?.av===k));
  const c=canvas(48,48);c.setAttribute('aria-hidden','true');const s=document.createElement('span');s.textContent=SP[k].n;
  b.append(c,s);b.onclick=()=>choose(k);grid.append(b);previews.push({k,c})
 }
}
function animPicker(now){
 pickRaf=0;if(!pick.open)return;const t=now/1000;
 for(const {k,c} of previews){const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.clearRect(0,0,48,48);const s=SP[k],sc=Math.max(1,Math.floor(44/Math.max(s.w,s.h)));
  const f=s.f>=5?1+Math.floor(t*8)%4:s.f===3?1+Math.floor(t*6)%2:0,bob=s.f===1&&Math.floor(t*4)%2?1:0;
  drawSprite(x,k,f,24,46-bob,s.d==='l',sc)}
 pickRaf=requestAnimationFrame(animPicker)
}
function openPicker(first){
 buildPicker();$('plazaPickTitle').textContent=first?'광장에서 쓸 내 아바타를 골라 줘!':'내 아바타 바꾸기';
 pick.showModal();if(!pickRaf)pickRaf=requestAnimationFrame(animPicker)
}
function choose(k){
 if(!me)return;me.av=k;lput(key(),k);pick.close();paintMine();track();setNpcs();npcs=npcs.filter(n=>n.av!==k);setNpcs();me.hop=.45
}
function paintMine(){
 const c=$('plazaMe'),x=c.getContext('2d'),s=SP[me.av],sc=Math.max(1,Math.floor(30/Math.max(s.w,s.h)));
 x.imageSmoothingEnabled=false;x.clearRect(0,0,c.width,c.height);const draw=()=>drawSprite(x,me.av,0,c.width/2,c.height-1,s.d==='l',sc);
 IMG[me.av].complete?draw():IMG[me.av].onload=draw;
 $('plazaMeName').textContent=SP[me.av].n
}
$('plazaMeBtn').onclick=()=>openPicker(false);
$('plazaPickClose').onclick=()=>pick.close();

/* ---------- 시작과 끝 ---------- */
function start(){
 const s=window.CLA?.session?.();if(!s)return;
 const name=clean(s.name,12);if(!name)return;
 if(me&&me.name===name&&shown)return;
 if(me&&me.name!==name)disconnect();
 const saved=lget('calilab:avatar:'+name),av=ORDER.includes(saved)?saved:null;
 let sp={};try{sp=JSON.parse(lget('calilab:plazapos:'+name))||{}}catch{}
 const sx=num(sp.x)??.5,sy=num(sp.y)??.86;
 me=newChar(rand(),name,av||'coco',sx,sy,true);chars.clear();chars.set(me.id,me);npcs=[];
 root.hidden=false;shown=true;window.labPlazaOn=true;layout(true);paintMine();withBell(0);setNpcs();status();schedule();connect();
 if(!av)setTimeout(()=>openPicker(true),400)
}
function stop(){shown=false;window.labPlazaOn=false;root.hidden=true;logEl.textContent='';disconnect();cancelAnimationFrame(raf);raf=0}
const ov2=$('loginOv');
function check(){if(ov2?.classList.contains('on'))stop();else start()}
if(ov2)new MutationObserver(check).observe(ov2,{attributes:true,attributeFilter:['class']});
addEventListener('resize',()=>{if(shown&&layout())schedule()});
addEventListener('orientationchange',()=>setTimeout(()=>{if(shown&&layout(true))schedule()},300));
document.addEventListener('visibilitychange',()=>{last=0;schedule()});
const party=$('party');if(party){const upd=()=>{setAway(party.open);last=0;schedule()};party.addEventListener('close',upd);new MutationObserver(upd).observe(party,{attributes:true,attributeFilter:['open']})}
window.labPlazaId=()=>me?.id||null;
window.labPlazaMe=()=>me?{av:me.av,x:+me.tx.toFixed(3),y:+me.ty.toFixed(3)}:null;
check();setTimeout(check,800);
})();
