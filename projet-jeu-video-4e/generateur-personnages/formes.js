// Petites formes communes aux deux styles. Une forme = "type couleur nombres", séparées par des points-virgules.
// e cx cy rx ry | r x y largeur hauteur arrondi | c cx cy rayon épaisseur (anneau) | p x,y x,y… (polygone) | l épaisseur x,y x,y… (trait)
// Un ! après le type : détail sans contour. Couleurs : A, B, C du modèle (+ plus clair, - plus foncé), ou une lettre de PALETTE, ou #rrggbb.
const FORMES=(()=>{
const O='#1b2136';
const PALETTE={k:O,w:'#ffffff',g:'#9aa7b8',s:'#dfe7f0',b:'#8a5a33',y:'#ffd166',r:'#e5484d',o:'#ff9f1c',v:'#3fae5a',u:'#3b82d6',h:'#a9dcff',m:'#2c3345'};
const nuance=(c,k)=>'#'+[1,3,5].map(i=>{const v=parseInt(c.substr(i,2),16);return Math.max(0,Math.min(255,Math.round(k<0?v*(1+k):v+(255-v)*k))).toString(16).padStart(2,'0')}).join('');
const teinte=(c,cs)=>{if(c[0]==='#')return c;const b=cs[c[0]]||PALETTE[c[0]];return c[1]==='-'?nuance(b,-.25):c[1]==='+'?nuance(b,.35):b};
const lire=(t,cs)=>t.split(';').filter(x=>x.trim()).map(x=>{const m=x.trim().split(/\s+/),nu=m[0].length>1,type=m[0][0],c=teinte(m[1],cs),q=m.slice(2);
  if(type==='p')return {type,nu,c,pts:q.map(z=>z.split(',').map(Number))};
  if(type==='l')return {type,nu,c,w:+q[0],pts:q.slice(1).map(z=>z.split(',').map(Number))};
  return {type,nu,c,n:q.map(Number)}});
const f2=v=>+v.toFixed(2);
// SVG : z unités par case, décalage en unités
function svg(t,cs,z=4,ox=0,oy=0,trait=3){
  const X=v=>f2(v*z+ox),Y=v=>f2(v*z+oy);
  return lire(t,cs).map(f=>{
    const st=f.nu?`fill="${f.c}"`:`fill="${f.c}" stroke="${O}" stroke-width="${trait}" stroke-linejoin="round"`,n=f.n;
    if(f.type==='e')return `<ellipse cx="${X(n[0])}" cy="${Y(n[1])}" rx="${f2(n[2]*z)}" ry="${f2(n[3]*z)}" ${st}/>`;
    if(f.type==='r')return `<rect x="${X(n[0])}" y="${Y(n[1])}" width="${f2(n[2]*z)}" height="${f2(n[3]*z)}" rx="${f2((n[4]||0)*z)}" ${st}/>`;
    if(f.type==='p')return `<path d="M${f.pts.map(p=>X(p[0])+' '+Y(p[1])).join('L')}z" ${st}/>`;
    const d=f.type==='c'?null:'M'+f.pts.map(p=>X(p[0])+' '+Y(p[1])).join('L'),w=(f.type==='c'?n[3]:f.w)*z;
    const un=(c,e)=>f.type==='c'?`<circle cx="${X(n[0])}" cy="${Y(n[1])}" r="${f2(n[2]*z)}" fill="none" stroke="${c}" stroke-width="${f2(e)}"/>`:`<path d="${d}" fill="none" stroke="${c}" stroke-width="${f2(e)}" stroke-linecap="round" stroke-linejoin="round"/>`;
    return (f.nu?'':un(O,w+trait*1.6))+un(f.c,Math.max(w,1.6));
  }).join('');
}
// Pixel art : colore les cases dont le centre est dans la forme
function pixels(t,cs,pose,L,H,ox=0,oy=0){
  for(const f of lire(t,cs)){const n=f.n;
    const seg=(x,y,a,b)=>{const u=b[0]-a[0],v=b[1]-a[1],q=u*u+v*v,s=q?Math.max(0,Math.min(1,((x-a[0])*u+(y-a[1])*v)/q)):0;return Math.hypot(x-a[0]-s*u,y-a[1]-s*v)};
    // cadre de la forme : inutile de tester toute la grille
    let x0,x1,y0,y1;if(f.type==='e'){const a=Math.max(n[2],.51),b=Math.max(n[3],.51);[x0,x1,y0,y1]=[n[0]-a,n[0]+a,n[1]-b,n[1]+b]}
    else if(f.type==='r')[x0,x1,y0,y1]=[n[0],n[0]+Math.max(n[2],1),n[1],n[1]+Math.max(n[3],1)];
    else if(f.type==='c'){const a=n[2]+Math.max(n[3]/2,.55);[x0,x1,y0,y1]=[n[0]-a,n[0]+a,n[1]-a,n[1]+a]}
    else{const m=f.type==='l'?Math.max(f.w/2,.5):0,X=f.pts.map(p=>p[0]),Y=f.pts.map(p=>p[1]);[x0,x1,y0,y1]=[Math.min(...X)-m,Math.max(...X)+m,Math.min(...Y)-m,Math.max(...Y)+m]}
    const i0=Math.max(0,Math.floor(x0+ox)-1),i1=Math.min(L,Math.ceil(x1+ox)+1),j0=Math.max(0,Math.floor(y0+oy)-1),j1=Math.min(H,Math.ceil(y1+oy)+1);
    for(let j=j0;j<j1;j++)for(let i=i0;i<i1;i++){const x=i+.5-ox,y=j+.5-oy;let d;
      if(f.type==='e')d=((x-n[0])/Math.max(n[2],.51))**2+((y-n[1])/Math.max(n[3],.51))**2<=1;
      else if(f.type==='r'){d=x>=n[0]&&x<n[0]+Math.max(n[2],1)&&y>=n[1]&&y<n[1]+Math.max(n[3],1);if(d&&n[4]>=.8){const ex=Math.min(x-n[0],n[0]+n[2]-x),ey=Math.min(y-n[1],n[1]+n[3]-y);if(ex<n[4]&&ey<n[4]&&Math.hypot(n[4]-ex,n[4]-ey)>n[4])d=false}}
      else if(f.type==='c')d=Math.abs(Math.hypot(x-n[0],y-n[1])-n[2])<=Math.max(n[3]/2,.55);
      else if(f.type==='l'){d=false;for(let k=1;k<f.pts.length&&!d;k++)d=seg(x,y,f.pts[k-1],f.pts[k])<=Math.max(f.w/2,.5)}
      else{d=false;for(let a=0,b=f.pts.length-1;a<f.pts.length;b=a++){const [xa,ya]=f.pts[a],[xb,yb]=f.pts[b];if(ya>y!==yb>y&&x<(xb-xa)*(y-ya)/(yb-ya)+xa)d=!d}}
      if(d)pose(i,j,f.c)}
  }
}
return {svg,pixels,nuance,O};
})();
if(typeof module!=='undefined')module.exports=FORMES;
