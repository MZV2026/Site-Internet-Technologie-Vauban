import numpy as np,matplotlib;matplotlib.use('Agg')
import matplotlib.pyplot as plt
def ren(m,R,up=1,S=14,W=760,H=560):
    d=np.load(m+'.npz');A=d['A'].copy();T=d['T'];A-= (A.min(0)+A.max(0))/2
    P=A@R.T;tri=P[T];n=np.cross(tri[:,1]-tri[:,0],tri[:,2]-tri[:,0]);l=np.linalg.norm(n,axis=1);ok=l>1e-9;tri=tri[ok];n=n[ok]/l[ok,None]
    Z=np.full((H,W),-1e9);I=np.ones((H,W,3))
    for t,nn in zip(tri,n):
        if nn[2]<=0:continue
        x=t[:,0]*S+W/2;y=H/2-t[:,1]*S
        x0,x1=max(int(x.min()),0),min(int(x.max())+2,W);y0,y1=max(int(y.min()),0),min(int(y.max())+2,H)
        if x0>=x1 or y0>=y1:continue
        X,Y=np.meshgrid(np.arange(x0,x1),np.arange(y0,y1))
        D=(x[1]-x[0])*(y[2]-y[0])-(x[2]-x[0])*(y[1]-y[0])
        if abs(D)<1e-9:continue
        u=((X-x[0])*(y[2]-y[0])-(x[2]-x[0])*(Y-y[0]))/D;v=((x[1]-x[0])*(Y-y[0])-(X-x[0])*(y[1]-y[0]))/D
        z=t[0,2]+u*(t[1,2]-t[0,2])+v*(t[2,2]-t[0,2])
        i=(u>=-1e-6)&(v>=-1e-6)&(u+v<=1+1e-6)&(z>Z[y0:y1,x0:x1])
        s=.35+.65*max(0,nn@np.array([.35,.55,.76]))
        Z[y0:y1,x0:x1][i]=z[i];I[y0:y1,x0:x1][i]=np.array([.25,.55,.85])*s+.05
    return I
def view(az,el,flip=False):
    a,e=np.radians(az),np.radians(el);f=np.array([np.cos(e)*np.cos(a),np.cos(e)*np.sin(a),np.sin(e)]);r=np.cross([0,0,1],f);r/=np.linalg.norm(r)
    return np.array([r,np.cross(f,r),f])
if __name__=='__main__':
    fig,ax=plt.subplots(2,3,figsize=(17,9))
    for i,m in enumerate(('FIT','G16')):
        for j,(v,t) in enumerate(((view(-55,30),'avant'),(view(130,30),'arriere'),(view(-60,-40),'dessous'))):
            ax[i,j].imshow(ren(m,v));ax[i,j].set_title(m+' '+t);ax[i,j].axis('off')
    plt.tight_layout();plt.savefig('vues.png',dpi=75)
