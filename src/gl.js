// ---------- paper, ink, light: everything the drawings sit on ----------
const RS=/[?&]4k/.test(location.search)?2:1,W=1920,H=1080,AW=2112,AH=1188; // RS 2 draws every line again at 3840 x 2160
const mkc=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const CV={A:mkc(AW/2*RS,AH/2*RS),P:mkc(AW*RS,AH*RS),C:mkc(AW*RS,AH*RS),M:mkc(AW/2*RS,AH/2*RS),S:mkc(1920*RS,1080*RS)},L={};for(const k in CV)L[k]=CV[k].getContext('2d',{willReadFrequently:false});
const HEAD=`#version 300 es
precision highp float;precision highp int;`;
const VS=HEAD+`out vec2 v;void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=p;gl_Position=vec4(p*2.-1.,0,1);}`;
const FS=HEAD+`in vec2 v;out vec4 o;
uniform sampler2D tA,tP,tC,tM,tS,tN;
uniform mat3 uH,uG;uniform vec2 uAs;uniform float uLb,uRel,uT,uBo,uDof,uFocus,uLift,uHT,uWetOn,uSky,uGobo,uPk,uDry,uVor;uniform vec2 uSh;
uniform vec4 uR1,uR2;uniform vec3 uKey,uAmb;uniform vec4 uBl,uBl2;uniform vec2 uGo;uniform vec4 uShp,uCurl;uniform float uDeep;
vec4 N(vec2 p){return texture(tN,p);}
float fb(vec2 p){return N(p).a*.55+N(p*2.13+.31).a*.28+N(p*4.7+.7).a*.17;}
float box(vec2 p,vec4 r){vec2 d=max(r.xy-p,p-r.zw);return length(max(d,0.))+min(max(d.x,d.y),0.);}
vec4 tap(sampler2D t,vec2 u,float l){return textureLod(t,u,l);}
vec4 soft(sampler2D t,vec2 u,float l){if(l<.35)return textureLod(t,u,0.);vec4 s=vec4(0);float r=exp2(l)*.62;for(int i=0;i<8;i++){float a=float(i)*2.39996,q=sqrt((float(i)+.5)/8.);s+=textureLod(t,u+vec2(cos(a),sin(a))*q*r/uAs*1.6,max(0.,l-1.2)+uLb);}return s/8.;}
vec3 wood(vec2 p){float pl=floor(p.y/310.);vec2 q=vec2(p.x+pl*733.,p.y);float g=N(vec2(q.x*.00022,q.y*.0046+pl*.37)).a,f=N(vec2(q.x*.0009,q.y*.021)).a,h=N(vec2(q.x*.0021,q.y*.06)).r;
 float ring=sin((g*9.+q.y*.011+f*1.4)*6.);vec3 c=mix(vec3(.185,.088,.052),vec3(.40,.215,.125),smoothstep(-.9,1.,ring)*.55+f*.4);c*=.72+.5*h;float e=abs(fract(p.y/310.)-.5)*310.;c*=mix(.35,1.,smoothstep(154.6,151.,e));float sc=smoothstep(.71,.74,N(vec2(p.x*.0017+p.y*.0009,p.y*.0019-p.x*.0005)).g);c+=sc*.05;return c;}
vec3 paperAt(vec2 p){vec4 a=N(p/760.),b=N(p/233.+.37);float t=a.r*.6+b.r*.4;vec3 c=vec3(.952,.918,.846);c*=1.+(a.a-.5)*.055+(b.g-.5)*.03;c+=(t-.5)*.052;float fib=smoothstep(.80,.9,N(vec2(p.x/900.,p.y/310.)).g);c-=fib*vec3(.035,.045,.06);return c;}
void main(){vec2 fr=vec2(v.x,1.-v.y)*vec2(1920.,1080.);vec3 hh=uH*vec3(fr-vec2(960.,540.),1.);vec2 ar=hh.xy/hh.z;vec3 pgh=uG*vec3(ar,1.);vec2 pg=pgh.xy;
 vec2 au=ar/uAs+.5;float lod=uDof*pow(abs((fr.y-uFocus)/540.),1.35)*4.2;
 // redraw wobble: the whole drawing breathes at 8 drawings a second
 vec2 wb=(N(pg*.0011+vec2(uBo*.137,uBo*.071)).ag-.5)*2.1+(N(pg*.0053+vec2(uBo*.31,.2)).ga-.5)*1.1;vec2 u=au+wb/uAs;
 float d1=box(pg,uR1),d2=box(pg,uR2),dd=min(d1,d2)+ (N(pg/300.).a-.5)*3.;float on=1.-smoothstep(-.8,.8,dd);
 float cf=0.,cs=0.;if(uCurl.z>1.){vec2 cd=normalize(vec2(uCurl.x>(uR1.x+uR1.z)*.5?-1.:1.,uCurl.y>(uR1.y+uR1.w)*.5?-1.:1.)*vec2(1.,.8));float sc=dot(pg-uCurl.xy,cd)+(N(pg/1900.).a-.5)*26.,D=uCurl.z;if(sc<D){on=0.;dd=max(dd,(D-sc)*.35);}else if(sc<D*2.){vec2 mp=pg-cd*2.*(sc-D);if(box(mp,uR1)<0.){cf=1.;cs=(sc-D)/D;}}else if(sc<D*2.7){cs=-(D*2.7-sc)/(D*.7);}}
 vec4 nz=N(pg/410.),nf=N(pg/120.);float tooth=N(pg/233.+.37).r*.5+N(pg/97.).r*.5;
 vec3 pap=paperAt(pg);
 // watercolour: wet edge, pooled rim, granulation
 vec2 wu=u+(vec2(nz.a,N(pg/410.+.5).a)-.5)*13./uAs+(vec2(nf.a,nf.g)-.5)*6./uAs;vec4 w=soft(tA,wu,lod);vec4 wl=textureLod(tA,wu,4.+uLb);float wa=w.a;vec3 wc=w.rgb/max(w.a,.001);
 float rim=clamp((wa-wl.a)*1.5,0.,1.),gran=(tooth-.5)*.75+(nz.a-.5)*.7+(N(pg/150.+.6).b-.5)*.35;float den=wa*(.86+gran*.55+rim*.75);
 vec3 od=-log(clamp(wc,.04,.985));vec3 wash=exp(-od*max(den,0.));
 if(uHT>.001){vec3 cmy=1.-mix(vec3(1),wc,wa);vec3 ht=vec3(1);float per=11.5;for(int i=0;i<3;i++){float an=i==0?.26:i==1?1.31:.785;mat2 m=mat2(cos(an),-sin(an),sin(an),cos(an));vec2 q=m*(pg+float(i)*vec2(2.3,-1.6))/per;float ds=length(fract(q)-.5),c=clamp(cmy[i]*(1.+gran*.25),0.,1.);float r=sqrt(c*.92/3.14159)*1.16;float k=c>.9?1.:clamp((r-ds)/.12+.5,0.,1.)*smoothstep(.02,.07,c);vec3 ink=i==0?vec3(.0,.60,.70):i==1?vec3(.93,.22,.36):vec3(.99,.83,.14);ht*=mix(vec3(1),ink,k*(.93+gran*.2));}wash=mix(wash,ht,uHT);}
 vec3 col=pap*wash;
 // line print: ink sinks into the tooth
 vec4 p=soft(tP,u,lod);float pa=p.a;vec3 pc=p.rgb/max(pa,.001);float bite=clamp(1.06-smoothstep(.62,.92,tooth)*.42*uDry-(1.-smoothstep(.3,.8,pa))*.35*(1.-tooth),0.,1.2);vec3 po=-log(clamp(pc,.07,.99));col*=exp(-po*pa*bite*1.02);col=max(col,vec3(.085,.075,.10)*step(.5,pa)*pa);
 // desk
 vec3 wd=wood(pg)*(1.-.55*exp(-max(dd,0.)/42.))*mix(1.,.35,uDeep*smoothstep(260.,0.,min(abs(d1),abs(d2))));col=mix(wd,col,on);
 // wet black ink
 if(uWetOn>.001){vec2 mu=au+(vec2(fb(pg/2300.+uT*.02),fb(pg/2300.+.4-uT*.02))-.5)*46./uAs+wb*.5/uAs;float m0=textureLod(tM,mu,1.+uLb).r;vec2 e=vec2(3.,0.)/uAs;float hL=textureLod(tM,mu,3.2+uLb).r;vec2 gr=vec2(textureLod(tM,mu+e.xy*3.,3.2+uLb).r-textureLod(tM,mu-e.xy*3.,3.2+uLb).r,textureLod(tM,mu+e.yx*3.,3.2+uLb).r-textureLod(tM,mu-e.yx*3.,3.2+uLb).r);
  float k=smoothstep(.45,.54,m0);vec2 q0=pg+(vec2(textureLod(tN,pg/2600.+uT*.01,4.5).a,textureLod(tN,pg/2600.+.5-uT*.01,4.5).a)-.5)*900.;float n1=clamp((textureLod(tN,vec2(q0.x/3600.,q0.y/1300.)+vec2(uT*.015,0.),4.6).a-.5)*1.5+.5,0.,1.),n2=clamp((textureLod(tN,vec2(q0.x/2900.+.3,q0.y/1000.)-vec2(uT*.02,0.),4.6).a-.5)*1.5+.5,0.,1.);
  vec3 ir=.5+.5*cos(6.283*(n2*1.6+pg.x/5200.+vec3(0.,.33,.67)));vec3 ik=vec3(.036,.031,.052)+vec3(.020,.026,.050)*n1;float g1=smoothstep(.034,.006,abs(fract(n1*5.)-.5)/5.*1.6)*smoothstep(.40,.60,n2),g2=smoothstep(.022,.004,abs(fract(n2*4.)-.5)/4.*1.6)*smoothstep(.46,.62,n1);ik+=g1*mix(vec3(.45,.55,.75),ir,.5)*.46+g2*ir*.34;
  float rimw=smoothstep(.54,.66,m0)*(1.-smoothstep(.66,.90,m0));ik+=rimw*mix(vec3(.42,.50,.72),ir,.35)*.62*smoothstep(-.2,.25,dot(normalize(gr+1e-5),vec2(.45,.9)));
  float sh=smoothstep(.16,.5,textureLod(tM,mu+vec2(-8.,-11.)/uAs,3.+uLb).r);col*=mix(1.,.62,sh*(1.-k)*on);
  // chromatography: water opens black into every colour it was made of
  for(int i=0;i<2;i++){vec4 B=i==0?uBl:uBl2;if(B.z>1.){vec2 q=pg-B.xy;float an=atan(q.y,q.x);float n=fb(vec2(an*.35+B.x*.01,.2+B.z*.0002))*.46+fb(pg/620.)*.6+N(vec2(an*1.9,.6)).a*.16;float r=length(q)/B.z/(.45+n);float in1=1.-smoothstep(.93,1.0,r);vec3 c=vec3(.99,.93,.66);c=mix(c,vec3(.99,.76,.16),smoothstep(.10,.30,r));c=mix(c,vec3(.97,.42,.24),smoothstep(.30,.46,r));c=mix(c,vec3(.90,.22,.52),smoothstep(.44,.60,r));c=mix(c,vec3(.43,.29,.80),smoothstep(.58,.72,r));c=mix(c,vec3(.08,.56,.82),smoothstep(.70,.86,r));c=mix(c,vec3(.03,.22,.45),smoothstep(.86,1.,r));
    float fe=N(vec2(an*2.6,r*.35)).a;c*=.86+.30*fe+(tooth-.5)*.22;c=mix(c,pap,.10+.25*smoothstep(.55,.8,fe)*(1.-r));ik=mix(ik,c,in1*B.w);}}
  col=mix(col,ik,k);}
 if(cf>.5){vec3 bk=paperAt(pg*1.07+300.)*mix(.70,1.06,smoothstep(0.,.45,cs))*mix(1.,.86,smoothstep(.6,1.,cs));col=bk;}else if(cs<0.)col*=1.+.42*cs;
 // sky painting revealed through brush marks
 float sk=0.;if(uSky>.001){vec4 m=textureLod(tM,au+(nz.ag-.5)*22./uAs,1.+uLb);sk=smoothstep(.36,.6,m.g+(N(pg/90.).b-.5)*.22);if(uSky>1.5)sk=1.;vec2 su=fr/vec2(1920.,1080.);vec3 s=texture(tS,su).rgb;s*=s;s=sqrt(s);vec4 g1=N(fr/610.),g2=N(fr/170.+.3);s*=1.+(g1.b-.5)*.10+(g2.b-.5)*.07+(g2.r-.5)*.045;s+=(g1.g-.5)*vec3(.035,.008,-.035);col=mix(col,s,sk);}
 // a drawing that has left the page throws a shadow
 if(uLift>.01){vec2 so=uSh*uLift/uAs;float s=0.;for(int i=0;i<6;i++){float a=float(i)*2.4;s+=textureLod(tC,u+so+vec2(cos(a),sin(a))*uLift*.16/uAs,clamp(log2(uLift*.18+1.),0.,5.)+uLb).a;}col*=1.-.52*s/6.*(1.-sk);}
 // painted cel
 vec4 c=soft(tC,u,lod*.8);if(c.a>.002){vec3 cc=c.rgb/c.a;float lum=dot(cc,vec3(.3,.6,.1)),pt=smoothstep(.12,.3,lum);vec4 g1=N(pg/330.+.2),g2=N(pg/110.);float m=((g1.b-.5)*.15+(g2.b-.5)*.10+(g2.r-.5)*.085)*pt*uPk;cc*=1.+m;cc+=vec3(.5,.1,-.45)*(g1.g-.5)*.075*pt;float cr=c.a;if(lum<.2)cr*=1.-smoothstep(.78,.95,tooth)*.30*uDry*(1.-sk);col=mix(col,cc,cr);}
 // window light falling over the sheet
 vec2 gq=(pg-uGo)/1500.;gq=mat2(.94,-.34,.34,.94)*gq;float px=abs(fract(gq.x*1.6)-.5),py=abs(fract(gq.y*1.05+.2)-.5);float win=smoothstep(.485,.41,px)*smoothstep(.49,.435,py);float lf=smoothstep(.38,.62,fb(gq*.55+vec2(uT*.008,uT*.004))+.12*fb(gq*1.4-uT*.01));float gb=win*mix(.55,1.,lf);
 vec3 li=mix(uKey,mix(uAmb,uKey*1.10,gb),uGobo);float rel=(N(pg/233.+.37+vec2(.0035,.0045)).r-N(pg/233.+.37).r);li*=1.+rel*uRel*(1.-sk);if(sk<1.)col*=mix(li,vec3(1),sk);
 // flying shadow on the desk
 if(uShp.z>0.){vec2 q=(pg-uShp.xy)/uShp.z;float s=0.;for(int i=0;i<10;i++){float a=float(i)*2.4,r=sqrt(float(i)/10.)*.02;vec2 z=q+vec2(cos(a),sin(a))*r;if(abs(z.x)<.5&&abs(z.y)<.5)s+=textureLod(tS,vec2(z.x*.5625+.5,z.y+.5),2.+uLb).r;}col*=1.-.60*s/10.*uShp.w;}
 o=vec4(col,1);}`;
