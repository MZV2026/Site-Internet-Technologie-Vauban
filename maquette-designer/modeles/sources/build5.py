# support de servomoteur standard FS5106R couche : portique, modelise couche sur sa face avant (x largeur, y hauteur, z profondeur)
# cotes Feetech (FS5106R, specification A/0 du 29/07/2021) : corps 40,15 x 20,15 ; pattes 54 hors tout, 4 trous O 4,5,
# entraxe 49,5 x 10 ; dessous des pattes a 25,9 de la base ; axe a 10,05 du bout du corps, au milieu de la largeur
from csg import *
from build import inside
OUT='../../stl/support-servo-standard.stl'
O,Hi,D=20.45,20.6,10.    # demi-ouverture (corps 40,15 + jeu), hauteur libre (corps 20,15 + jeu), profondeur
PE,HT,F=28.5,23.6,3.     # demi-largeur hors tout des montants, hauteur totale, epaisseur des pattes
XF,XE=32.,36.            # vis du chassis, bout des pattes
XS,YS=24.75,(5.075,15.075)  # trous du servomoteur : 49,5 x 10, centres sur l'axe du servomoteur couche (20,15 / 2 du chassis)
P=[]
a=[(PE-3+3*math.cos(t),HT-3+3*math.sin(t)) for t in np.linspace(0,math.pi/2,13)]
for s in(1,-1):
    P.append(('+','z',[(s*x,y) for x,y in [(O,0),(PE,0)]+a+[(O,HT)]],0,D))
P.append(('+','z',box(-O-1,O+1,Hi,HT),0,D))
for s in(1,-1): P.append(('+','z',[(s*x,y) for x,y in box(PE-1,XE,0,F)],0,D))
for s in(1,-1):
    for y in YS: P.append(('-','z',circ(s*XS,y,1.65,32),-1,D+1))            # M3 vers le servomoteur
    P.append(('-','y',circ(s*XF,D/2,1.6,40),-1,F+1))                         # M3 vers le chassis
    for z,k in((0,1),(D,-1)): P.append(('-','y',[(s*(XE+1),z-k),(s*(XE+1),z+k*1.5),(s*XE,z+k*1.5),(s*(XE-1.5),z),(s*(XE-1.5),z-k)],-1,F+1))
S=None
for t in P:
    q=prism(t[2],t[3],t[4],t[1]);S=q if S is None else (union if t[0]=='+' else sub)(S,q)
A,T=tomesh(S);bad,vol,lo,hi=check(A,T);stl(A,T,OUT);np.savez('SERVOSTD',A=A,T=T)
rng=np.random.default_rng(5);q=rng.uniform(lo-1,hi+1,(800000,3));I=inside(P,q);V=np.prod(hi-lo+2)
print('tri',len(T),'ouvertes',bad,'vol',round(vol),'controle',round(I.mean()*V),lo.round(2),hi.round(2),'g PETG',round(vol*1.27e-3,1))
x,y,z=q.T
print('servo 40.15 x 20.15 : collision',(I&(abs(x)<40.15/2)&(y<20.15)).sum(),'jeu cote',round(O-40.15/2,2),'dessus',round(Hi-20.15,2))
for s in(1,-1):
    for yy in YS:
        e=(abs(x-s*XS)**2+(y-yy)**2<(5.5/2/math.cos(math.pi/6))**2)&(z>D-0.01)&(z<D+3)
        print('ecrou M3 au dos',s,yy,'matiere autour du trou :',round(min(XS-1.65-O,PE-XS-1.65,yy-1.65,HT-yy-1.65),2))
    h=(abs(x-s*XF)**2+(z-D/2)**2<2.85**2)&(y>F)
    print('tete M3 chassis',(I&h).sum())
