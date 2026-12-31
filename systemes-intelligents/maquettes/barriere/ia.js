// Barrière de parking — l'IA que l'élève entraîne lui-même, entièrement dans le navigateur.
// 1. trouver() repère la zone de la plaque (caractères sombres alignés sur un fond clair) et en fait une petite image grise de 96 × 20 points.
// 2. entrainer() apprend à distinguer les plaques à partir des exemples de l'élève (réseau de neurones : 1920 → 24 → nombre de catégories). Au départ, il ne sait rien.
// 3. predire() donne la confiance de l'IA pour chaque catégorie.
(function(R){'use strict';
const L=96,H=20;
// image {data,width,height} (RGBA) → gris : le plus petit de rouge et vert, le jaune et le blanc restent clairs, le bleu devient sombre
function gris(im){const n=im.width*im.height,g=new Float32Array(n),d=im.data;for(let i=0;i<n;i++)g[i]=Math.min(d[4*i],d[4*i+1]);return g;}
function integrale(g,W,Hh){const s=new Float64Array((W+1)*(Hh+1));for(let y=0;y<Hh;y++){let l=0;for(let x=0;x<W;x++){l+=g[y*W+x];s[(y+1)*(W+1)+x+1]=s[y*(W+1)+x+1]+l;}}return s;}
// un point est « encre » s'il est nettement plus sombre que son voisinage
function encre(g,W,Hh,r,k){const s=integrale(g,W,Hh),b=new Uint8Array(W*Hh);for(let y=0;y<Hh;y++){const y0=Math.max(0,y-r),y1=Math.min(Hh,y+r+1);for(let x=0;x<W;x++){const x0=Math.max(0,x-r),x1=Math.min(W,x+r+1),m=(s[y1*(W+1)+x1]-s[y0*(W+1)+x1]-s[y1*(W+1)+x0]+s[y0*(W+1)+x0])/((x1-x0)*(y1-y0));b[y*W+x]=g[y*W+x]<m*k?1:0;}}return b;}
function taches(b,W,Hh){const e=new Int32Array(W*Hh),l=[],pile=[];for(let i=0;i<b.length;i++){if(!b[i]||e[i])continue;const c={id:l.length+1,x0:W,x1:0,y0:Hh,y1:0,n:0};e[i]=c.id;pile.push(i);while(pile.length){const p=pile.pop(),x=p%W,y=(p-x)/W;c.n++;if(x<c.x0)c.x0=x;if(x>c.x1)c.x1=x;if(y<c.y0)c.y0=y;if(y>c.y1)c.y1=y;
  for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const X=x+dx,Y=y+dy;if(X<0||Y<0||X>=W||Y>=Hh)continue;const q=Y*W+X;if(b[q]&&!e[q]){e[q]=c.id;pile.push(q);}}}
 c.w=c.x1-c.x0+1;c.h=c.y1-c.y0+1;l.push(c);}
 // deux caractères collés (« AA ») : coupés là où il y a le moins d'encre
 for(const c of l.slice()){if(c.h<8||c.w<c.h*1.12||c.w>c.h*2.3)continue;let m=1e9,k=0;for(let x=Math.round(c.x0+c.w*.36);x<=c.x0+c.w*.64;x++){let n=0;for(let y=c.y0;y<=c.y1;y++)if(e[y*W+x]===c.id)n++;n+=Math.abs(x-c.x0-c.w/2)/c.w;if(n<m){m=n;k=x;}}
  if(m>c.h*.42)continue;const parts=[[c.x0,k-1],[k+1,c.x1]].map(([a,b])=>({a,b,x0:W,x1:0,y0:Hh,y1:0,n:0,id:l.length+1}));parts.forEach((p,q)=>{p.id=l.length+1;for(let y=c.y0;y<=c.y1;y++)for(let x=p.a;x<=p.b;x++)if(e[y*W+x]===c.id){e[y*W+x]=p.id;p.n++;if(x<p.x0)p.x0=x;if(x>p.x1)p.x1=x;if(y<p.y0)p.y0=y;if(y>p.y1)p.y1=y;}p.w=p.x1-p.x0+1;p.h=p.y1-p.y0+1;l.push(p);});}
 return {e,l};}
// suites de caractères de même hauteur, alignés et proches
function lignes(l,W,Hh,mini){const c=l.filter(c=>c.h>=8&&c.h<Hh*.8&&c.w>=2&&c.w<c.h*1.25&&c.n>c.w*c.h*.18&&c.x0>0&&c.y0>0&&c.x1<W-1&&c.y1<Hh-1).sort((a,b)=>a.x0-b.x0),r=[];
 const my=a=>(a.y0+a.y1)/2;
 c.forEach((a,i)=>{const s=[a];for(let j=i+1;j<c.length;j++){const d=s[s.length-1],b=c[j],h=a.h;if(b.x0<d.x1-h*.1)continue;if(b.x0-d.x1>h*1.6)break;if(Math.abs(b.h-h)<=Math.max(2,h*.2)&&Math.abs(my(b)-my(d))<=Math.max(2,(b.x0-d.x0)*.18+h*.06))s.push(b);}if(s.length>=mini)r.push(s);});
 return r;}
// agrandit (ou réduit) une partie de l'image grise, en lissant
function extrait(g,W,Hh,x0,y0,w,h,z){const w2=Math.round(w*z),h2=Math.round(h*z),r=new Float32Array(w2*h2);for(let j=0;j<h2;j++){const y=Math.max(0,Math.min(Hh-1.001,y0+(j+.5)/z-.5)),b=Math.floor(y),v=y-b;for(let i=0;i<w2;i++){const x=Math.max(0,Math.min(W-1.001,x0+(i+.5)/z-.5)),a=Math.floor(x),u=x-a,p=b*W+a;r[j*w2+i]=(g[p]*(1-u)+g[p+1]*u)*(1-v)+(g[p+W]*(1-u)+g[p+W+1]*u)*v;}}return {g:r,w:w2,h:h2};}
function lire(g,W,Hh,r,k,mini){const {e,l}=taches(encre(g,W,Hh,r,k),W,Hh);return lignes(l,W,Hh,mini).map(s=>{const n=s.length,X=s.map(a=>(a.x0+a.x1)/2),Y=s.map(a=>(a.y0+a.y1)/2),mx=X.reduce((a,b)=>a+b)/n,my=Y.reduce((a,b)=>a+b)/n;return {s,e,pente:X.reduce((t,x,i)=>t+(x-mx)*(Y[i]-my),0)/X.reduce((t,x)=>t+(x-mx)**2,0)};});}
// 1. cherche dans toute l'image les endroits où des taches de même hauteur sont alignées ; 2. relit chaque endroit agrandi (caractères de 40 points environ)
function candidats(g,W,Hh){const zones=[],out=[];
 for(const [r,k] of [[7,.85],[12,.8],[12,.9],[20,.75],[32,.7]])for(const {s} of lire(g,W,Hh,r,k,4)){const h=s.map(a=>a.h).sort((a,b)=>a-b)[s.length>>1],z={h,x0:s[0].x0,x1:s[s.length-1].x1,y0:Math.min(...s.map(a=>a.y0)),y1:Math.max(...s.map(a=>a.y1)),n:s.length};
  const v=zones.find(q=>Math.abs(q.h-h)<h*.35&&z.x0<q.x1+h&&z.x1>q.x0-h&&z.y0<q.y1&&z.y1>q.y0);if(v){v.x0=Math.min(v.x0,z.x0);v.x1=Math.max(v.x1,z.x1);v.y0=Math.min(v.y0,z.y0);v.y1=Math.max(v.y1,z.y1);v.n=Math.max(v.n,z.n);}else zones.push(z);}
 zones.sort((a,b)=>b.n*b.h-a.n*a.h);
 for(const q of zones.slice(0,6)){const L0=q.x1-q.x0,mx=Math.max(q.h*3,(q.h*9-L0)/2),my=q.h*.9,z=Math.min(6,40/q.h),x0=q.x0-mx,y0=q.y0-my,E=extrait(g,W,Hh,x0,y0,L0+2*mx,q.y1-q.y0+2*my,z);
  for(const [r,k] of [[24,.6],[24,.72],[24,.8],[16,.88],[34,.84],[12,.93]])for(const {s,pente} of lire(E.g,E.w,E.h,r,k,5)){const n=s.length,B=s.map(q=>({x0:x0+q.x0/z,y0:y0+q.y0/z,w:q.w/z,h:q.h/z})),hs=B.map(q=>q.h).sort((a,b)=>a-b),h=hs[n>>1];out.push({n,h,pente,boites:B,x0:B[0].x0,x1:B[n-1].x0+B[n-1].w,y0:Math.min(...B.map(q=>q.y0)),y1:Math.max(...B.map(q=>q.y0+q.h)),xc:B.reduce((t,q)=>t+q.x0+q.w/2,0)/n,yc:B.reduce((t,q)=>t+q.y0+q.h/2,0)/n});}}
 return out;}
// zone de la plaque → petite image grise, contraste étalé : c'est tout ce que l'IA voit
function trouver(im){const W=im.width,Hh=im.height,g=gris(im),c=candidats(g,W,Hh);if(!c.length)return null;
 // plusieurs réglages de repérage donnent souvent la même suite de caractères : on garde la plus fréquente (puis la plus longue)
 c.forEach(q=>{q.voix=c.filter(p=>Math.abs(p.x0-q.x0)<q.h*.35&&Math.abs(p.x1-q.x1)<q.h*.35&&Math.abs(p.y0-q.y0)<q.h*.35).length;});
 const m=c.sort((a,b)=>b.voix*b.n-a.voix*a.n||b.n-a.n)[0],v=c.filter(p=>Math.abs(p.x0-m.x0)<m.h*.35&&Math.abs(p.x1-m.x1)<m.h*.35),moy=k=>v.reduce((t,p)=>t+p[k],0)/v.length;
 const x0=moy('x0'),x1=moy('x1'),h=moy('h'),pente=moy('pente'),yc=moy('yc'),xc=moy('xc'),e=h*1.2/H,w=(x1-x0)*1.04,ex=w/L,b=new Float32Array(L*H);
 for(let j=0;j<H;j++)for(let i=0;i<L;i++){let s=0;for(let a=0;a<2;a++)for(let q=0;q<2;q++){const x=(x0+x1)/2+(i+(q+.5)/2-L/2)*ex,y=yc+(x-xc)*pente+(j+(a+.5)/2-H/2)*e;s+=lisse(g,W,Hh,x,y);}b[j*L+i]=s/4;}
 const t=[...b].sort((a,q)=>a-q),lo=t[Math.floor(t.length*.04)],hi=t[Math.floor(t.length*.9)],o=new Uint8Array(L*H);for(let i=0;i<b.length;i++)o[i]=Math.round(255*Math.max(0,Math.min(1,(b[i]-lo)/Math.max(8,hi-lo))));
 return {bande:o,zone:{x0,x1,y0:m.y0,y1:m.y1},boites:m.boites};}
const lisse=(g,W,Hh,x,y)=>{x=Math.max(0,Math.min(W-1.001,x-.5));y=Math.max(0,Math.min(Hh-1.001,y-.5));const a=Math.floor(x),b=Math.floor(y),u=x-a,v=y-b,p=b*W+a;return (g[p]*(1-u)+g[p+1]*u)*(1-v)+(g[p+W]*(1-u)+g[p+W+1]*u)*v;};

// ---- apprentissage
const hasard=n=>()=>{n=n+0x6D2B79F5|0;let t=Math.imul(n^n>>>15,1|n);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296;};
const entree=b=>{const v=new Float32Array(b.length);for(let i=0;i<v.length;i++)v[i]=(255-b[i])/255;return v;};
// variante d'une image : un peu décalée, étirée, plus claire ou plus sombre, pour que l'IA ne retienne pas l'image exacte
function varier(v,al){const dx=(al()-.5)*5,dy=(al()-.5)*3,zx=1+(al()-.5)*.08,zy=1+(al()-.5)*.14,p=(al()-.5)*.03,k=.75+al()*.45,br=al()*.12,r=new Float32Array(L*H);
 for(let j=0;j<H;j++)for(let i=0;i<L;i++){const x=(i-L/2)*zx+L/2+dx,y=(j-H/2)*zy+H/2+dy+(i-L/2)*p,a=Math.floor(x),b=Math.floor(y),u=x-a,w=y-b,q=(X,Y)=>X<0||Y<0||X>=L||Y>=H?0:v[Y*L+X];r[j*L+i]=Math.max(0,Math.min(1,k*((q(a,b)*(1-u)+q(a+1,b)*u)*(1-w)+(q(a,b+1)*(1-u)+q(a+1,b+1)*u)*w)+(al()-.5)*br));}return r;}
const N=L*H,C=24;
function neuf(K,al){const f=(n,s)=>Float32Array.from({length:n},()=>(al()+al()+al()-1.5)*s);return {K,a:f(N*C,.05),ab:new Float32Array(C),b:f(C*K,.35),bb:new Float32Array(K)};}
function passer(m,v){const h=new Float32Array(C),o=new Float32Array(m.K);for(let i=0;i<N;i++){const x=v[i];if(x)for(let j=0;j<C;j++)h[j]+=x*m.a[i*C+j];}for(let j=0;j<C;j++){h[j]+=m.ab[j];if(h[j]<0)h[j]*=.05;}
 for(let k=0;k<m.K;k++){let s=m.bb[k];for(let j=0;j<C;j++)s+=h[j]*m.b[j*m.K+k];o[k]=s;}const M=Math.max(...o);let t=0;for(let k=0;k<m.K;k++){o[k]=Math.exp(o[k]-M);t+=o[k];}for(let k=0;k<m.K;k++)o[k]/=t;return {h,o};}
// exemples : [{b:Uint8Array, y:numéro de catégorie}] ; une image sur cinq est mise de côté pour vérifier l'IA avec des images qu'elle n'a jamais vues
async function entrainer(ex,K,suivi){const al=hasard(7),par=Array.from({length:K},()=>[]);ex.forEach(e=>par[e.y].push(e));const app=[],test=[];par.forEach(l=>l.forEach((e,i)=>(l.length>4&&i%5===2?test:app).push({v:entree(e.b),y:e.y})));
 const m=neuf(K,al),G=[m.a,m.ab,m.b,m.bb].map(p=>[p,new Float32Array(p.length),new Float32Array(p.length),new Float32Array(p.length)]),nb=par.map((l,y)=>app.filter(e=>e.y===y)),TOURS=40,LOT=16,PAR=Math.max(8,Math.min(20,Math.max(...nb.map(l=>l.length))));let pas=0;
 for(let t=0;t<TOURS;t++){let juste=0,vus=0;const l=[];nb.forEach(q=>{for(let i=0;i<PAR&&q.length;i++)l.push(q[(i+t*PAR)%q.length]);});for(let i=l.length-1;i>0;i--){const j=Math.floor(al()*(i+1));[l[i],l[j]]=[l[j],l[i]];}
  for(let d=0;d<l.length;d+=LOT){G.forEach(g=>g[1].fill(0));const lot=l.slice(d,d+LOT);for(const e of lot){const v=varier(e.v,al),{h,o}=passer(m,v);vus++;if(o.indexOf(Math.max(...o))===e.y)juste++;const eh=new Float32Array(C);for(let k=0;k<K;k++){const er=(o[k]-(k===e.y?1:0))/lot.length;G[3][1][k]+=er;for(let j=0;j<C;j++){G[2][1][j*K+k]+=er*h[j];eh[j]+=er*m.b[j*K+k];}}
    for(let j=0;j<C;j++){if(h[j]<0)eh[j]*=.05;G[1][1][j]+=eh[j];}for(let i=0;i<N;i++){const x=v[i];if(x)for(let j=0;j<C;j++)G[0][1][i*C+j]+=x*eh[j];}}
   pas++;const r=.004*(t<TOURS*.7?1:.3),c1=1-.9**pas,c2=1-.999**pas;G.forEach(([p,g,a,b],q)=>{for(let i=0;i<p.length;i++){const x=g[i]+(q%2?0:2e-4*p[i]);a[i]=.9*a[i]+.1*x;b[i]=.999*b[i]+.001*x*x;p[i]-=r*(a[i]/c1)/(Math.sqrt(b[i]/c2)+1e-8);}});}
  if(suivi)suivi((t+1)/TOURS,juste/vus);await new Promise(f=>setTimeout(f,0));}
 const ok=test.filter(e=>{const o=passer(m,e.v).o;return o.indexOf(Math.max(...o))===e.y;}).length;m.test=[ok,test.length];return m;}
const predire=(m,b)=>[...passer(m,entree(b)).o];
R.IA={L,H,trouver,entrainer,predire};
})(typeof window==='undefined'?globalThis:window);
