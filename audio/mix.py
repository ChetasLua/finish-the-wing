# score + foley on the picture's own clock -> audio/mix.wav, audio/mix.m4a
import numpy as np,librosa,soundfile as sf,subprocess,imageio_ffmpeg
from scipy.signal import butter,sosfilt,fftconvolve
SR=48000;N=int(60*SR);B=60/144;bar=lambda n:(n-1)*4*B
db=lambda x:10**(x/20)
def load(n,st=False):
    y,_=librosa.load(f'audio/raw/{n}.mp3',sr=SR,mono=not st);return y
def trim(y,th=.03):
    i=np.argmax(np.abs(y)>th*np.abs(y).max());return y[max(0,i-int(.003*SR)):]
lib={}
def clip(n,off=0,dur=None,rate=1,raw=False):
    if n not in lib: lib[n]=load(n)
    y=lib[n][int(off*SR):]
    if not raw: y=trim(y)
    if rate!=1: y=librosa.resample(y,orig_sr=int(SR*rate),target_sr=SR,res_type='soxr_hq')
    if dur: y=y[:int(dur*SR)]
    return y/max(1e-6,np.abs(y).max())
lp=lambda y,f,o=2:sosfilt(butter(o,f,fs=SR,output='sos'),y)
hp=lambda y,f,o=2:sosfilt(butter(o,f,'high',fs=SR,output='sos'),y)
rng=np.random.default_rng(4);ir=rng.normal(size=(int(2.6*SR),2))*np.exp(-np.arange(int(2.6*SR))/SR*2.6)[:,None];ir=np.stack([lp(hp(ir[:,i],180),3600) for i in (0,1)],1);ir/=np.sqrt((ir**2).sum(0))
dry=np.zeros((N+SR*4,2));wet=np.zeros((N+SR*4,2))
def put(t,y,g=-18,pan=0,rev=0,fi=.002,fo=.03,f=None,low=None):
    y=y.copy()
    if low: y=lp(y,low,3)
    a=min(len(y),int(fi*SR));b=min(len(y),int(fo*SR));y[:a]*=np.linspace(0,1,a);y[-b:]*=np.linspace(1,0,b)
    if f is not None: y*=f(np.arange(len(y))/SR)
    s=np.stack([y*np.cos((pan+1)*np.pi/4),y*np.sin((pan+1)*np.pi/4)],1)*db(g)*1.414;i=int(t*SR);k=min(len(y),len(dry)-i);dry[i:i+k]+=s[:k];wet[i:i+k]+=s[:k]*rev
seg=lambda *p:(lambda x:np.interp(x,[a for a,_ in p],[b for _,b in p]))
bell=lambda t,g=-15,pan=.15,rev=.25,**k:put(t,clip('bell'),g,pan,rev,**k)
# 1 anticipation
put(0,clip('pen',.4,.93),-19,.1,.06);put(.95,clip('pen',3.2,.70),-20,0,.06)
put(0,clip('gulls',12,8.4,raw=True),-27,0,0,1.2,1.6);put(2.26,clip('drip',0,1.4),-17,.3,.2,low=5000)
put(3.58,clip('wings',0,.5,1.35),-25,-.1,.05);put(6.44,clip('whoosh',0,.9,1.1),-23,.1,.1)
for i in range(4): put(6.16+i*.09,clip('drip',0,.22,1.9+.2*i),-31+i,.2,.1)
# 2 surprise
put(8.42,clip('gulp',0,.6,1.15),-17,0,.12);put(8.74,clip('squawk',0,.5,.92),-18,0,.2);put(8.8,clip('whoosh',0,1.3,.8),-19,0,.1);put(9.36,clip('boing',0,.5,.75),-18,0,.1);put(9.50,clip('rip',0,.5),-21,0,.1)
put(10.0,clip('boing',0,.9,1.1),-16,0,.1);bell(10.03,-14)
# 3 joy
put(10.6,clip('flutter',1,1.3,1.1),-31,.3,.05,.2,.4);put(11.78,clip('flutter',2,.9,.9),-26,.4,.08,.1,.4)
for t in (10.46,11.25,11.36,11.87): put(t,clip('boing',0,.28,1.7),-30,.35,.05)
put(10.5,clip('bike',1,2.9,raw=True),-27,0,0,.2,.2)
for t,g in [(11.18,-24),(12.06,-23),(12.97,-21)]: put(t,clip('whoosh',0,.6,1.25),g,.2,.08)
put(13.62,clip('boing',0,.5,.8),-21,0,.06);put(15.18,clip('whoosh',0,1.0,.9),-19,0,.12);put(16.06,clip('boing',0,.7,.9),-18,0,.1);bell(16.08,-18)
for i in range(4):
    t=bar(11)+(i+1)*B;put(t-.40,clip('splash',0,.45,1.5),-25,.5,.08);put(t-.04,clip('gulp',0,.35,1.25+.08*i),-16,.1,.06)
