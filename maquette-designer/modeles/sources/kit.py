from train import *; from simplif import simplifier
OUT='../../stl/'
S={}
for k in('P9','PS','FD','FG','BA','RO'):
    d=np.load('T_'+k+'.npz');b0=check(d['A'],d['T'])
    A,T=simplifier(d['A'],d['T']);c=check(A,T);S[k]=(A,T);print(k,len(d['T']),'->',len(T),'ouvertes',b0[0],c[0],'vol',round(b0[1],1),round(c[1],1));np.savez('S_'+k,A=A,T=T)
for fn,p in(('train-avant-df9gms.stl','P9'),('train-avant-mg946r.stl','PS')):
    y0=S[p][0][:,1].min();L=[(p,(0,-y0,5)),('FD',(50,9.5,17)),('FG',(-50,9.5,17)),('BA',(0,S[p][0][:,1].max()-y0+11,0)),('RO',(-35,-38,0)),('RO',(35,-38,0))]
    A=[];T=[];n=0
    for k,d in L:A.append(S[k][0]+np.array(d));T.append(S[k][1]+n);n+=len(S[k][0])
    A=np.vstack(A);T=np.vstack(T);A-=A.min(0);c=check(A,T);stl(A,T,OUT+fn);print(fn,len(T),'ouvertes',c[0],'vol',round(c[1]),'taille',c[3].round(1),'g PETG',round(c[1]*1.27e-3,1))
