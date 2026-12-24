# support reglable pour Cytron MAKER-LINE (64 x 28,6 mm) : meme equerre que les barrettes 3 et 5 capteurs (build6.py) + porte-capteur propre a la carte
# cotes de la fiche du fabricant : 2 fentes de 3 mm, milieux a 43,5 mm, axe a 3 mm du bord arriere ; broches au milieu du bord arriere (|x| < 11,5)
# la vis de reglage est a 10,2 mm au-dessus de la carte (6,2 sur les barrettes) : sa tete passe au-dessus des ecrous de la carte
# repere de montage : x largeur, y vers l'avant (0 = bord du chassis), w = distance sous le haut de l'equerre
from csg import *
from build import inside
from simplif import simplifier
from build6 import E,XL,LL,SMIN,SMAX,solve,OUT
XF,YF,ZR=21.75,12.,10.2     # fentes : x et y ; hauteur de la vis de reglage au-dessus de la carte
YB=YF-3                     # bord arriere de la carte
# imprime dos sur le plateau : X=x, Y=z (0 = dessus de la carte), Z=y-5
B=[('+','z',box(-29,29,13,17),0,3.5)]
for s in(1,-1):
    B.append(('+','z',box(s*XL-LL/2,s*XL+LL/2,0,17),0,3.5))
    a,b=sorted((s*15.,s*29.));B.append(('+','z',box(a,b,0,3),0,YF-5+3.8))
    a,b=sorted((s*26.9,s*29.));B.append(('+','z',box(a,b,0,7),0,8.))
for s in(1,-1):
    B.append(('-','z',circ(s*XL,ZR,1.7,32),-1,5))
    B.append(('-','y',circ(s*XF,YF-5,1.7,40),-1,4))
if __name__=='__main__':
    rng=np.random.default_rng(4);M=[]
    for n,P,dy in(('equerre',E,0),('porte-capteur',B,-42)):
        A,T=tomesh(solve(P));A,T=simplifier(A,T);bad,vol,lo,hi=check(A,T)
        q=rng.uniform(lo-1,hi+1,(600000,3));V=np.prod(hi-lo+2);print(n,'tri',len(T),'ouvertes',bad,'vol',round(vol),'controle',round(inside(P,q).mean()*V),lo.round(2),hi.round(2),'g',round(vol*1.27e-3,1))
        M.append((A+[0,dy,0],T))
    A=np.vstack([M[0][0],M[1][0]]);T=np.vstack([M[0][1],M[1][1]+len(M[0][0])]);print('ensemble ouvertes',check(A,T)[0],check(A,T)[2:]);stl(A,T,OUT+'support-maker-line.stl')
    q=rng.uniform([-40,-18,-36],[40,42,8],(4000000,3));x,y,w=q.T
    a=inside(E,np.c_[x,-w,5-y]);Y=y-YB
    for s,dec in((SMIN,0),(11.,0),(SMAX,0),(11.,6),(11.,-6)):   # dec : carte decalee dans ses fentes
        z=(s+ZR)-w;b=inside(B,np.c_[x,z,y-5]);O=np.zeros(len(x),bool);fente,tv,ch,ec=O.copy(),O.copy(),O.copy(),O.copy()
        for g in(1,-1):
            fente|=(abs(x-dec-g*XF)<8.75)&(abs(Y-3)<1.5)
            tv|=((x-g*XL)**2+(w-s)**2<2.8**2)&(y>8.5)&(y<11.6)
            ch|=((x-g*XF)**2+(Y-3)**2<2.8**2)&(z<-1.6)&(z>-4.7)            # tete de vis dessous
            ec|=((x-g*XF)**2+(Y-3)**2<3.2**2)&(z>3)&(z<5.6)|((x-g*XF)**2+(Y-3)**2<1.5**2)&(z>3)&(z<6.6)   # ecrou, bout de vis M3 x 8
        pcb=(abs(x-dec)<32)&(Y>0)&(Y<28.6)&(z<0)&(z>-1.6)&~fente
        couche=(abs(x-dec)<11.8)&(Y>-14)&(Y<5)&(z>0)&(z<3)                  # broches coudees et prises des fils
        droite=(abs(x-dec)<11.8)&(Y>1)&(Y<5)&(z>0)&(z<16)                   # ou broches droites
        haut=(abs(x-dec)<32)&(Y>8)&(z>0)&(z<6)                              # DEL, interrupteur, bouton
        plaque=(y<0)&(w<0)&(w>-3);P=dict(equerre=a,porte=b,circuit=pcb,visreg=tv,viscarte=ch,ecrou=ec,broches_couchees=couche,broches_droites=droite,dessus=haut,chassis=plaque);k=list(P)
        C=[(i,j,int((P[i]&P[j]).sum())) for n,i in enumerate(k) for j in k[n+1:] if 'broches' not in i or 'broches' not in j]
        print('reglage',s,'decalage',dec,'dessous de la carte a',round(s+ZR+1.6,1),'mm sous le haut de l\'equerre ; collisions :',[c for c in C if c[2]] or 'aucune')
