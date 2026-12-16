import numpy as np, matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
from csg import prism,box,circ,tomesh
from render import view
def fix(A,T):
    t=A[T]; return T if np.einsum('ij,ij->i',t[:,0],np.cross(t[:,1],t[:,2])).sum()>0 else T[:,::-1]
def M(A,T,c): A=np.asarray(A,float); return (A,fix(A,np.asarray(T)),np.array(c)/255)
def pz(poly,z0,z1,c,d=(0,0,0)): A,T=tomesh(prism(poly,z0,z1,'z')); return M(A+np.array(d),T,c)
def py(poly,y0,y1,c,d=(0,0,0)): A,T=tomesh(prism(poly,y0,y1,'y')); return M(A+np.array(d),T,c)
e=np.load('LIGE.npz');b=np.load('LIGB.npz')
BL=(47,127,193);BC=(255,152,40);GR=(176,184,190)
def eq(d=(0,0,0)): A=e['A']; return M(np.c_[A[:,0],5-A[:,2],A[:,1]]+np.array(d),e['T'],BL)      # z=0 : dessous du chassis
def po(s,d=(0,0,0)): A=b['A']; return M(np.c_[A[:,0],A[:,2]+5,A[:,1]-(s+6.2)]+np.array(d),b['T'],BC)
def carte(s,d=(0,0,0)):
    z=-(s+6.2);D=np.array(d)+np.array([0,7.5,z]);P=[(-34.5,0),(34.5,0),(34.5,22.9),(29.4,28),(-29.4,28),(-34.5,22.9)];o=[pz(P,-1.6,0,(34,37,41),D)]
    for x in(-23.7,0,23.7):
        o+=[pz(circ(x,12.2,1.5,24),0,6.5,(225,50,45),D),pz(box(x-2.9,x+2.9,13.3,23.5),-6.3,-1.6,(58,63,69),D),pz(circ(x,16.2,1.7,24),-8.9,-6.3,(95,135,220),D),pz(circ(x,20.6,1.7,24),-8.9,-6.3,(20,20,22),D)]
    o+=[pz(box(11.6,18.4,.4,7.2),0,4.8,(42,127,201),D),pz(box(-21.4,-13.6,2.5,7.6),0,1.1,(70,75,80),D),pz(box(-5.6,7.6,.4,3),0,2.5,(15,15,17),D)]
    for k in range(5): o.append(py(circ(1+(k-2)*2.54,1.6,.35,8),-4,.6,(217,165,32),D))
    return o
def vis(s,d1=(0,0,0),d2=(0,0,0),d3=(0,0,0)):
    o=[]
    for g in(1,-1):
        o+=[py(circ(g*24,-s,2.75,24),8.5,11.3,GR,d1),py(circ(g*24,-s,1.45,16),.3,8.6,GR,d1),py(circ(g*24,-s,3.1,6),0.1,2.4,(130,138,145),(0,-d1[1]*.45,0) if d1[1] else (0,0,0))]
        z=-(s+6.2);o+=[pz(circ(g*30.35,11.7,2.75,24),z+3,z+6,GR,d2),pz(circ(g*30.35,11.7,1.45,16),z-5,z+3.1,GR,d2),pz(circ(g*30.35,11.7,3.1,6),z-4.1,z-1.7,(130,138,145),(0,d2[1],-d2[2]*.4) if d2[2] else (0,0,0))]
        o+=[pz(circ(g*25,-8,2.75,24),3,6,GR,d3),pz(circ(g*25,-8,1.45,16),-6,3.1,GR,d3),pz(circ(g*25,-8,3.1,6),-5.5,-3.1,(130,138,145),(0,0,-d3[2]*.6) if d3[2] else (0,0,0))]
    return o
