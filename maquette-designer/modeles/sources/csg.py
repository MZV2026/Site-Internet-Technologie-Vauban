import numpy as np, math, sys
sys.setrecursionlimit(20000)
EPS=1e-6
class Poly:
    __slots__=('v','n','w')
    def __init__(s,v,n=None,w=None):
        s.v=v
        if n is None:
            n=np.zeros(3)
            for i in range(len(v)): n=n+np.cross(v[i],v[(i+1)%len(v)])
            n=n/np.linalg.norm(n); w=float(np.mean([n@p for p in v]))
        s.n=n; s.w=w
    def flip(s): return Poly(s.v[::-1],-s.n,-s.w)
def split(n,w,p,cf,cb,f,b):
    d=[float(n@q)-w for q in p.v]
    t=[0 if abs(x)<EPS else (1 if x>0 else 2) for x in d]
    k=0
    for x in t:k|=x
    if k==0:(cf if n@p.n>0 else cb).append(p)
    elif k==1:f.append(p)
    elif k==2:b.append(p)
    else:
        F=[];B=[];m=len(p.v)
        for i in range(m):
            j=(i+1)%m
            if t[i]!=2:F.append(p.v[i])
            if t[i]!=1:B.append(p.v[i])
            if (t[i]|t[j])==3:
                q=p.v[i]+(p.v[j]-p.v[i])*(d[i]/(d[i]-d[j])); F.append(q);B.append(q)
        if len(F)>2:f.append(Poly(F,p.n,p.w))
        if len(B)>2:b.append(Poly(B,p.n,p.w))
class Node:
    def __init__(s,ps=None):
        s.n=None;s.f=s.b=None;s.p=[]
        if ps:s.build(ps)
    def build(s,ps):
        if not ps:return
        if s.n is None:s.n=ps[0].n;s.w=ps[0].w
        f=[];b=[]
        for p in ps:split(s.n,s.w,p,s.p,s.p,f,b)
        if f:
            s.f=s.f or Node();s.f.build(f)
        if b:
            s.b=s.b or Node();s.b.build(b)
    def inv(s):
        s.p=[p.flip() for p in s.p];s.n=-s.n;s.w=-s.w
        if s.f:s.f.inv()
        if s.b:s.b.inv()
        s.f,s.b=s.b,s.f
    def clipP(s,ps):
        f=[];b=[]
        for p in ps:split(s.n,s.w,p,f,b,f,b)
        if s.f:f=s.f.clipP(f)
        b=s.b.clipP(b) if s.b else []
        return f+b
    def clip(s,o):
        s.p=o.clipP(s.p)
        if s.f:s.f.clip(o)
        if s.b:s.b.clip(o)
    def all(s):return s.p+(s.f.all() if s.f else [])+(s.b.all() if s.b else [])
def union(A,B):
    a=Node(A);b=Node(B);a.clip(b);b.clip(a);b.inv();b.clip(a);b.inv();a.build(b.all());return a.all()
def sub(A,B):
    a=Node(A);b=Node(B);a.inv();a.clip(b);b.clip(a);b.inv();b.clip(a);b.inv();a.build(b.all());a.inv();return a.all()
def prism(poly,a,b,axis):
    """convex 2D polygon extruded; axis y: poly=(x,z); axis z: poly=(x,y)"""
    P=[(float(x),float(y)) for x,y in poly]
    ar=sum(P[i][0]*P[(i+1)%len(P)][1]-P[(i+1)%len(P)][0]*P[i][1] for i in range(len(P)))
    if ar<0:P=P[::-1]
    f=(lambda p,h:np.array([p[0],h,p[1]])) if axis=='y' else (lambda p,h:np.array([p[0],p[1],h]))
    lo=[f(p,a) for p in P];hi=[f(p,b) for p in P];n=len(P)
    out=[Poly(lo[::-1]),Poly(hi)]+[Poly([lo[i],lo[(i+1)%n],hi[(i+1)%n],hi[i]]) for i in range(n)]
    return [p.flip() for p in out] if axis=='y' else out
def circ(cx,cy,r,n=48,ph=0):return [(cx+r*math.cos(ph+2*math.pi*i/n),cy+r*math.sin(ph+2*math.pi*i/n)) for i in range(n)]
def box(x0,x1,y0,y1):return [(x0,y0),(x1,y0),(x1,y1),(x0,y1)]
def tomesh(ps):
    V=[];key={}
    from collections import defaultdict
    def vid(q):
        k=tuple(np.round(q/2e-5).astype(int))
        for dx in (0,-1,1):
            for dy in (0,-1,1):
                for dz in (0,-1,1):
                    j=key.get((k[0]+dx,k[1]+dy,k[2]+dz))
                    if j is not None:return j
        key[k]=len(V);V.append(np.array(q));return key[k]
    L=[]
    for p in ps:
        c=[]
        for q in p.v:
            i=vid(q)
            if not c or c[-1]!=i:c.append(i)
        if len(c)>1 and c[0]==c[-1]:c.pop()
        if len(set(c))>2:L.append((c,p.n))
    A=np.array(V);T=[];X=[]
    for c,n in L:                     # insert T-junction vertices
        r=[]
        for i in range(len(c)):
            a,b=c[i],c[(i+1)%len(c)];r.append(a)
            d=A[b]-A[a];l=np.linalg.norm(d);t=(A-A[a])@d/l/l
            dist=np.linalg.norm(A-A[a]-np.outer(t,d),axis=1)
            on=[j for j in np.where((dist<5e-5)&(t>1e-9)&(t<1-1e-9))[0] if j not in(a,b)]
            r+=sorted(on,key=lambda j:t[j])
        if len(r)==3:T.append(tuple(r));continue
        ci=len(A)+len(X);X.append(A[c].mean(0))
        T+=[(r[i],r[(i+1)%len(r)],ci) for i in range(len(r))]
    if X:A=np.vstack([A,X])
    return A,np.array(T)
def check(A,T):
    from collections import Counter
    e=Counter((t[i],t[(i+1)%3]) for t in T for i in range(3))
    bad=sum(1 for (a,b),c in e.items() if c!=1 or e.get((b,a),0)!=1)
    tri=A[T];vol=np.einsum('ij,ij->i',tri[:,0],np.cross(tri[:,1],tri[:,2])).sum()/6
    return bad,vol,A.min(0),A.max(0)
def stl(A,T,fn):
    tri=A[T].astype('<f4');n=np.cross(tri[:,1]-tri[:,0],tri[:,2]-tri[:,0]);n/=np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-12)
    d=np.zeros(len(T),dtype=[('n','<f4',3),('v','<f4',(3,3)),('a','<u2')]);d['n']=n;d['v']=tri
    open(fn,'wb').write(b'support moteur'.ljust(80)+np.uint32(len(T)).tobytes()+d.tobytes())
