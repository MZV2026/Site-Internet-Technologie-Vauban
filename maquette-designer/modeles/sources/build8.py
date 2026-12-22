# support arriere commun FIT0564 / Cytron 570 / G16 : bride serree sur le corps du moteur (Ø 15,5, meplats a 12), le reducteur entre dans le creux de la roue
# x largeur, y vers l'arriere (0 = bord du chassis), z hauteur ; face avant du moteur a y=-13,5 ; roue : creux Ø 18 x 14,5 (JSumo), a 2 mm du bord
from csg import *
from build import inside
from simplif import simplifier
L,H,YV,XV=15.,14.5,(4.,11.),14.5
C=2.7;R=7.9;Z=11.7                # serrage de 0,3 mm sur le meplat du dessus (moteur : 12 mm)
def pieces():
    P=[('+','y',[(-10.4,0),(10.4,0),(10.4,H-C),(10.4-C,H),(C-10.4,H),(-10.4,H-C)],0,L),('+','z',[(-18.4,1.5),(-16.9,0),(16.9,0),(18.4,1.5),(18.4,L-1.5),(16.9,L),(-16.9,L),(-18.4,L-1.5)],0,4.5)]
    t0=math.asin((Z-6)/R);arc=[(R*math.cos(t),6+R*math.sin(t)) for t in np.linspace(0,t0,17)]
    P.append(('-','y',[(-R,-1),(R,-1)]+arc+[(-x,z) for x,z in arc[::-1]],-1,L+1))
    return P+[('-','z',circ(s*XV,y,1.7,32),-1,5) for s in(1,-1) for y in YV]
def solve(P):
    S=None
    for t in P:
        q=prism(t[2],t[3],t[4],t[1]);S=q if S is None else (union if t[0]=='+' else sub)(S,q)
    return S
def moteur(m,q):
    x,y,z=q[:,0],q[:,1]+13.5,q[:,2]-6;c=np.hypot(x,z);a=(y>-10)&(y<=0)&(c<1.5)
    red=(abs(x)<6.5)&(abs(z)<6) if m=='FIT0564' else c<7.75
    return a|(y>0)&(y<11)&red|(y>=11)&(y<(37.7 if m=='FIT0564' else 29.6))&(c<7.75)&(abs(z)<6)
if __name__=='__main__':
    rng=np.random.default_rng(8);P=pieces();A,T=simplifier(*tomesh(solve(P)));b,v,lo,hi=check(A,T);stl(A,T,'../../stl/support-arriere-fit0564-g16.stl')
    q=rng.uniform(lo-1,hi+1,(500000,3));print('tri',len(T),'ouvertes',b,'vol',round(v),'controle',round(inside(P,q).mean()*np.prod(hi-lo+2)),lo.round(1),hi.round(1),'g',round(v*1.27e-3,1))
    q=rng.uniform([-24,-26,-8],[24,30,26],(3000000,3));x,y,z=q.T;s=inside(P,q-[0,0,.3]);vis=np.zeros(len(x),bool);r=np.hypot(x,z-6);V=48*56*34/len(x)
    for g in(1,-1):
        for w in YV:d=np.hypot(x-g*XV,y-w);vis|=(d<1.5)&(z>-5.5)&(z<4.8)|(d<2.9)&(z>4.8)&(z<7.8)|(d<3.2)&(z<-3)&(z>-5.4)
    for n,rr,cr,l in(('JSumo',16.5,9.,21),('Cytron 3222',16.,8.5,22)):
        roue=(r<rr)&(y<-2)&(y>-2-l)&((r>cr)|(y<-16.5))&(r>1.55)
        for m in('FIT0564','G16'):
            M=moteur(m,q);print(n,m,'mm3 : moteur/roue',round((M&roue).sum()*V,1),'support/moteur (hors serrage)',round((s&M&(z<11.9)).sum()*V,1),'vis',round((vis&(s|M|roue)).sum()*V,1),'support/roue',(s&roue).sum())
