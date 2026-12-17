import librosa,numpy as np,sys
for f in sys.argv[1:]:
    y,sr=librosa.load(f,sr=22050,mono=True)
    t,b=librosa.beat.beat_track(y=y,sr=sr,start_bpm=144,units='time')
    r=librosa.feature.rms(y=y,hop_length=512)[0]; tt=librosa.times_like(r,sr=sr,hop_length=512)
    db=lambda a:20*np.log10(a+1e-6)
    print(f,'dur',round(len(y)/sr,2),'tempo',np.round(t,2),'first beats',np.round(b[:4],2))
    print(' rms/s',' '.join(f'{db(np.sqrt(np.mean(r[(tt>=s)&(tt<s+1)]**2))):.0f}' for s in range(int(len(y)/sr))))
    o=librosa.onset.onset_strength(y=y,sr=sr); S=np.abs(librosa.stft(y,n_fft=2048,hop_length=512))
    fr=librosa.fft_frequencies(sr=sr); lo=S[fr<150].sum(0); hi=S[fr>3000].sum(0)
    lt=librosa.times_like(lo,sr=sr,hop_length=512)
    print(' low/s',' '.join(f'{np.mean(lo[(lt>=s)&(lt<s+1)]):.0f}' for s in range(int(len(y)/sr))))
    print(' hi /s',' '.join(f'{np.mean(hi[(lt>=s)&(lt<s+1)]):.0f}' for s in range(int(len(y)/sr))))
    # local tempo by section
    for a,c in [(0,10),(10,20),(23,33),(48,60)]:
        seg=y[int(a*sr):int(c*sr)]; print('  sec',a,c,'tempo',np.round(librosa.beat.beat_track(y=seg,sr=sr,start_bpm=144)[0],1),end='')
    print()
