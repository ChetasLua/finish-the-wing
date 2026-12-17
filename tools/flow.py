# python3 tools/flow.py film.mp4 out.jpg step "a-b,a-b" [cols] [w] : consecutive frames from the ENCODED file
import cv2,sys,numpy as np
v=cv2.VideoCapture(sys.argv[1]);step=int(sys.argv[3]);cols=int(sys.argv[5]) if len(sys.argv)>5 else 10;w=int(sys.argv[6]) if len(sys.argv)>6 else 236
rows=[]
for seg in sys.argv[4].split(','):
    a,b=map(float,seg.split('-'));fs=list(range(round(a*24),round(b*24)+1,step));im=[]
    for f in fs:
        v.set(cv2.CAP_PROP_POS_FRAMES,f);ok,x=v.read()
        if not ok: continue
        x=cv2.resize(x,(w,round(w*9/16)),interpolation=cv2.INTER_AREA);s=f'{f/24:.2f}';cv2.putText(x,s,(4,13),0,.42,(0,0,0),3);cv2.putText(x,s,(4,13),0,.42,(255,255,255),1);im.append(x)
    while len(im)%cols: im.append(np.full_like(im[0],40))
    rows+=[np.hstack(im[i:i+cols]) for i in range(0,len(im),cols)]
cv2.imwrite(sys.argv[2],np.vstack(rows),[1,86])
