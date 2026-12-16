# train avant directeur : platine en T, 2 porte-fusees, barre d'accouplement, 2 roues libres
# repere de montage : x largeur, y vers l'avant, z=0 dessus de la platine ; pivots en (+-55, 0)
from csg import *
A0=55.; R=20.; EP=5.; ZA=-11.; ZB=-17.; ZH=-5.3; ZT=.4; BZ=(.6,3.6); RR=33.; LR=11.
def pl(v):
    """v : 9g ou std"""
    if v=='9g': ys,av,ar,lx,e1,e2,ex,dv,dt,bord,vis,fin,fa=6.,6.4,16.8,6.35,8.85,-19.15,(0.,),2.3,4.8,-24.,(-30.,-42.),-48.,19.8
    else: ys,av,ar,lx,e1,e2,ex,dv,dt,bord,vis,fin,fa=0.,10.6,31.3,10.35,14.4,-35.1,(5.,-5.),3.3,6.3,-41.,(-47.,-59.),-65.,20.5
    P=[('+','z',box(-22,22,fin,8),-EP,0),('+','z',box(-A0,A0,-12,2),-EP,0),('+','z',[(-47,-10),(47,-10),(20,-27 if v=='9g' else -32),(-20,-27 if v=='9g' else -32)],-EP,0),('+','z',[(-21,5),(21,5),(15,fa),(-15,fa)],-EP,0)]
    for s in(1,-1):P.append(('+','z',circ(s*A0,0,8.5,60,.013),-EP,0))
    P.append(('-','z',box(-lx,lx,ys-ar,ys+av),-9,9))
    for y in(e1,e2):
        for x in ex:
            P.append(('-','z',circ(x,ys+y if v=='9g' else y,dv/2,32),-9,9)); P.append(('-','z',circ(x,ys+y if v=='9g' else y,dt/2,40),-2.4 if v=='9g' else -3.,9))
    for s in(1,-1):
        P.append(('-','z',circ(s*A0,0,1.7,40),-9,9))
        for y in vis:P.append(('-','z',circ(s*16,y,1.6,40),-9,9))
    return P
def fusee(s=1): # s=1 cote droit ; pivot en (0,0)
    m=lambda p:[(s*x,y) for x,y in p]
    return [('+','z',circ(0,0,8,64),ZB,ZH),('+','z',m(box(0,13,-7,7)),ZB,ZH),('+','z',box(-5,5,0,20),ZB,ZH),('+','z',box(-5,5,9.5,20),ZB,ZT),('+','z',circ(0,20,5,48),ZB,ZT),
      ('-','z',circ(0,0,1.7,40),-30,9),('-','z',circ(0,20,1.35,32),-13,9),
      ('-','z',m(box(3.6,7.2,-3.7,3.7)),-30,ZA+4.2),('-','x',circ(0,ZA,2.15,40),*sorted((s*6.8,s*14)))]
def barre():
    P=[('+','z',box(-A0,A0,-5,5),0,3)]
    for s in(1,-1):P.append(('+','z',circ(s*A0,0,5,48),0,3))
    for s in(1,-1):P.append(('-','z',circ(s*A0,0,1.7,40),-1,4))
    P.append(('-','z',box(-1.2,1.2,-2.6,2.6),-1,4))
    for s in(1,-1):P.append(('-','z',circ(0,s*2.6,1.2,32),-1,4))
    return P
def roue(): # z=0 face exterieure
    P=[('+','z',circ(0,0,RR,120),0,LR),('-','z',circ(0,0,RR-4,96),3,LR+1),('+','z',circ(0,0,6.5,64),0,LR),('-','z',circ(0,0,2.15,40),-1,LR+1)]
    P+=[('-','z',circ(18*math.cos(a),18*math.sin(a),6.5,40),-1,4) for a in np.arange(5)*2*math.pi/5]
    return P
def pris(t):
    if t[1]!='x': return prism(t[2],t[3],t[4],t[1])
    # axe x : (y,z) extrude en x, par permutation circulaire
    return [Poly([np.array([q[2],q[0],q[1]]) for q in p.v]) for p in prism(t[2],t[3],t[4],'z')]
def solve(P):
    S=None
    for t in P:
        q=pris(t);S=q if S is None else (union if t[0]=='+' else sub)(S,q)
    return S
def dedans(P,q):
    r=np.zeros(len(q),bool)
    for t in P:
        i,j,k={'z':(0,1,2),'y':(0,2,1),'x':(1,2,0)}[t[1]]; u,v,w=q[:,i],q[:,j],q[:,k]; a=(w>t[3])&(w<t[4]); poly=np.array(t[2],float)
        b=np.roll(poly,-1,0)-poly; ar=(poly[:,0]*np.roll(poly[:,1],-1)-np.roll(poly[:,0],-1)*poly[:,1]).sum(); sg=1 if ar>0 else -1
        for p,d in zip(poly,b): a&=sg*(d[0]*(v-p[1])-d[1]*(u-p[0]))>0
        r=(r|a) if t[0]=='+' else (r&~a)
    return r
PIECES={'P9':lambda:pl('9g'),'PS':lambda:pl('std'),'FD':lambda:fusee(1),'FG':lambda:fusee(-1),'BA':barre,'RO':roue}
if __name__=='__main__':
    rng=np.random.default_rng(1);out={}
    for n,f in PIECES.items():
        P=f();A,T=tomesh(solve(P));bad,vol,lo,hi=check(A,T);q=rng.uniform(lo-1,hi+1,(1500000,3));V=np.prod(hi-lo+2)
        print(n,'tri',len(T),'ouvertes',bad,'vol',round(vol),'controle',round(dedans(P,q).mean()*V),lo.round(2),hi.round(2),'g',round(vol*1.27e-3,1),flush=True);np.savez('T_'+n,A=A,T=T)
