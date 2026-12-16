from train import *
rng=np.random.default_rng(3); N=1500000
def cyl(q,x,y,r,z0,z1): return ((q[:,0]-x)**2+(q[:,1]-y)**2<r*r)&(q[:,2]>z0)&(q[:,2]<z1)
def servo(v,q):
    y=q[:,1]; x=q[:,0]; z=q[:,2]
    if v=='9g':
        ys=6.;t=-5+8.5 # plan FS90R : oreilles a 8,5-11 du haut du boitier (0)
        s=(abs(x)<6.05)&(y<ys+6.1)&(y>ys-16.4)&(z<t-4.3)&(z>t-27.7+0)
        s|=(abs(x)<6.05)&(y<ys+11)&(y>ys-21.3)&(z<-5)&(z>-7.5); s|=(abs(x)<6)&(y<ys+6.1)&(y>ys-8.3)&(z<t-0)&(z>t-5)
        ear=[ys+8.85,ys-19.15];xs=(0,);h=(2.2,2,-2.4);bot=t-27.7
    else:
        ys=0.; s=(abs(x)<9.85)&(y<10.2)&(y>-30.5)&(z<2.5)&(z>-5-2.5-28); s|=(abs(x)<9.85)&(y<17)&(y>-37.5)&(z<-5)&(z>-7.5); s|=cyl(q,0,0,6,0,6)
        ear=[14.4,-35.1];xs=(5,-5);h=(3.1,3,-3.);bot=-35.5
    for e in ear:
        for a in xs: s|=cyl(q,a,e,h[0],h[2],h[2]+h[1])
    return s,ys,bot
def horn(v,q,ys,a,phi):
    z0,z1=(4.,6.5) if v=='9g' else (6.5,9.)
    c,s=math.cos(phi),math.sin(phi); u=q[:,0]*c-(q[:,1]-ys)*s; w=q[:,0]*s+(q[:,1]-ys)*c
    r=(abs(u)<3)&(abs(w)<a+2.5)&(q[:,2]>z0)&(q[:,2]<z1)          # palonnier double : bras vers l'avant et vers l'arriere
    px,py=a*math.sin(phi),ys+a*math.cos(phi); return r|cyl(q,px,py,2,z1,z1+2)|cyl(q,px,py,1,.9,z0),(px,py)
def scene(v,th,a,q):
    t=math.radians(th); ys=6. if v=='9g' else 0.; edge=-24. if v=='9g' else -41.
    O={}; O['platine']=dedans(pl(v),q); S,ys,bot=servo(v,q); O['servo']=S
    bx,by=R*math.sin(t),R*math.cos(t); O['barre']=dedans(barre(),q-np.array([bx,by,.6]))
    phi=math.asin(max(-1,min(1,bx/a))); O['bras'],pin=horn(v,q,ys,a,phi); sl=pin[1]-by
    f=np.zeros(len(q),bool);w=f.copy();vi=f.copy()
    for s in(1,-1):
        d=q-np.array([s*A0,0,0]); c,k=math.cos(t),math.sin(t); l=np.c_[d[:,0]*c-d[:,1]*k,d[:,0]*k+d[:,1]*c,d[:,2]]
        f|=dedans(fusee(s),l)
        X=s*l[:,0]; rr=np.hypot(l[:,1],l[:,2]-ZA)
        w|=(rr<34)&(X>17)&(X<28)
        vi|=(rr<3.9)&(X>13)&(X<16.2); vi|=(rr<3.6)&(X>28.8)&(X<32.8)
        vi|=cyl(q,s*A0,0,2.75,0,3)|cyl(q,s*A0,0,3.2,-21.5,-17.5); p=q-np.array([s*A0+bx,by,0]); vi|=(np.hypot(p[:,0],p[:,1])<2.75)&(p[:,2]>3.6)&(p[:,2]<6.6)
    O['fusees']=f;O['roues']=w;O['vis']=vi
    O['chassis']=(q[:,1]<edge)&(q[:,1]>edge-60)&(abs(q[:,0])<50)&(q[:,2]>0)&(q[:,2]<3)
    for x in(16,-16):
        pass
    return O,sl,math.degrees(phi),bot
if __name__=='__main__':
    lo=np.array([-110,-60,-46.]);hi=np.array([110,55,24.])
    for v,al in(('std',(18.,20.,22.)),):
        for a in al:
            for th in(-30,0,30,35):
                n=N if a==al[1] else 800000
                q=rng.uniform(lo,hi,(n,3)); O,sl,phi,bot=scene(v,th,a,q); k=list(O); C=[(x,y,int((O[x]&O[y]).sum())) for i,x in enumerate(k) for y in k[i+1:]]
                V=np.prod(hi-lo)/n; print(v,'a',a,'roues',th,'servo %.0f'%phi,'jeu trou %.1f'%sl,'(ok)' if abs(sl)<=2.65 else '(HORS TROU)',[(x,y,round(c*V,1)) for x,y,c in C if c],flush=True)
        print('garde au sol servo',round(bot+45,1))
