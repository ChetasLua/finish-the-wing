// ---------- player ----------
const film=document.getElementById('film');film.width=W*RS;film.height=H*RS;let ERR=null;
function frame(t){const f=floor(t*FPS+1e-4),s=SHOTS.find(s=>f/FPS<s.b-1e-6)||SHOTS[SHOTS.length-1],draw=i=>{DYN.f=i;DYN.T=i/FPS;BOIL=floor(i/3);s.fn(i/FPS-s.a,i/FPS)};
  if(s!==DYN.shot||(f!==DYN.f+1&&f!==DYN.f)){DYN.shot=s;DYN.s.clear();const keep={...L};DYN.dry=true;for(const k in L)L[k]=NOP;for(let i=max(Math.ceil(s.a*FPS-1e-4),f-20);i<f;i++)draw(i);Object.assign(L,keep);DYN.dry=false}
  draw(f);t=f/FPS;const im=IMP.find(i=>t>=i[0]-.001&&t<i[0]+.082);U.uImp=im?1:0;U.uImpN=im?im[1]:0;present(t)}
window.__frame=frame;if(location.protocol==='file:'&&navigator.webdriver||/Headless/.test(navigator.userAgent))document.body.classList.add('cap');
try{initGL(film);for(const f of INIT)f();frame(0);window.__READY=1}catch(e){ERR=e;document.getElementById('msg').textContent=e.message;console.log('INIT ERR',e.stack);window.__READY=1}
// live playback, locked to the sound
(()=>{const $=i=>document.getElementById(i),bd=document.body,pill=$('pill'),bar_=$('bar'),fillb=bar_.firstElementChild;let ac,buf,src,t0=0,off=0,on=false,last=-1,mv;if(ERR)return;
const now=()=>on?min(DUR,ac.currentTime-t0+off):off;
async function play(at=off){if(!ac){ac=new AudioContext();const b=$('snd').textContent.trim();if(b){const s=atob(b),a=new Uint8Array(s.length);for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i);buf=await ac.decodeAudioData(a.buffer)}}await ac.resume();stop();off=at>=DUR-.05?0:at;if(buf){src=ac.createBufferSource();src.buffer=buf;src.connect(ac.destination);src.start(ac.currentTime+.06,off)}t0=ac.currentTime+.06;on=true;bd.classList.add('on');bd.classList.remove('paused')}
function stop(){if(src){try{src.stop()}catch{}src=null}}
function pause(){off=now();on=false;stop();bd.classList.add('paused')}
function tick(){if(on){const t=max(0,now()),f=floor(t*FPS);if(f!==last&&f<DUR*FPS){last=f;frame(f/FPS)}fillb.style.transform=`scaleX(${t/DUR})`;if(t>=DUR-.01){on=false;off=0;stop();bd.classList.remove('on');pill.textContent='Play again'}}requestAnimationFrame(tick)}
pill.onclick=()=>play(0);film.onclick=()=>on?pause():play();bar_.onclick=e=>play(e.clientX/innerWidth*DUR);addEventListener('keydown',e=>{if(e.code==='Space'){e.preventDefault();on?pause():play()}else if(e.code==='ArrowRight')play(min(DUR-1,now()+5));else if(e.code==='ArrowLeft')play(max(0,now()-5))});
addEventListener('pointermove',()=>{bd.classList.add('move');clearTimeout(mv);mv=setTimeout(()=>bd.classList.remove('move'),1500)});tick()})();