const FP=HEAD+`in vec2 v;out vec4 o;uniform sampler2D t,tN;uniform float uT,uHal,uVig,uGr,uCa,uFl,uSat,uImp,uImpN,uLb;uniform vec3 uFlc,uTint;
void main(){vec2 c=v-.5;float r2=dot(c,c);vec2 ca=c*r2*uCa;vec3 k;k.r=texture(t,v+ca).r;k.g=texture(t,v).g;k.b=texture(t,v-ca).b;vec3 h=vec3(0);for(int i=0;i<3;i++){float l=3.+float(i)*1.5;vec3 b=textureLod(t,v,l+uLb).rgb;h+=max(b-.80,0.)*vec3(1.,.74,.50);}k+=h*uHal;k*=uTint;float lu=dot(k,vec3(.3,.59,.11));k=mix(vec3(lu),k,uSat);k*=1.-uVig*smoothstep(.12,.62,r2*1.25);k=k*1.02+vec3(.010,.008,.014)*(1.-lu);vec3 hi=.80+(1.-exp(-(k-.80)/.19))*.185;k=mix(k,hi,step(.80,k));float g;g=(texture(tN,v*vec2(3.1,1.75)+vec2(fract(uT*7.13),fract(uT*3.77))).r-.5)+(texture(tN,v*vec2(7.7,4.3)+vec2(fract(uT*2.3),fract(uT*9.1))).r-.5)*.6;k+=g*uGr*clamp(1.12-.95*pow(lu,1.5),.15,1.1);if(uImp>.5){float q=dot(texture(t,v).rgb,vec3(.3,.59,.11)),e=smoothstep(.40,.47,q+(texture(tN,v*vec2(5.3,3.)).b-.5)*.20);vec3 hot=texture(t,v).rgb;float rd=smoothstep(.16,.30,hot.r-max(hot.g,hot.b));vec3 a=mix(vec3(.09,.07,.11),vec3(.965,.93,.85),uImpN>.5?1.-e:e);k=mix(a,vec3(.90,.18,.12),rd);k+=g*uGr;}k=mix(k,uFlc,uFl*(1.-uImp));o=vec4(k,1);}`;
let GLC,G={};
function initGL(cv){const gl=GLC=cv.getContext('webgl2',{antialias:false,alpha:false,preserveDrawingBuffer:true});if(!gl)throw new Error('This film needs WebGL2');gl.getExtension('EXT_color_buffer_float');
  const prog=fs=>{const p=gl.createProgram();for(const [t,s] of [[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,fs]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(h));gl.attachShader(p,h)}gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));const u={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const a=gl.getActiveUniform(p,i);u[a.name]=[gl.getUniformLocation(p,a.name),a.type]}return{p,u}};
  G.main=prog(FS);G.post=prog(FP);G.vao=gl.createVertexArray();gl.bindVertexArray(G.vao);
  const tex=(w,h,wrap)=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texStorage2D(gl.TEXTURE_2D,Math.floor(Math.log2(max(w,h)))+1,gl.RGBA8,w,h);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,wrap);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,wrap);return t};
  G.t={};for(const k in CV)G.t[k]=tex(CV[k].width,CV[k].height,gl.CLAMP_TO_EDGE);G.n=tex(1024,1024,gl.REPEAT);gl.bindTexture(gl.TEXTURE_2D,G.n);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,1024,1024,gl.RGBA,gl.UNSIGNED_BYTE,noiseTex(1024));gl.generateMipmap(gl.TEXTURE_2D);
  G.ft=tex(W*RS,H*RS,gl.CLAMP_TO_EDGE);G.fb=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,G.fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,G.ft,0)}
