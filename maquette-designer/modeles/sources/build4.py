# support reglable pour barrette 3 capteurs TCRT5000 (69 x 28 mm) : equerre (chassis) + porte-capteurs
# repere de montage : x largeur, y vers l'avant (0 = bord du chassis), w = distance sous le haut de l'equerre
from csg import *
from build import inside
OUT='../../stl/'
XL,LL=24.,10.              # axe et largeur des jambes
SMIN,SMAX=6.2,17.4         # course de la vis
def ecrou(P,x,y0,y1,ax): pass
# equerre, imprimee face avant sur le plateau : X=x, Y=-w, Z=5-y
E=[('+','z',box(-30,30,-3,0),0,19)]
for s in(1,-1):
    E.append(('+','z',box(s*XL-LL/2,s*XL+LL/2,-21,-1),0,5))
for s in(1,-1):
    E.append(('-','z',box(s*XL-1.7,s*XL+1.7,-SMAX,-SMIN),-1,3)); 
    for c in(-SMAX,-SMIN):E.append(('-','z',circ(s*XL,c,1.7,32),-1,3))
    E.append(('-','z',box(s*XL-2.9,s*XL+2.9,-22,-3),2.4,6))         # glissiere de l'ecrou, ouverte en bas
    E.append(('-','y',circ(s*25,13,1.65,40),-4,1))                  # vis du chassis, a 8 mm du bord
# porte-capteurs, imprime dos sur le plateau : X=x, Y=z (0 = dessus du circuit), Z=y-5
B=[('+','z',box(-29,29,9,13),0,3.5)]
for s in(1,-1):
    B.append(('+','z',box(s*XL-LL/2,s*XL+LL/2,0,13),0,3.5))
    a,b=sorted((s*22.5,s*34.5));B.append(('+','z',box(a,b,0,3),0,10.7))
for s in(1,-1):
    B.append(('-','z',circ(s*XL,6.2,1.7,32),-1,5))
    h=circ(s*30.35,6.7,1.6,40);B.append(('-','y',[(x+(.6 if x>s*30.35+1e-6 else -.6 if x<s*30.35-1e-6 else 0),y) for x,y in h],-1,4))
def solve(P):
    S=None
    for t in P:
        q=prism(t[2],t[3],t[4],t[1]);S=q if S is None else (union if t[0]=='+' else sub)(S,q)
    return S
rng=np.random.default_rng(4)
for n,P,fn in(('LIGE',E,'support-ligne-equerre.stl'),('LIGB',B,'support-ligne-porte-capteurs.stl')):
    A,T=tomesh(solve(P));bad,vol,lo,hi=check(A,T);stl(A,T,OUT+fn);np.savez(n,A=A,T=T)
    q=rng.uniform(lo-1,hi+1,(600000,3));V=np.prod(hi-lo+2);print(n,'tri',len(T),'ouvertes',bad,'vol',round(vol),'controle',round(inside(P,q).mean()*V),lo.round(2),hi.round(2),'g',round(vol*1.27e-3,1))
# collisions en montage, pour 3 reglages : pieces entre elles, circuit et composants, vis, chassis
q=rng.uniform([-36,-15,-30],[36,37,8],(3000000,3));x,y,w=q.T      # w vers le bas
a=inside(E,np.c_[x,-w,5-y])
for s in(SMIN,11.,SMAX):
    z=(s+6.2)-w                                                   # z au-dessus du circuit
    b=inside(B,np.c_[x,z,y-5]); Y=y-7.5
    pcb=(abs(x)<34.5)&(Y>0)&(Y<28)&(z<0)&(z>-1.6)
    led=np.zeros(len(x),bool);tc=led.copy()
    for c in(-23.7,0,23.7): led|=((x-c)**2+(Y-12.2)**2<1.6**2)&(z>0)&(z<6.6); tc|=(abs(x-c)<3)&(abs(Y-18.4)<5.3)&(z<-1.6)&(z>-8.9)
    trim=(x>11.4)&(x<18.6)&(Y>0)&(Y<7.4)&(z>0)&(z<5); chip=(x>-21.6)&(x<-13.4)&(Y>2.3)&(Y<7.8)&(z>0)&(z<1.2)
    con=(x>-6.5)&(x<8.5)&(y>-15)&(Y<3)&(z>0.2)&(z<5)              # fiche des fils
    tv=np.zeros(len(x),bool);ch=tv.copy()
    for g in(1,-1): tv|=((x-g*XL)**2+(w-s)**2<2.8**2)&(y>8.5)&(y<11.6); ch|=((x-g*30.35)**2+(y-11.7)**2<2.8**2)&(z>3)&(z<6)
    plaque=(y<0)&((w<0)&(w>-3))
    comp=pcb|led|tc|trim|chip
    print('reglage',s,'equerre/porte',(a&b).sum(),'circuit',((a|b)&comp).sum(),'fiche',((a|b)&con).sum(),'vis',((a|b|comp)&(tv|ch)).sum(),'vis entre elles',(tv&ch).sum(),'chassis',((b|comp|tv|ch|a)&plaque).sum())
