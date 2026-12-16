# fusion des facettes coplanaires puis triangulation (oreilles + trous), sommets communs conserves entre faces voisines
import numpy as np
from collections import defaultdict,Counter
def simplifier(A,T):
    tri=A[T];n=np.cross(tri[:,1]-tri[:,0],tri[:,2]-tri[:,0]);l=np.linalg.norm(n,axis=1);ok=l>1e-10
    E=defaultdict(list)
    for k,t in enumerate(T):
        for i in range(3):E[(t[i],t[(i+1)%3])].append(k)
    N=np.zeros_like(n);N[ok]=n[ok]/l[ok,None];par=list(range(len(T)))
    def f(a):
        while par[a]!=a:par[a]=par[par[a]];a=par[a]
        return a
    # plan de reference : celui du plus grand triangle du groupe
    ordre=np.argsort(-l);grp=-np.ones(len(T),int);nor=[]
    for s in ordre:
        if grp[s]>=0 or not ok[s]:continue
        g=len(nor);nor.append(N[s]);w=N[s]@A[T[s][0]];grp[s]=g;st=[s]
        while st:
            k=st.pop();t=T[k]
            for i in range(3):
                for m in E.get((t[(i+1)%3],t[i]),[]):
                    if grp[m]<0 and np.abs(A[T[m]]@nor[g]-w).max()<2e-4 and (not ok[m] or l[m]<1e-4 or N[m]@nor[g]>.9999):grp[m]=g;st.append(m)
    assert (grp>=0).all(),(grp<0).sum()
    B=defaultdict(dict);F=defaultdict(list)
    for g in range(len(nor)):
        c=Counter()
        for t in T[grp==g]:
            for i in range(3):c[(t[i],t[(i+1)%3])]+=1
        for (a,b),q in c.items():
            for _ in range(q-c.get((b,a),0)):F[g].append((a,b))
    # sommets utiles : ceux ou une arete change de direction ou plus de deux aretes non orientees se rejoignent
    vo=defaultdict(set)
    for g in F:
        for a,b in F[g]:vo[a].add(b);vo[b].add(a)
    def droit(v):
        if len(vo[v])!=2:return False
        a,b=vo[v];p=A[a]-A[v];q=A[b]-A[v];return np.linalg.norm(np.cross(p,q))<3e-5*max(np.linalg.norm(p),np.linalg.norm(q)) and p@q<0
    keep={v:not droit(v) for v in vo};out=[]
    for g in F:
        n0=nor[g];u=np.cross(n0,[1,0,0] if abs(n0[0])<.8 else [0,1,0]);u/=np.linalg.norm(u);v=np.cross(n0,u);P=lambda i:(float(A[i]@u),float(A[i]@v))
        nx=defaultdict(list)
        for a,b in F[g]:nx[a].append(b)
        loops=[]
        while any(nx.values()):
            s=next(a for a in nx if nx[a]);L=[s];c=nx[s].pop()
            while c!=s:
                if len(nx[c])>1:   # point de contact : prendre le virage le plus a gauche
                    p=np.subtract(P(c),P(L[-1]));an=lambda q:np.arctan2(p[0]*(P(q)[1]-P(c)[1])-p[1]*(P(q)[0]-P(c)[0]),p@np.subtract(P(q),P(c)));q=max(nx[c],key=an);nx[c].remove(q)
                else:q=nx[c].pop()
                L.append(c);c=q
            L=[i for i in L if keep[i]]
            if len(L)>2:loops.append(L)
        ar=lambda L:sum(P(L[i-1])[0]*P(L[i])[1]-P(L[i])[0]*P(L[i-1])[1] for i in range(len(L)))/2
        ext=[L for L in loops if ar(L)>0];tr=[L for L in loops if ar(L)<=0]
        def ded(p,L):
            r=False
            for i in range(len(L)):
                a,b=P(L[i-1]),P(L[i])
                if (a[1]>p[1])!=(b[1]>p[1]) and p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0]:r=not r
            return r
        for L in ext:
            H=[h for h in tr if ded(P(h[0]),L) and not any(M is not L and ded(P(h[0]),M) and ded(P(M[0]),L) for M in ext)]
            out+=oreilles(L,H,P)
    V=sorted({i for t in out for i in t});m={i:k for k,i in enumerate(V)}
    return A[V],np.array([[m[i] for i in t] for t in out])
def oreilles(L,H,P):
    L=list(L);cr=lambda a,b,c:(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
    for h in sorted(H,key=lambda h:-max(P(i)[0] for i in h)):   # pont vers chaque trou
        j=max(range(len(h)),key=lambda k:P(h[k])[0]);p=P(h[j]);best=None
        seg=[(P(Q[i-1]),P(Q[i])) for Q in [L]+H for i in range(len(Q))]
        for k in sorted(range(len(L)),key=lambda k:(P(L[k])[0]-p[0])**2+(P(L[k])[1]-p[1])**2):
            q=P(L[k]);a,b=P(L[k-1]),P(L[(k+1)%len(L)])
            inn=(cr(a,q,p)>1e-9 and cr(q,b,p)>1e-9) if cr(a,q,b)>0 else (cr(a,q,p)>1e-9 or cr(q,b,p)>1e-9)
            if inn and not any(cr(p,q,c)*cr(p,q,d)<-1e-12 and cr(c,d,p)*cr(c,d,q)<-1e-12 for c,d in seg):best=k;break
        assert best is not None
        L=L[:best+1]+h[j:]+h[:j+1]+L[best:]
    out=[]
    while len(L)>3:
        bq,bk=-1,None
        for k in range(len(L)):
            a,b,c=P(L[k-1]),P(L[k]),P(L[(k+1)%len(L)]);s=cr(a,b,c)
            if s<=1e-9:continue
            if any(i not in(L[k-1],L[k],L[(k+1)%len(L)]) and P(i) not in(a,b,c) and cr(a,b,P(i))>=-1e-9 and cr(b,c,P(i))>=-1e-9 and cr(c,a,P(i))>=-1e-9 for i in L):continue
            d=lambda x,y:(x[0]-y[0])**2+(x[1]-y[1])**2;q=s/max(d(a,b),d(b,c),d(c,a))
            if q>bq:bq,bk=q,k
            if q>.25:break
        assert bk is not None,len(L)
        out.append((L[bk-1],L[bk],L[(bk+1)%len(L)]));L.pop(bk)
    out.append(tuple(L));return out
