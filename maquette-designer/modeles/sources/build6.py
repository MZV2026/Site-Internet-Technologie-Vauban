# support reglable pour barrette 5 capteurs HW-871 (96 x 20 mm) : equerre identique a celle de build4.py + porte-capteurs adapte aux fentes
# mesures de l'enseignant (22/12/2026) : fentes 21 x 4 a 65 mm, capteurs de 6 mm, circuit d'un peu moins de 2 mm ; axe des fentes a 4 mm du bord arriere (photo)
# composants du dos (photo) : DEL et resistances a 7,3 mm du bord arriere -> degagement sous l'avant des pattes ; condensateur a 13 mm du milieu de la fente
# repere de montage : x largeur, y vers l'avant (0 = bord du chassis), w = distance sous le haut de l'equerre
from csg import *
from build import inside
from simplif import simplifier
OUT='../../stl/'
XL,LL=24.,10.              # axe et largeur des jambes
SMIN,SMAX=6.2,17.4         # course de la vis
YB=7.7                     # bord arriere du circuit ; axe des fentes a y = 11,7
E=[('+','z',box(-30,30,-3,0),0,19)]
for s in(1,-1):
    E.append(('+','z',box(s*XL-LL/2,s*XL+LL/2,-21,-1),0,5))
for s in(1,-1):
    E.append(('-','z',box(s*XL-1.7,s*XL+1.7,-SMAX,-SMIN),-1,3))
    for c in(-SMAX,-SMIN):E.append(('-','z',circ(s*XL,c,1.7,32),-1,3))
    E.append(('-','z',box(s*XL-2.9,s*XL+2.9,-22,-3),2.4,6))         # glissiere de l'ecrou, ouverte en bas
    E.append(('-','y',circ(s*25,13,1.65,40),-4,1))                  # vis du chassis, a 8 mm du bord
# porte-capteurs, imprime dos sur le plateau : X=x, Y=z (0 = dessus du circuit), Z=y-5
B=[('+','z',box(-29,29,9,13),0,3.5)]
for s in(1,-1):
    B.append(('+','z',box(s*XL-LL/2,s*XL+LL/2,0,13),0,3.5))
    a,b=sorted((s*27.,s*39.));B.append(('+','z',box(a,b,0,13),0,2.5));B.append(('+','z',box(a,b,0,3),0,10.7))
for s in(1,-1):
    B.append(('-','z',circ(s*XL,6.2,1.7,32),-1,5))
    B.append(('-','y',circ(s*32.5,6.7,1.7,40),-1,4))
    a,b=sorted((s*26.,s*40.));B.append(('-','z',box(a,b,-1,1.4),9.3,12))   # degagement des DEL et resistances
def solve(P):
    S=None
    for t in P:
        q=prism(t[2],t[3],t[4],t[1]);S=q if S is None else (union if t[0]=='+' else sub)(S,q)
    return S
if __name__=='__main__':
    rng=np.random.default_rng(4);M=[]
    for n,P,dy in(('equerre',E,0),('porte-capteurs',B,4)):
        A,T=tomesh(solve(P));A,T=simplifier(A,T);bad,vol,lo,hi=check(A,T)
        q=rng.uniform(lo-1,hi+1,(600000,3));V=np.prod(hi-lo+2);print(n,'tri',len(T),'ouvertes',bad,'vol',round(vol),'controle',round(inside(P,q).mean()*V),lo.round(2),hi.round(2),'g',round(vol*1.27e-3,1))
        M.append((A+[0,dy,0],T))
    A=np.vstack([M[0][0],M[1][0]]);T=np.vstack([M[0][1],M[1][1]+len(M[0][0])]);print('ensemble ouvertes',check(A,T)[0],check(A,T)[2:]);stl(A,T,OUT+'support-ligne-5-capteurs.stl')
    # collisions en montage, pour 3 reglages
    q=rng.uniform([-50,-15,-30],[50,30,8],(4000000,3));x,y,w=q.T
    a=inside(E,np.c_[x,-w,5-y]);Y=y-YB
    for s,dec in((SMIN,0),(11.,0),(SMAX,0),(11.,7),(11.,-7)):   # dec : carte decalee dans ses fentes
        z=(s+6.2)-w;b=inside(B,np.c_[x,z,y-5])
        fente=np.zeros(len(x),bool);tc=fente.copy();tv=fente.copy();ch=fente.copy();ec=fente.copy()
        for g in(1,-1):
            fente|=(abs(x-dec-g*32.5)<10.5)&(abs(Y-4)<2)
            tv|=((x-g*XL)**2+(w-s)**2<2.8**2)&(y>8.5)&(y<11.6)
            ch|=((x-g*32.5)**2+(Y-4)**2<2.8**2)&(z<-1.8)&(z>-4.9)          # tete de vis, cote capteurs
            ec|=((x-g*32.5)**2+(Y-4)**2<3.2**2)&(z>3)&(z<6.2)               # ecrou et bout de vis
        pcb=(abs(x-dec)<48)&(Y>0)&(Y<20)&(z<0)&(z>-1.8)&~fente
        for c in(4.2,24,48,72,91.8): tc|=(abs(x-dec-c+48)<3)&(Y>9.5)&(Y<19.7)&(z<-1.8)&(z>-7.8)
        con=(abs(x-dec)<9.5)&(y>-15)&(Y<3)&(z>0)&(z<4)                          # broches coudees et fiches des fils
        dos=(abs(x-dec)<47)&(Y>7.3)&(Y<19)&(z>0)&(z<1)                       # DEL, resistances, soudures
        for g in(1,-1): dos|=(abs(x-dec-g*17)<2.6)&(Y>1.8)&(Y<5.4)&(z>0)&(z<2.2)   # condensateur (d'un seul cote, essaye des deux)
        plaque=(y<0)&(w<0)&(w>-3);P=dict(equerre=a,porte=b,circuit=pcb,capteurs=tc,composants=dos,visreg=tv,viscarte=ch,ecrou=ec,fiches=con,chassis=plaque);k=list(P)
        C=[(i,j,int((P[i]&P[j]).sum())) for n,i in enumerate(k) for j in k[n+1:]];print('reglage',s,'carte decalee de',dec,'bas des capteurs',round(s+6.2+7.8,1),'mm sous le haut de l\'equerre ; collisions :',[c for c in C if c[2]] or 'aucune')
