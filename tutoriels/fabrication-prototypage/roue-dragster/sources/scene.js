import * as T from 'three';
import {STLLoader} from 'three/examples/jsm/loaders/STLLoader.js';
T.Object3D.DEFAULT_UP.set(0,0,1);
const L=new STLLoader(),C={vert:0x7fb3b0,jaune:0xf0b429,jante:0xf2efe6,pneu:0xd8412f,metal:0xb9bec5,or:0xd1b26a,gris:0xdfe6ea,orange:0xe07a1f};
const load=async n=>{const g=L.parse(await (await fetch(n+'.stl')).arrayBuffer());return g};
function mesh(g,c,o={}){const m=new T.Mesh(g,new T.MeshStandardMaterial({color:c,roughness:.65,flatShading:o.flat??true,transparent:!!o.op,opacity:o.op||1,side:2}));m.castShadow=!o.op;m.receiveShadow=true;
 if(o.edge!==false){m.add(new T.LineSegments(new T.EdgesGeometry(g,28),new T.LineBasicMaterial({color:0x33302e,transparent:true,opacity:.55})))}
 if(o.p)m.position.set(...o.p);if(o.r)m.rotation.set(...o.r);return m}
const cyl=(r,z0,z1,x=0,y=0,r2=r)=>{const g=new T.CylinderGeometry(r2,r,z1-z0,48);g.rotateX(Math.PI/2);g.translate(x,y,(z0+z1)/2);return g};
const lathe=p=>{const g=new T.LatheGeometry(p.map(a=>new T.Vector2(...a)),128);g.rotateX(Math.PI/2);return g};
function motor(x=0,y=0,z=0){const G=new T.Group(),bx=(z0,z1)=>{const g=new T.BoxGeometry(12,10,z1-z0);g.translate(0,0,(z0+z1)/2);return g};
 G.add(mesh(bx(-9,0),C.or));G.add(mesh(bx(-24,-9),C.metal));
 const s=new T.Shape(),a=Math.asin(1/1.5);s.absarc(0,0,1.5,Math.PI-a,2*Math.PI+a,false);s.closePath();
 G.add(mesh(new T.ExtrudeGeometry(s,{depth:9,bevelEnabled:false,curveSegments:40}),0x8d939b));G.position.set(x,y,z);return G}
function arrow(a,b,c=0x006896){const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A),l=d.length();d.normalize();const G=new T.Group(),q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d),mt=new T.MeshBasicMaterial({color:c});
 const h=4,s=new T.Mesh(new T.CylinderGeometry(.7,.7,l-h,16),mt),k=new T.Mesh(new T.ConeGeometry(2,h,24),mt);s.position.y=(l-h)/2;k.position.y=l-h/2;G.add(s,k);G.quaternion.copy(q);G.position.copy(A);return G}