// R paper tooth, G long mottle, B flat-brush dabs, A soft cloud noise. All tile.
function noiseTex(n){const o=new Uint8Array(n*n*4),lat=(per,seed)=>{const a=new Float32Array(per*per);const r=rng(seed);for(let i=0;i<a.length;i++)a[i]=r();return(x,y)=>{const fx=x*per/n,fy=y*per/n,i=floor(fx),j=floor(fy),u=fx-i,v=fy-j,s=u*u*(3-2*u),t=v*v*(3-2*v),A=(i%per),B=(i+1)%per,C=(j%per)*per,D=((j+1)%per)*per;return lerp(lerp(a[A+C],a[B+C],s),lerp(a[A+D],a[B+D],s),t)}};
  const c=[8,16,32,64,128].map((p,i)=>lat(p,i+3)),t=[180,340,512].map((p,i)=>lat(p,i+20)),m=[24,60,140].map((p,i)=>lat(p,i+40));const dab=new Float32Array(n*n).fill(.5),r=rng(77);
  for(let k=0;k<2600;k++){const a=r()*PI,hx=26+r()*70,hy=8+r()*22,cx=r()*n,cy=r()*n,ca=cos(a),sa=sin(a),val=r(),op=.25+.4*r(),R=Math.ceil(hx+hy);for(let y=-R;y<=R;y+=1)for(let x=-R;x<=R;x+=1){const u=abs(x*ca+y*sa)/hx,v=abs(-x*sa+y*ca)/hy;if(u>1||v>1)continue;const e=min((1-u)*hx/7,(1-v)*hy/4,1)*op,i=((cy+y+n*2)%n|0)*n+((cx+x+n*2)%n|0);dab[i]+=(val-dab[i])*e}}
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){const i=(y*n+x)*4;o[i]=255*clamp((t[0](x,y)*.42+t[1](x,y)*.36+t[2](x,y)*.22-.5)*1.5+.5);o[i+1]=255*clamp((m[0](x,y)*.5+m[1](x,y)*.3+m[2](x,y)*.2-.5)*1.5+.5);o[i+2]=255*dab[y*n+x];o[i+3]=255*clamp((c[0](x,y)*.42+c[1](x,y)*.27+c[2](x,y)*.16+c[3](x,y)*.09+c[4](x,y)*.06-.5)*1.7+.5)}return o}
const setU=(pr,o)=>{const gl=GLC;for(const k in o){const u=pr.u[k];if(!u)continue;const v=o[k];switch(u[1]){case gl.FLOAT:gl.uniform1f(u[0],v);break;case gl.FLOAT_VEC2:gl.uniform2fv(u[0],v);break;case gl.FLOAT_VEC3:gl.uniform3fv(u[0],v);break;case gl.FLOAT_VEC4:gl.uniform4fv(u[0],v);break;case gl.FLOAT_MAT3:gl.uniformMatrix3fv(u[0],true,v);break;default:gl.uniform1i(u[0],v)}}};
// ---------- camera: a flat look at the page, plus a tilt ----------
let CAM,U;
function cam(c){c={x:0,y:0,z:1,r:0,tx:0,ty:0,ov:1.06,...c};CAM=c;QL=clamp(.8*RS*c.z,1,4);const asx=W*c.ov,asy=H*c.ov;c.k=AW/asx;for(const k of 'APCM'){const g=L[k],d=(k==='A'||k==='M')?.5:1;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.clearRect(0,0,AW*RS,AH*RS);g.setTransform(d*c.k*RS,0,0,d*c.k*RS,d*AW/2*RS,d*AH/2*RS);g.rotate(-c.r);g.scale(c.z,c.z);g.translate(-c.x,-c.y)}
  const f=1750,s=sin(c.tx),q=cos(c.tx),s2=sin(c.ty),q2=cos(c.ty),A=[f*q,0,0,0,f,0,0,s,f*q],B=[f,0,0,0,f*q2,0,s2,0,f*q2];const M=mul(A,B),cr=cos(c.r)/c.z,sr=sin(c.r)/c.z;
  U={uLb:RS>1?1:0,uCurl:[0,0,0,0],uH:M,uG:[cr,-sr,c.x,sr,cr,c.y,0,0,1],uAs:[asx,asy],uDof:0,uFocus:540,uLift:0,uSh:[14,18],uHT:0,uWetOn:0,uSky:0,uGobo:.8,uPk:1,uDry:1,uRel:.34/Math.pow(c.z,.9),uR1:[-1e5,-1e5,1e5,1e5],uR2:[1e6,1e6,1e6,1e6],uKey:[.985,.955,.90],uAmb:[.74,.745,.81],uBl:[0,0,0,0],uBl2:[0,0,0,0],uGo:[0,0],uShp:[0,0,0,0],uDeep:0,uHal:.26,uVig:.34,uGr:.055,uCa:.006,uFl:0,uSat:1.04,uFlc:[1,.98,.93],uTint:[1,1,1]}}
const mul=(a,b)=>{const o=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)o.push(a[i*3]*b[j]+a[i*3+1]*b[3+j]+a[i*3+2]*b[6+j]);return o};
function present(t){const gl=GLC;gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);const need={A:1,P:1,C:1,M:U.uWetOn>0||U.uSky>0,S:U.uSky>0||U.uShp[2]>0||0};let i=0;for(const k in CV){gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,G.t[k]);if(need[k]){gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,CV[k]);gl.generateMipmap(gl.TEXTURE_2D)}i++}
  gl.activeTexture(gl.TEXTURE5);gl.bindTexture(gl.TEXTURE_2D,G.n);gl.useProgram(G.main.p);setU(G.main,{...U,tA:0,tP:1,tC:2,tM:3,tS:4,tN:5,uT:t,uBo:BOIL});gl.bindFramebuffer(gl.FRAMEBUFFER,G.fb);gl.viewport(0,0,W*RS,H*RS);gl.drawArrays(gl.TRIANGLES,0,3);
  gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,G.ft);gl.generateMipmap(gl.TEXTURE_2D);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.useProgram(G.post.p);setU(G.post,{...U,t:0,tN:5,uT:t});gl.drawArrays(gl.TRIANGLES,0,3)}