put(18.46,clip('gulp',0,.8,.88),-14,0,.1);bell(18.75,-13)
put(18.80,clip('drip',0,.5,1.7),-22,.1,.5)
# 4 disgust
put(19.97,clip('gulp',0,.3,1.6),-13,0,.06);put(20.02,clip('skid',0,.9),-24,0,.08,fo=.3)
put(21.80,clip('balloon',0,.65,.9),-21,0,.05,.05,.2)
put(22.46,clip('blegh',0,1.0,.95),-10,-.1,.12);put(22.52,clip('vortex',3,.85,raw=True),-19,-.4,.05,.05,.2);put(23.30,clip('splash',0,1.0,.8),-10,-.45,.15)
# 5 fear
put(23.4,clip('rumble',2,6.6,raw=True),-15,-.3,0,.6,.8);put(24.6,clip('wave',4,10.45,raw=True),-20,-.35,0,1.0,.04,low=2600,f=seg((0,.35),(3,.9),(5.2,1),(5.9,.45),(8.6,.55),(10.3,1)))
put(24.9,clip('bike',4,4.4,raw=True),-27,.2,0,.1,.1);put(25.82,clip('squawk',0,.5,.8),-21,.1,.2);put(29.36,clip('skid',0,1.2),-19,.1,.1,fo=.4)
for t in (25.633,25.667,26.467,26.50): put(t,clip('pluck',0,.9,.5),-15,.15,.2,low=3800)
# 6 trust
put(30.64,clip('wings',0,.5,1.5),-25,-.1,.05);bell(31.25,-11,.25,.35);bell(32.5,-17,.25,.4)
put(33.33,clip('whoosh',0,1.4,.75),-17,0,.15);put(34.06,clip('boing',0,.5,.85),-17,0,.12);bell(34.20,-10,-.25,.8);put(34.22,clip('brush',.1,.22,1.2),-22,-.1,.4);put(34.40,clip('brush',.5,.22,1.3),-22,-.1,.4);put(34.60,clip('whoosh',0,.7,1.1),-21,0,.15);put(34.885,clip('splash',0,.9,.62),-9,-.2,.5)
# 7 sadness: almost nothing
bell(36.12,-22,-.3,1.2,low=900);put(39.96,clip('drip',0,1.6),-9,-.1,.55);put(42.35,clip('rumble',5,1.2,raw=True),-19,-.2,0,.5,.1)
# 8 anger
put(45.32,clip('whoosh',0,.8,1.1),-21,.2,.06);put(46.10,clip('splash',0,1.1,.7),-9,-.2,.15)
put(46.25,clip('vortex',8,2.5,.9,raw=True),-13,-.3,.05,.1,.15,low=4200,f=seg((0,.5),(1.6,1),(2.4,.7)))
for i in range(4): put(46.667+i*B,clip('gulp',0,.5,.95-.09*i),-11,-.1,.06)
put(48.72,clip('balloon',0,1.2,.6),-17,-.2,.06,.02,.3);bell(49.17,-11,-.2,.7,low=1700);put(49.62,clip('balloon',1.2,.38,1.1),-19,-.2,0)
# 9 the wing
put(50.0,clip('splash',0,1.2,.9),-8,0,.2);put(50.0,clip('whoosh',0,1.2,.9),-13,0,.15);put(50.0,clip('rip',0,.4,.8),-18,0,.1);bell(50.50,-12,.35,.3);put(50.62,clip('drip',0,.5,1.7),-22,.2,.5)
for i,t in enumerate((.96,1.30,1.64)): put(50.0+t,clip('brush',.05+i*.45,.36),-15,-.25,.08)
put(52.08,clip('wings',0,1,.9),-13,-.1,.1);put(52.5,clip('whoosh',0,.35,1.5),-23,-.1,.05);put(52.70,clip('gulp',0,.16,1.9),-19,.1,.05);bell(52.72,-9,.1,.4);put(52.95,clip('whoosh',0,1.4,.8),-16,.2,.15)
# 10 sky
for k in range(4): put(53.55+k*2*B,clip('wings',0,1,.82),-18-k,0,.12)
put(53.6,clip('gulls',12,3.3,raw=True),-22,0,0,.4,.5)
# 11 desk
put(57.15,clip('wings',0,1,.75),-21,-.5,.4);put(57.55,clip('whoosh',0,1.6,.6),-23,0,.2);put(57.98,clip('wings',0,1,.75),-21,.35,.4)
put(58.40,clip('brush',.5,.32),-15,-.3,.12);put(58.45,clip('flutter',.6,1.1,.85),-18,.45,.1,.06,.5);bell(58.78,-12,0,.6);put(59.18,clip('drip',0,.4,1.8),-21,-.3,.3)
sfx=dry+np.stack([fftconvolve(wet[:,i],ir[:,i])[:len(wet)] for i in (0,1)],1);sfx=np.stack([lp(hp(sfx[:,i],45),7500) for i in (0,1)],1)[:N]
m=load('m1',True).T[int(.055*SR):];m=np.pad(m,((0,max(0,N-len(m))),(0,0)))[:N]
# lift the quiet intro and the piano a little, leave the drops alone; duck for the two lines that matter
t=np.arange(N)/SR;env=np.interp(t,[0,9.4,9.95,10,35,36.3,36.7,42.9,43.3,48.6,49.1,49.9,50,60],[6,6,1,0,0,0,6,6,0,0,-4,-2,0,0]);duck=np.interp(t,[31.15,31.25,31.7,32.2],[0,-7,-7,0])+np.interp(t,[34.1,34.19,34.5,34.62],[0,-9,-9,0])+np.interp(t,[52.45,52.52,52.80,52.92],[0,-5,-5,0])+np.interp(t,[22.4,22.5,23.1,23.3],[0,-3,-3,0])
m=m*db(-2.2+env+duck)[:,None];mix=m+sfx*db(3)
mix*=np.interp(t,[0,.02,59.3,60],[0,1,1,0])[:,None]
# gentle limiter
pk=np.abs(mix).max(1);w=int(.004*SR);from scipy.ndimage import maximum_filter1d,uniform_filter1d
g=np.minimum(1,.84/np.maximum(1e-6,uniform_filter1d(maximum_filter1d(pk,w*2+1),w)));mix*=uniform_filter1d(g,w)[:,None];mix=np.clip(mix,-.94,.94)
sf.write('audio/mix.wav',mix.astype(np.float32),SR,subtype='PCM_16');FF=imageio_ffmpeg.get_ffmpeg_exe();subprocess.run([FF,'-y','-v','error','-i','audio/mix.wav','-c:a','aac','-b:a','256k','-movflags','+faststart','audio/mix.m4a'],stdin=subprocess.DEVNULL)
r=subprocess.run([FF,'-nostdin','-i','audio/mix.wav','-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr;print(r[r.rfind('Summary'):])
mono=mix.mean(1);S=np.abs(np.fft.rfft(mono))**2;f=np.fft.rfftfreq(N,1/SR);print('energy >4k %.2f%%  >8k %.2f%%'%(100*S[f>4000].sum()/S.sum(),100*S[f>8000].sum()/S.sum()))
r=lambda y:20*np.log10(np.sqrt(np.mean(y**2))+1e-9);print('sec  music  sfx');print(' '.join(f'{s}:{r(m[s*SR:(s+1)*SR]):.0f}/{r(sfx[s*SR:(s+1)*SR]*db(3)):.0f}' for s in range(60)))
