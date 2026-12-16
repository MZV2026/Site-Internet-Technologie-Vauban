# support de servomoteur 9 g couche : portique, modelise couche sur sa face avant (x largeur, y hauteur, z profondeur)
from csg import *
from build import inside
OUT='../../stl/support-servo-9g.stl'
O,Hi,D=11.9,12.8,8.      # demi-ouverture, hauteur libre, profondeur
PE,HT,F=17.,15.,3.       # demi-largeur hors tout des montants, hauteur totale, epaisseur des pattes
XF,XE=20.,23.75          # vis du chassis, bout des pattes
P=[]
a=[(PE-2+2*math.cos(t),HT-2+2*math.sin(t)) for t in np.linspace(0,math.pi/2,13)]
for s in(1,-1):
    P.append(('+','z',[(s*x,y) for x,y in [(O,0),(PE,0)]+a+[(O,HT)]],0,D))
P.append(('+','z',box(-O-1,O+1,Hi,HT),0,D))
for s in(1,-1): P.append(('+','z',[(s*x,y) for x,y in box(PE-1,XE,0,F)],0,D))
for s in(1,-1):
    P.append(('-','z',circ(s*14,6.15,1.2,32),-1,D+1))
    P.append(('-','y',circ(s*XF,D/2,1.6,40),-1,F+1))
    for z,k in((0,1),(D,-1)): P.append(('-','y',[(s*(XE+1),z-k),(s*(XE+1),z+k*1.5),(s*XE,z+k*1.5),(s*(XE-1.5),z),(s*(XE-1.5),z-k)],-1,F+1))
S=None
for t in P:
    q=prism(t[2],t[3],t[4],t[1]);S=q if S is None else (union if t[0]=='+' else sub)(S,q)
A,T=tomesh(S);bad,vol,lo,hi=check(A,T);stl(A,T,OUT);np.savez('SERVO',A=A,T=T)
rng=np.random.default_rng(3);q=rng.uniform(lo-1,hi+1,(800000,3));I=inside(P,q);V=np.prod(hi-lo+2)
print('tri',len(T),'ouvertes',bad,'vol',round(vol),'controle',round(I.mean()*V),lo.round(2),hi.round(2),'g PETG',round(vol*1.27e-3,1))
x,y,z=q.T
for w,e in((22.5,12.1),(23.2,12.5)): print('servo',w,e,'collision',(I&(abs(x)<w/2)&(y<e)).sum(),'jeu cote',round(O-w/2,2),'dessus',round(Hi-e,2))
for s in(1,-1):
    h=(abs(x-s*XF)**2+(z-4)**2<2.75**2)&(y>F); n=(abs(x-s*14)**2+(y-6.15)**2<2.35**2)&(z>D)
    print('tete M3',(I&h).sum(),'ecrou M2 sur chassis',(n&(y<0)).sum())
