# cadre a 4 entretoises pour Cytron MAKER-DRIVE (35,56 x 43,18 mm, 4 trous de 3 mm a 30,48 x 38,10 mm, fiche du fabricant) : carte a 8 mm du chassis
from csg import *
from build import inside
from simplif import simplifier
from build6 import solve
OUT='../../stl/'
EX,EY,H,EP=30.48,38.10,8.,2.
P=[('+','z',box(-EX/2-2.5,EX/2+2.5,s*EY/2-2.5,s*EY/2+2.5),0,EP) for s in(1,-1)]+[('+','z',box(s*EX/2-2.5,s*EX/2+2.5,-EY/2-2.5,EY/2+2.5),0,EP) for s in(1,-1)]
P+=[('+','z',circ(a*EX/2,b*EY/2,3.5,48),0,H) for a in(1,-1) for b in(1,-1)]
P+=[('-','z',circ(a*EX/2,b*EY/2,1.7,32),-1,H+1) for a in(1,-1) for b in(1,-1)]
if __name__=='__main__':
    rng=np.random.default_rng(4);A,T=tomesh(solve(P));A,T=simplifier(A,T);bad,vol,lo,hi=check(A,T)
    q=rng.uniform(lo-1,hi+1,(600000,3));V=np.prod(hi-lo+2);print('cadre tri',len(T),'ouvertes',bad,'vol',round(vol),'controle',round(inside(P,q).mean()*V),lo.round(2),hi.round(2),'g',round(vol*1.27e-3,1));stl(A,T,OUT+'support-maker-drive.stl')
