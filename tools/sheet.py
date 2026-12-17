# python3 tools/sheet.py prefix cols width out  -> contact sheet from captured stills
import sys,glob,cv2,numpy as np
pre,cols,w,out=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
f=sorted(glob.glob(pre+'_*.jpg'));im=[]
for p in f:
    a=cv2.imread(p);a=cv2.resize(a,(w,round(a.shape[0]*w/a.shape[1])),interpolation=cv2.INTER_AREA);cv2.putText(a,p.split('_')[-1][:-4],(8,22),0,.6,(0,0,0),4);cv2.putText(a,p.split('_')[-1][:-4],(8,22),0,.6,(255,255,255),1);im.append(a)
while len(im)%cols: im.append(np.zeros_like(im[0]))
cv2.imwrite(out,np.vstack([np.hstack(im[i:i+cols]) for i in range(0,len(im),cols)]),[1,88])
