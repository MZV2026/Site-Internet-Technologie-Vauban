from csg import *
from build import inside
import sys
OUT='../../stl/'
hexa=lambda x,y,af=5.8:circ(x,y,af/2/math.cos(math.pi/6),6,0)
def tt():   # a plat : x le long du moteur, y = hauteur (0 = dessus du chassis de 3 mm), z = epaisseur
    c=1.5
    P=[('+','z',box(-13,13,-8,-3),0,5),('+','z',[(-6,-6),(6,-6),(6,24.5-c),(6-c,24.5),(-6+c,24.5),(-6,24.5-c)],0,5)]
    P.append(('-','z',circ(0,2.42,1.7),-1,6)); P.append(('-','z',hexa(0,2.42),2.4,6))
    for r,n,z0 in((1.7,48,-1),(5.8/2/math.cos(math.pi/6),6,2.4)):   # trou du haut oblong (+-0,6 mm)
        a=circ(0,20.02,r,n,0); P.append(('-','z',[(x,y+(.6 if y>20.02+1e-6 else -.6 if y<20.02-1e-6 else 0)) for x,y in a],z0,6))
    return P
def wt():
    h=16.;L=28.;ys=(6.,22.)
    P=[('+','y',box(-15.2,15.2,0,h),0,L),('+','y',[(-13,h-2),(13,h-2),(13,h+2.5),(11,h+4.5),(-11,h+4.5),(-13,h+2.5)],0,3)]
    for s in(-1,1):
        for y in ys:P.append(('+','z',[(s*14.5,y-4.75)]+[(s*(19+4.75*math.cos(t)),y+4.75*math.sin(t)) for t in np.linspace(-math.pi/2,math.pi/2,25)]+[(s*14.5,y+4.75)],0,4.5))
    P.append(('-','y',circ(0,h,12.65,96),3,L+1))
    P.append(('-','y',circ(0,h,3.8),-1,4)); P.append(('-','y',box(-3.8,3.8,h,h+6),-1,4))
    for s in(-1,1):P.append(('-','y',circ(s*8.5,h,1.7),-1,4))
    for s in(-1,1):
        for y in ys:
            P.append(('-','z',circ(s*19,y,1.65),-1,5)); P.append(('-','z',circ(s*19,y,2.9/math.cos(math.pi/6),6,math.pi/6),2.,5))
    return P
def solve(P):
    pr=lambda t:prism(t[2],t[3],t[4],t[1]);S=None
    for t in P:S=pr(t) if S is None else (union if t[0]=='+' else sub)(S,pr(t))
    return S
rng=np.random.default_rng(2)
for n,P,fn in(('TT',tt(),'patte-t-moteur-tt.stl'),('WT',wt(),'support-wt751.stl')):
    A,T=tomesh(solve(P));bad,vol,lo,hi=check(A,T);stl(A,T,OUT+fn);np.savez(n,A=A,T=T)
    q=rng.uniform(lo-1,hi+1,(1000000,3));ins=inside(P,q);V=np.prod(hi-lo+2)
    print(n,'tri',len(T),'aretes ouvertes',bad,'vol',round(vol),'controle',round(ins.mean()*V),'bbox',lo.round(2),hi.round(2),'g',round(vol*1.27e-3,1))
    if n=='WT':
        x=q[:,0];z=q[:,2]-16;y=q[:,1]-3;c=x*x+z*z
        for dz in(0,3,12):
            cc=x*x+(z-dz)**2;m=(y>0)&(y<54)&(cc<12.5**2)|(y>-2.5)&(y<=0)&(cc<3.5**2)|(y>-12.5)&(y<=0)&(cc<4)
            print('  collision moteur leve de',dz,(ins&m).sum())