const flip={r:[Math.PI,0,0]};
window.draw=async(name)=>{
 const S=new T.Scene();S.background=new T.Color(0xfafafa);const G=new T.Group();S.add(G);let lab=[],floor=null,dir=[.75,-1,.75],zoom=1;
 const jante=await load('jante-jeu-0-10'),pneu=await load('pneu-tpu'),cup=await load('moule-coupelle'),lid=await load('moule-couvercle');
 const sil=h=>lathe([[18.02,0],[18.02,-.8],[20.2,-.8],[21,0],[21,h],[18.02,h],[18.02,0]]);
 if(name=='cale'){const c=await load('cale-essai-axe');G.add(mesh(c,C.jaune),motor(-7,3.5,-12));G.add(arrow([-24,3.5,-30],[-24,3.5,-12]));lab=[['Méplat vers les chiffres opposés',[0,0,0]]].slice(1);lab=[["Cale d'essai",[30,9,8],70,-50],['Axe du moteur',[-6,2.2,-8.5],190,40]];dir=[.35,-1,.62]}
 if(name=='pieces'){G.add(mesh(jante,C.jante,{p:[0,0,0]}),mesh(cup,C.vert,{p:[52,0,4]}),mesh(lid,C.vert,{p:[-62,0,0]}));floor=0;lab=[['Couvercle',[-62,-25,2],-20,75],['Jante',[0,-18,3],10,85],['Coupelle',[52,-25,4],30,75]];dir=[.15,-1,.95]}
 if(name=='pose'){G.add(mesh(cup,C.vert),mesh(lathe([[18.1,-.8],[20.2,-.8],[20.9,0],[20.9,1.4],[18.1,1.4],[18.1,-.8]]),C.pneu,{flat:false}),mesh(jante,C.jante,{p:[0,0,24]}));G.add(arrow([31,0,30],[31,0,14]));floor=-4;lab=[['Jante, côté plat en bas',[-12,-13,28],-150,-60],['Cordon de silicone',[-19.6,-1,1.4],-150,40],['Coupelle',[18,-17,2],110,70]];dir=[.35,-1,.95]}
 if(name=='coulee'){G.add(mesh(cup,C.vert),mesh(jante,C.jante),mesh(sil(6.6),C.pneu,{flat:false}));G.userData.sy=1;const x=19.5*Math.cos(-.5),y=19.5*Math.sin(-.5);G.add(mesh(cyl(.9,7,20,x,y),C.gris),mesh(cyl(9,20,58,x,y),C.pneu,{op:.85}),mesh(cyl(9.3,58,64,x,y),C.gris),mesh(cyl(2.5,64,80,x,y),C.gris),mesh(cyl(9,80,82,x,y),C.gris));floor=-4;lab=[['Seringue sans aiguille',[x-8,y,45],-190,-20],['Silicone dans la gorge',[-13.8,-13.8,6.6],-150,80],['Jante',[-15.5,-4,8.4],-170,-30]];dir=[.2,-1,1]}
 if(name=='coupe'){for(const[n,c]of[['moule-coupelle',C.vert],['moule-couvercle',0x5f9a97],['jante-jeu-0-10',C.jante],['pneu-tpu',C.pneu]])G.add(mesh(await load(n+'-coupe'),c));lab=[['Couvercle',[-16,0,11],-90,-85],['Pneu en silicone',[19.6,0,5],140,-70],['Jante',[2.9,0,6],20,-125],['Coupelle',[22,0,-2],110,75]];dir=[.12,-1,.42]}
 if(name=='demoulage'){G.add(mesh(cup,C.vert),mesh(jante,C.jante,{p:[0,0,22]}),mesh(pneu,C.pneu,{p:[0,0,22]}),mesh(lid,C.vert,{r:[Math.PI,0,0],p:[0,0,52]}));for(let i=0;i<6;i++){const a=(30+60*i)*Math.PI/180;G.add(mesh(cyl(.9,31.2,33.7,19.1*Math.cos(a),19.1*Math.sin(a)),C.pneu))}
  G.add(arrow([0,-26,-32],[0,-26,-16]));lab=[['Couvercle',[-20,-14,50],-120,-30],['Picots à couper',[16.5,-9.5,33],180,20],['Pousse par le trou du fond',[0,-26,-26],220,0]];dir=[.3,-1,.55]}
 if(name=='montage'){const W=new T.Group();W.add(mesh(jante,C.jante),mesh(pneu,C.pneu),motor(0,0,-20));W.rotation.set(0,Math.PI/2,0);G.add(W);G.add(arrow([-28,-16,-16],[-12,-16,-16]));
  lab=[['Méplat de l’axe',[-15,1,0],-40,-130],['Moteur',[-38,0,5],-40,-80]];dir=[-.75,-1,.45]}
 if(name=='ecart'){const W=new T.Group();W.add(mesh(jante,C.jante),mesh(pneu,C.pneu),motor(0,0,-1.8));W.rotation.set(0,Math.PI/2,0);G.add(W);lab=[['Environ 1 mm',[-1.3,-5,0],-150,-190],['Côté biseauté',[0,-9,-6],-190,120]].slice(0,1);dir=[-.02,-1,.05]}
 const W=900,H=620;G.updateWorldMatrix(true,true);const c=new T.Box3().setFromObject(G).getCenter(new T.Vector3());
 const cam=new T.OrthographicCamera(-1,1,1,-1,-500,1000);cam.up.set(0,0,1);cam.position.copy(c).add(new T.Vector3(...dir).normalize().multiplyScalar(200));cam.lookAt(c);cam.updateMatrixWorld();
 let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;G.traverse(o=>{if(!o.isMesh)return;const p=o.geometry.attributes.position,v=new T.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld).applyMatrix4(cam.matrixWorldInverse);x0=Math.min(x0,v.x);x1=Math.max(x1,v.x);y0=Math.min(y0,v.y);y1=Math.max(y1,v.y)}});
 cam.position.add(new T.Vector3((x0+x1)/2,(y0+y1)/2,0).applyQuaternion(cam.quaternion));cam.updateMatrixWorld();
 if(G.userData.sy)G.traverse(o=>{if(o.isMesh&&o.geometry.type=='CylinderGeometry')o.castShadow=false});
 const h=Math.max((y1-y0)/2,(x1-x0)/2*H/W)*1.14;cam.top=h;cam.bottom=-h;cam.left=-h*W/H;cam.right=h*W/H;cam.updateProjectionMatrix();
 S.add(new T.HemisphereLight(0xffffff,0xb9b2ab,2.1));const l=new T.DirectionalLight(0xffffff,2.2);l.position.copy(c).add(new T.Vector3(-70,-90,160));l.target.position.copy(c);l.castShadow=true;l.shadow.mapSize.set(4096,4096);Object.assign(l.shadow.camera,{left:-110,right:110,top:110,bottom:-110,far:500});l.shadow.normalBias=.15;l.shadow.bias=-.0005;S.add(l,l.target);
 if(floor!==null){const f=new T.Mesh(new T.PlaneGeometry(2000,2000),new T.ShadowMaterial({opacity:.16}));f.position.z=floor-.05;f.receiveShadow=true;S.add(f)}
 document.body.innerHTML='';const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setPixelRatio(2);R.setSize(W,H);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;document.body.append(R.domElement);R.render(S,cam);
 let s='',t='';for(const[x,p,dx,dy]of lab){const v=new T.Vector3(...p).project(cam),X=(v.x+1)*W/2,Y=(1-v.y)*H/2;const w=x.length*14.5+26;const cx=Math.min(W-w/2-8,Math.max(w/2+8,X+dx)),cy=Math.min(H-28,Math.max(28,Y+dy));
  s+=`<line x1="${X}" y1="${Y}" x2="${cx}" y2="${cy}" stroke="#4c4143" stroke-width="2"/><circle cx="${X}" cy="${Y}" r="5" fill="#4c4143" stroke="#fff" stroke-width="1.5"/>`;t+=`<rect x="${cx-w/2}" y="${cy-23}" width="${w}" height="46" rx="10" fill="#fff" stroke="#9f8d83" stroke-width="1.5"/><text x="${cx}" y="${cy+10}" text-anchor="middle" font-size="28" font-weight="600" fill="#4c4143">${x}</text>`}
 document.body.insertAdjacentHTML('beforeend',`<svg width="${W}" height="${H}" style="position:absolute;left:0;top:0;font-family:Fira Sans,Arial,sans-serif">${s}${t}</svg>`);return 1};
