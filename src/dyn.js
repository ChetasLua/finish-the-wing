// ---------- springs with memory ----------
// Every follower is a damped mass on a spring, stepped six times per drawing. Jump to any second and the
// last 20 drawings are replayed without ink first, so the same time always gives the same frame.
const DYN={f:-99,shot:null,dry:false,s:new Map(),T:0};
function dyn(k,target,hz=3,z=.3,r=0){const n=target.length;let s=DYN.s.get(k);if(!s||s.f<DYN.f-1||s.f>DYN.f){s={f:DYN.f,x:[...target],v:new Array(n).fill(0),t:[...target]};DYN.s.set(k,s);return s.x}if(s.f===DYN.f)return s.x;
  const w=TAU*hz,k1=2*z/w,k2=1/(w*w),k3=r*z/w,N=6,h=1/FPS/N;for(let i=0;i<n;i++){const tv=(target[i]-s.t[i])*FPS;for(let j=1;j<=N;j++){const tg=lerp(s.t[i],target[i],j/N);s.x[i]+=h*s.v[i];s.v[i]+=h*(tg+k3*tv-s.x[i]-k1*s.v[i])/k2}s.t[i]=target[i]}s.f=DYN.f;return s.x}
// how far a hanging thing trails its anchor, seen from the body's own axes
function trail(k,p,a,hz,z,lim=40){const x=dyn(k,p,hz,z),d=rot([x[0]-p[0],x[1]-p[1]],-a),m=hyp(d[0],d[1]);if(m>lim){const q=(lim+(m-lim)*.12)/m;d[0]*=q;d[1]*=q}return d}
const NOP=new Proxy({},{get:(t,k)=>k==='getTransform'?()=>({a:1,b:0}):k==='createLinearGradient'||k==='createRadialGradient'?()=>({addColorStop(){}}):typeof k==='symbol'?undefined:()=>{},set:()=>true});
// blinks and small eye darts, so nobody on the page is ever quite still
const blink=(T,s=0)=>{const c=2.3,i=floor((T+s)/c),u=(T+s)-i*c-hash(i+s*7)*1.6;return u>0&&u<.17?1-abs(u-.085)/.085:0},dart=(T,s=0)=>{const i=floor(T*1.7+s);return[(hash(i)-.5)*.16,(hash(i+40)-.5)*.12]};