def chassis(d=(0,0,0),prof=34): return pz(box(-42,42,-prof,0),0,3,(226,202,160),d)
def ren(ms,R,W,H,S,c0):
    W2,H2,S2=W*2,H*2,S*2; Z=np.full((H2,W2),-1e9); I=np.ones((H2,W2,3)); N=np.zeros((H2,W2,3)); K=np.zeros((H2,W2),int)
    L=np.array([-.35,.55,.76]); L/=np.linalg.norm(L)
    for k,(A,T,col) in enumerate(ms,1):
        P=(A-c0)@R.T;tri=P[T];n=np.cross(tri[:,1]-tri[:,0],tri[:,2]-tri[:,0]);l=np.linalg.norm(n,axis=1);ok=l>1e-9;tri=tri[ok];n=n[ok]/l[ok,None]
        for t,nn in zip(tri,n):
            if nn[2]<=0:continue
            x=t[:,0]*S2+W2/2;y=H2/2-t[:,1]*S2;x0,x1=max(int(x.min()),0),min(int(x.max())+2,W2);y0,y1=max(int(y.min()),0),min(int(y.max())+2,H2)
            if x0>=x1 or y0>=y1:continue
            X,Y=np.meshgrid(np.arange(x0,x1),np.arange(y0,y1));D=(x[1]-x[0])*(y[2]-y[0])-(x[2]-x[0])*(y[1]-y[0])
            if abs(D)<1e-9:continue
            u=((X-x[0])*(y[2]-y[0])-(x[2]-x[0])*(Y-y[0]))/D;v=((x[1]-x[0])*(Y-y[0])-(X-x[0])*(y[1]-y[0]))/D;z=t[0,2]+u*(t[1,2]-t[0,2])+v*(t[2,2]-t[0,2])
            i=(u>=-1e-6)&(v>=-1e-6)&(u+v<=1+1e-6)&(z>Z[y0:y1,x0:x1]);Z[y0:y1,x0:x1][i]=z[i];I[y0:y1,x0:x1][i]=np.clip(col*(.5+.6*max(0,nn@L))+.02,0,1);N[y0:y1,x0:x1][i]=nn;K[y0:y1,x0:x1][i]=k
    ed=np.zeros((H2,W2),bool)                                                   # aretes : changement de piece, d'orientation ou de profondeur
    for a in(0,1):
        s=lambda q:np.roll(q,1,a); ed|=(K!=s(K))&(np.indices(K.shape)[a]>0)|((np.einsum('ijk,ijk->ij',N,s(N))<.85)&(K>0))|((abs(Z-s(Z))>1.2)&(K>0)&(s(K)>0))
    I[ed]*=.25
    return I.reshape(H,2,W,2,3).mean((1,3))
def proj(p,R,W,H,S,c0): q=R@(np.array(p,float)-c0); return (W/2+q[0]*S,H/2-q[1]*S)
def page(fn,ms,v,W,H,S,c0,titre,sous,notes):
    R=v;c0=np.array(c0,float);I=ren(ms,R,W,H,S,c0);f=plt.figure(figsize=(W/100,H/100+1.1),dpi=100);ax=f.add_axes([0,0,1,H/(H+110)]);ax.imshow(I);ax.axis('off')
    f.text(.04,1-38/(H+110),titre,fontsize=25,weight='bold',color='#3c3432',va='center');f.text(.04,1-82/(H+110),sous,fontsize=16,color='#6a605a',va='center')
    for t,p,xy,col in notes:
        q=proj(p,R,W,H,S,c0);ax.annotate(t,q,xy,fontsize=17,color='#1d1a19',weight='bold',ha='center',va='center',arrowprops=dict(arrowstyle='-',color='#3c3432',lw=1.6,shrinkB=0),bbox=dict(boxstyle='round,pad=.35',fc='white',ec=col,lw=2))
    f.savefig(fn);plt.close(f)
if __name__=='__main__':
    s=10.7;b1='#2f7fc1';o1='#e07b00';g='#8a7b72'
    page('support-capteurs-1-monte.png',[chassis((0,0,0),26),eq(),po(s)]+carte(s)+vis(s),view(52,24),1200,900,11.2,(0,6,-8),'Support monté sous le châssis','Les capteurs sont devant le robot, à 3 mm du sol',
      [('châssis',(10,-18,3),(330,70),g),('équerre (pièce 1)',(28.8,3,-9),(150,640),b1),('porte-capteurs (pièce 2)',(-27,8.5,-5),(960,250),o1),('carte 3 capteurs',(-12,35,-18),(960,790),'#222'),('vis de réglage',(24,11.3,-s),(240,790),g)])
    page('support-capteurs-2-eclate.png',[chassis((0,0,26),26),eq(),po(s,(0,28,-8))]+carte(s,(0,28,-34))+vis(s,(0,42,-8),(0,28,6),(0,0,42)),view(52,24),1200,1300,8.6,(0,14,-12),'Vue éclatée','Deux pièces imprimées, 6 vis M3 et 6 écrous',
      [('châssis : 2 trous Ø 3,2\nentraxe 50 mm',(34,-22,29),(190,130),g),('2 vis M3 × 10',(-25,-8,50),(960,60),g),('équerre',(28,3,-12),(130,640),b1),('2 vis M3 × 8\n(réglage)',(24,53.3,-s-8),(250,960),g),('porte-capteurs',(-10,36.5,-16),(980,560),o1),('2 vis M3 × 10\n(carte)',(-30.35,39.7,-6),(1080,700),g),('carte',(-25,63,-52),(1050,1130),'#222')])
    page('support-capteurs-3-arriere.png',[eq(),po(s)]+carte(s)+vis(s),view(-58,-14),1200,820,11.5,(0,6,-11),'Vue de derrière et de dessous','Sans le châssis : les écrous de réglage glissent dans deux rainures',
      [('rainure et écrou\nde réglage',(24,0,-s),(1060,170),b1),('broches : passage des fils',(1,3.6,-15.4),(480,130),g),('3 capteurs',(-23.7,24,-25),(200,730),'#222')])
