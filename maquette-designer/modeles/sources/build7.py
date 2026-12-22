# support arriere du moteur WT751 : collier en deux moities serre sur le corps du moteur, la roue imprimee enveloppe le reducteur
# x largeur, y vers l'arriere (0 = bord du chassis, cote roue), z hauteur (0 = chassis) ; roue de l'enseignant relevee sur photo : environ 42 x 25 mm
from csg import *
from build import inside
from simplif import simplifier
OUT='../../stl/'
ZA,L,XV=15.,20.,19.        # axe du moteur, longueur du collier, vis
YV=(5.,15.)                # vis M3 x 25 traversant le collier et le chassis de 3 mm
RC,RR=12.25,13.2           # corps Ø 24,4 ; degagement du bout du reducteur Ø 25 sur 4 mm
J=.4                       # jeu de serrage de chaque cote de l'axe
def commun(P):
    P.append(('-','y',circ(0,ZA,RC,96),-1,L+1));P.append(('-','y',circ(0,ZA,RR,96),-1,4))
    for s in(1,-1):
        for y in YV:P.append(('-','z',circ(s*XV,y,1.7,32),-1,40))
    return P
def embase():return commun([('+','y',box(-23,23,0,ZA-J),0,L)])
def chapeau():
    a0=math.asin(J/15.8);arc=[(15.8*math.cos(t),ZA+15.8*math.sin(t)) for t in np.linspace(a0,math.pi-a0,49)]
    return commun([('+','y',arc,0,L),('+','y',box(-23,23,ZA+J,ZA+J+3.6),0,L)])
def solve(P):
    S=None
    for t in P:
        q=prism(t[2],t[3],t[4],t[1]);S=q if S is None else (union if t[0]=='+' else sub)(S,q)
    return S
if __name__=='__main__':
    rng=np.random.default_rng(7);M=[]
    for n,P,dy in(('embase',embase(),0),('chapeau',chapeau(),36)):
        A,T=tomesh(solve(P));A,T=simplifier(A,T);bad,vol,lo,hi=check(A,T);q=rng.uniform(lo-1,hi+1,(500000,3))
        print(n,'tri',len(T),'ouvertes',bad,'vol',round(vol),'controle',round(inside(P,q).mean()*np.prod(hi-lo+2)),lo.round(2),hi.round(2),'g',round(vol*1.27e-3,1))
        M.append((np.c_[A[:,0],-A[:,2]+dy,A[:,1]],T))          # imprime debout, axe du moteur vertical
    A=np.vstack([M[0][0],M[1][0]]);T=np.vstack([M[0][1],M[1][1]+len(M[0][0])]);b,v,lo,hi=check(A,T);print('ensemble ouvertes',b,'vol',round(v),lo.round(1),hi.round(1));stl(A,T,OUT+'support-wt751-arriere.stl')
    q=rng.uniform([-30,-32,-8],[30,45,45],(3000000,3));x,y,z=q.T;a=inside(embase(),q);c=inside(chapeau(),q);r=np.hypot(x,z-ZA)
    mot=(r<12.5)&(y<1.5)|(r<12.2)&(y>=1.5)&(y<36);roue=(r<21)&(r>13)&(y<-2)&(y>-27);vis=np.zeros(len(x),bool)
    for s in(1,-1):
        for yy in YV:
            d=np.hypot(x-s*XV,y-yy);vis|=(d<1.5)&(z>-6)&(z<19)|(d<2.8)&(z>19)&(z<22)|(d<3.2)&(z<-3)&(z>-5.4)
    P=dict(embase=a,chapeau=c,moteur=mot,roue=roue,vis=vis,chassis=(y>0)&(z<0)&(z>-3)&(np.minimum.reduce([np.hypot(x-s*XV,y-yy) for s in(1,-1) for yy in YV])>1.6));k=list(P)
    print('collisions :',[(i,j,int((P[i]&P[j]).sum())) for n,i in enumerate(k) for j in k[n+1:] if (P[i]&P[j]).any()] or 'aucune','; dessus du collier',ZA+15.8,'mm ; surface serree sur',L-4,'mm')
