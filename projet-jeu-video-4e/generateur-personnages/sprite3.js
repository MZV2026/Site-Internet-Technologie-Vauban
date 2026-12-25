// Fabrique un fichier .sprite3 (archive zip sans compression) à partir d'une liste de costumes.
const SPRITE3=(()=>{
const utf=s=>new TextEncoder().encode(s);
function md5(b){const K=[],S=[7,12,17,22,5,9,14,20,4,11,16,23,6,10,15,21];for(let i=0;i<64;i++)K[i]=Math.floor(Math.abs(Math.sin(i+1))*4294967296)|0;
  const n=((b.length+8>>6)+1)*64,m=new Uint8Array(n);m.set(b);m[b.length]=128;const d=new DataView(m.buffer);d.setUint32(n-8,b.length*8>>>0,true);d.setUint32(n-4,Math.floor(b.length/536870912),true);
  let h=[0x67452301,0xefcdab89|0,0x98badcfe|0,0x10325476];
  for(let o=0;o<n;o+=64){let [A,B,C,D]=h;for(let i=0;i<64;i++){let f,g;if(i<16){f=B&C|~B&D;g=i}else if(i<32){f=D&B|~D&C;g=(5*i+1)%16}else if(i<48){f=B^C^D;g=(3*i+5)%16}else{f=C^(B|~D);g=7*i%16}
    f=f+A+K[i]+d.getInt32(o+g*4,true)|0;A=D;D=C;C=B;const s=S[(i>>4)*4+i%4];B=B+(f<<s|f>>>32-s)|0}h=[h[0]+A|0,h[1]+B|0,h[2]+C|0,h[3]+D|0]}
  const r=new DataView(new ArrayBuffer(16));h.forEach((x,i)=>r.setInt32(i*4,x,true));return [...new Uint8Array(r.buffer)].map(x=>x.toString(16).padStart(2,'0')).join('')}
const T=Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?0xedb88320^n>>>1:n>>>1;return n>>>0});
const crc=b=>{let c=0xffffffff;for(const x of b)c=T[(c^x)&255]^c>>>8;return (c^0xffffffff)>>>0};
function zip(fs){const morceaux=[],centre=[];let pos=0;
  for(const [nom,b] of fs){const n=utf(nom),c=crc(b),t=(sig,x)=>{const d=new DataView(new ArrayBuffer(x?46:30));let o=0;const u4=v=>{d.setUint32(o,v,true);o+=4},u2=v=>{d.setUint16(o,v,true);o+=2};
      u4(sig);if(x)u2(20);u2(20);u2(0x800);u2(0);u2(0);u2(0x5a21);u4(c);u4(b.length);u4(b.length);u2(n.length);u2(0);if(x){u2(0);u2(0);u2(0);u4(0);u4(pos)}return new Uint8Array(d.buffer)};
    const l=t(0x04034b50);centre.push(t(0x02014b50,1),n);morceaux.push(l,n,b);pos+=l.length+n.length+b.length}
  const tc=centre.reduce((a,x)=>a+x.length,0),f=new DataView(new ArrayBuffer(22));f.setUint32(0,0x06054b50,true);f.setUint16(8,fs.length,true);f.setUint16(10,fs.length,true);f.setUint32(12,tc,true);f.setUint32(16,pos,true);
  const tout=[...morceaux,...centre,new Uint8Array(f.buffer)],r=new Uint8Array(tout.reduce((a,x)=>a+x.length,0));let o=0;for(const x of tout){r.set(x,o);o+=x.length}return r}
// costumes : [{nom, octets, format:'svg'|'png', resolution, cx, cy}]
function creer(nom,taille,costumes){
  const fichiers=new Map(),liste=costumes.map(c=>{const id=md5(c.octets),f=id+'.'+c.format;fichiers.set(f,c.octets);return {name:c.nom,bitmapResolution:c.resolution,dataFormat:c.format,assetId:id,md5ext:f,rotationCenterX:c.cx,rotationCenterY:c.cy}});
  const j={isStage:false,name:nom,variables:{},lists:{},broadcasts:{},blocks:{},comments:{},currentCostume:0,costumes:liste,sounds:[],volume:100,visible:true,x:0,y:0,size:taille,direction:90,draggable:false,rotationStyle:"don't rotate"};
  return zip([['sprite.json',utf(JSON.stringify(j))],...fichiers]);
}
return {creer,md5,utf,zip};
})();
if(typeof module!=='undefined')module.exports=SPRITE3;
