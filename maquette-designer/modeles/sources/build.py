from csg import *
J=.15; W=2.; XO=7.75+J+W; K=math.sqrt(2)*(7.75+J); KO=K+W*math.sqrt(2)
EX=13.5;ER=4.75;ET=4.5
def prof(x,k,h,top,z0):      # half width x, chamfer x+z=k (from axis), roof top, floor z0 absolute
    if x+top<=k: return box(-x,x,z0,h+top)
    c=k-top
    return [(-x,z0),(x,z0),(x,h+k-x),(c,h+top),(-c,h+top),(-x,h+k-x)]
def make(m):
    fit=m=='FIT'
    h=6. if fit else 7.75; top=h
    L=42.2 if fit else 26.; ys=(8.,34.) if fit else (5.5,20.5)
    P=[('+','y',prof(XO,KO,h,top+W,0),0,L)]
    for s in(-1,1):
        for y in ys:
            P.append(('+','z',[(s*9.,y-ER)]+[(s*(EX+ER*math.cos(t)),y+ER*math.sin(t)) for t in np.linspace(-math.pi/2,math.pi/2,25)]+[(s*9.,y+ER)],0,ET))
    if fit:
        P.append(('-','y',prof(6.5+J,99,h,top,-1),W,W+12))
        P.append(('-','y',prof(7.75+J,K,h,top,-1),W+10.6,W+38.2))
        P.append(('-','y',prof(7.75+J,K,h,top-2,-1),W+38,L+1))
        P.append(('-','z',box(-3.5,3.5,20,34),h+top-1,h+top+W+1))
        holes=[(0,h+4.5)]
    else:
        P.append(('-','y',prof(7.75+J,K,h,top,-1),W,W+11.4))
        P.append(('-','y',prof(6+J,K,h,top,-1),W+11,L+1))
        holes=[(0,h+4.5),(4.5,h),(-4.5,h)]
    P.append(('-','y',box(-2.3,2.3,-1,h),-1,W+1)); P.append(('-','y',circ(0,h,2.3),-1,W+1))
    for x,z in holes:P.append(('-','y',circ(x,z,1.15,32),-1,W+1))
    for s in(-1,1):
        for y in ys:
            P.append(('-','z',circ(s*EX,y,1.65),-1,ET+1)); P.append(('-','z',circ(s*EX,y,2.9/math.cos(math.pi/6),6,math.pi/6),2.,ET+1))
    return P,h,L,ys
def inside(P,q):
    r=np.zeros(len(q),bool)
    for op,ax,pl,a,b in P:
        pl=np.array(pl);ar=np.sum(pl[:,0]*np.roll(pl[:,1],-1)-np.roll(pl[:,0],-1)*pl[:,1])
        if ar<0:pl=pl[::-1]
        u=q[:,0];v=q[:,2] if ax=='y' else q[:,1];t=q[:,1] if ax=='y' else q[:,2]
        i=(t>a)&(t<b)
        for k in range(len(pl)):
            p0,p1=pl[k],pl[(k+1)%len(pl)];i&=((p1[0]-p0[0])*(v-p0[1])-(p1[1]-p0[1])*(u-p0[0]))>0
        r=(r|i) if op=='+' else (r&~i)
    return r
def motor(m,q,h):   # nominal motor, pushed against front plate (y=W)
    x=q[:,0];z=q[:,2]-h;y=q[:,1]-W;c=x*x+z*z
    s=(y>-10)&(y<=0)&(c<1.5**2);s|=(y>-.8)&(y<=0)&(c<4)
    if m=='FIT':
        s|=(y>0)&(y<11)&(abs(x)<6.5)&(abs(z)<6); s|=(y>=11)&(y<37.7)&(c<7.75**2)&(abs(z)<6); s|=(y>=37.7)&(y<39.6)&(c<2.35**2)
        s|=(y>=37.7)&(y<41.4)&(abs(abs(x)-6.05)<.15)&(abs(z)<1.2)
    else:
        s|=(y>0)&(y<11)&(c<7.75**2); s|=(y>=11)&(y<29.6)&(c<7.75**2)&(abs(x)<6)
    return s
if __name__=='__main__':
    rng=np.random.default_rng(1)
    for m,fn in(('FIT','Support_FIT0564_et_Cytron_570rpm.stl'),('G16','Support_Cytron_G16_680rpm.stl')):
        P,h,L,ys=make(m);S=None
        pr=lambda t:prism(t[2],t[3],t[4],t[1])
        body=pr(P[0]);ears=[pr(t) for t in P[1:5]];hl=[t for t in P if t[0]=='-' and t[1]=='z' and t[4]==ET+1]
        for t in P[5:]:
            if t not in hl: body=sub(body,pr(t))
        for i in range(4): ears[i]=sub(sub(ears[i],pr(hl[2*i])),pr(hl[2*i+1]))
        S=body
        for e in ears:S=union(S,e)
        print('polys',len(S),flush=True)
        A,T=tomesh(S);bad,vol,lo,hi=check(A,T);stl(A,T,fn)
        q=rng.uniform([-19,-9,0],[19,46,19],(1000000,3));ins=inside(P,q);mv=ins.mean()*38*55*19
        col=(ins&motor(m,q,h)).sum()
        lift=[(inside(P,q)&motor(m,q+np.array([0,-.25,dz]),h)).sum() for dz in(2,5,10)] # motor lowered dz, .25 back
        print(m,'tri',len(T),'bad edges',bad,'vol',round(vol,1),'MC',round(mv,1),'bbox',lo,hi,'collision',col,'insertion',lift,'PETG g',round(vol*1.27e-3,1))
        np.savez(m,A=A,T=T)
