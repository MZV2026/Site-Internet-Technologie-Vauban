# notice PDF du support de la barrette HW-871 : python3 notice_ligne5.py (numpy, opencv, playwright avec Chrome)
from build6 import *
import cv2,base64,pathlib
S=11.8
def mesh(P,f): A,T=tomesh(solve(P));return f(A)[T]
def bx(x0,x1,y0,y1,z0,z1): A,T=tomesh(prism(box(x0,x1,y0,y1),z0,z1,'z'));return A[T]
def cy(x,y,r,z0,z1,n=40): A,T=tomesh(prism(circ(x,y,r,n),z0,z1,'z'));return A[T]
def cyy(x,z,r,y0,y1,n=40): t=cy(x,z,r,y0,y1,n);return np.stack([t[...,0],t[...,2],t[...,1]],-1)[:,::-1]
# x, y avant, z haut (0 = haut de l'equerre)
zc=-(S+6.2)
def sc(e,chassis=True):
    L=[]
    pl=[('+','z',box(-55,55,-45,0),0,3)]+[('-','z',circ(g*25,-8,1.6,32),-1,4) for g in(1,-1)]
    if chassis:L.append((mesh(pl,lambda A:A)+[0,0,26*e],(217,189,148)))
    L.append((mesh(E,lambda A:np.c_[A[:,0],5-A[:,2],A[:,1]])[:,::1],(47,127,193)))
    L.append((mesh(B,lambda A:np.c_[A[:,0],A[:,2]+5,A[:,1]+zc])+[0,24*e,-6*e],(240,140,40)))
    d=np.array([0,24*e,-24*e]);C=[('+','z',box(-48,48,YB,YB+20),zc-1.8,zc)]
    for g in(1,-1):
        C.append(('-','z',box(g*32.5-8.5,g*32.5+8.5,YB+2,YB+6),zc-3,zc+1));C+=[('-','z',circ(g*32.5+k*8.5,YB+4,2,32),zc-3,zc+1) for k in(1,-1)]
    L.append((mesh(C,lambda A:A)+d,(36,95,165)))
    for c in(4.2,24,48,72,91.8): L.append((bx(c-51,c-45,YB+9.5,YB+19.7,zc-7.8,zc-1.8)+d,(45,48,54)))
    L.append((bx(-9,9,YB-1,YB+2.5,zc+.3,zc+2.9)+d,(25,25,28)))
    if e==0:L.append((bx(-9,9,YB-15,YB-1,zc+.3,zc+2.9),(60,62,66)))                       # fiches des fils
    L.append((bx(8,16.5,YB+11.5,YB+17,zc,zc+1.5)+d,(30,31,34)))                            # composants du dos
    L.append((bx(14.6,19.2,YB+2,YB+5.2,zc,zc+2)+d,(235,160,40)))
    for c in(4,24,48,72.5,92.5): L.append((bx(c-49.4,c-46.6,YB+7.5,YB+8.9,zc,zc+.8)+d,(240,240,225)))
    for c in(4.2,24,48,72,91.8):
        for yy,col in((YB+16.9,(92,127,214)),(YB+12.3,(20,20,22))): L.append((cy(c-48,yy,1.7,zc-8.6,zc-7.8)+d,col))
    gr=(175,182,188)
    for g in(1,-1):
        L+= [(cy(g*25,-8,2.8,3,6)+[0,0,44*e-(0 if chassis else 3)],gr),(cy(g*25,-8,1.5,-7,3)+[0,0,44*e-(0 if chassis else 3)],gr),(cy(g*25,-8,3.2,-5.4,-3,6)-[0,0,8*e],gr)]
        L+= [(cy(g*32.5,YB+4,2.8,zc-4.8,zc-1.8)+d-[0,0,14*e],gr),(cy(g*32.5,YB+4,1.5,zc-1.8,zc+8)+d-[0,0,14*e],gr),(cy(g*32.5,YB+4,3.2,zc+3,zc+5.4,6)+[0,24*e,8*e],gr)]
        L+= [(cyy(g*24,-S,2.8,8.5,11.5)+[0,48*e,-6*e],gr),(cyy(g*24,-S,1.5,.5,8.5)+[0,48*e,-6*e],gr),(cyy(g*24,-S,3.1,.2,2.6,6)+[0,0,-19*e],gr)]
    return L
def rendu(L,az,el,W,H,k,c):
    a,b=np.radians(az),np.radians(el);r=np.array([-np.cos(a),np.sin(a),0.]);v=np.array([np.sin(a)*np.cos(b),np.cos(a)*np.cos(b),np.sin(b)]);u=np.cross(v,r)
    if u[2]<0:u=-u
    LU=.5*v+.8*u-.3*r;LU/=np.linalg.norm(LU);ss=2;W*=ss;H*=ss;k*=ss;Z=np.full((H,W),-1e9);I=np.full((H,W,3),255.);ID=np.zeros((H,W),int)
    for idx,(T,col) in enumerate(L,1):
        for t in T:
            n=np.cross(t[1]-t[0],t[2]-t[0]);l=np.linalg.norm(n)
            if l<1e-9:continue
            n/=l; n=n if n@v>0 else -n
            p=np.c_[(t-c)@r*k+W/2,H/2-(t-c)@u*k];z=t@v;x0,y0=np.maximum(np.floor(p.min(0)).astype(int),0);x1,y1=np.minimum(np.ceil(p.max(0)).astype(int)+1,[W,H])
            if x1<=x0 or y1<=y0:continue
            X,Y=np.meshgrid(np.arange(x0,x1)+.5,np.arange(y0,y1)+.5);D=(p[1,0]-p[0,0])*(p[2,1]-p[0,1])-(p[2,0]-p[0,0])*(p[1,1]-p[0,1])
            if abs(D)<1e-9:continue
            s=((X-p[0,0])*(p[2,1]-p[0,1])-(Y-p[0,1])*(p[2,0]-p[0,0]))/D;q=((p[1,0]-p[0,0])*(Y-p[0,1])-(p[1,1]-p[0,1])*(X-p[0,0]))/D
            zz=z[0]+s*(z[1]-z[0])+q*(z[2]-z[0]);m=(s>=-1e-6)&(q>=-1e-6)&(s+q<=1+1e-6)&(zz>Z[y0:y1,x0:x1])
            li=.42+.58*max(0,n@LU);Z[y0:y1,x0:x1][m]=zz[m];I[y0:y1,x0:x1][m]=np.array(col)*li;ID[y0:y1,x0:x1][m]=idx
    e=np.zeros((H,W),bool)
    for ax in(0,1): e|=(np.abs(np.diff(Z,axis=ax,append=0))>1.2)|(np.diff(ID,axis=ax,append=0)!=0)
    I[e&(ID>0)]*=.45
    P=lambda q:((np.subtract(q,c)@r*k+W/2)/ss,(H/2-np.subtract(q,c)@u*k)/ss)
    return P,cv2.resize(I.clip(0,255).astype('uint8'),(W//ss,H//ss),interpolation=cv2.INTER_AREA)

def figure(L,az,el,W,H,k,c,etiq,larg):   # etiq : (texte sur 1 ou 2 lignes, point 3D, position du cadre, couleur) ; texte de 9 points a l'impression
    P,I=rendu(L,az,el,W,H,k,np.array(c));ok,j=cv2.imencode('.png',I[...,::-1]);h='';f=3.2*W/larg
    for t,p,(x,y),col in etiq:
        l=t.split('|');w=max(map(len,l))*f*.54+f;hh=1.25*f*len(l)+.5*f;a,b=P(p)
        h+=f'<path d="M{x} {y}L{a:.1f} {b:.1f}" stroke="#333" stroke-width="1.2"/><circle cx="{a:.1f}" cy="{b:.1f}" r="3" fill="#333"/>'
        h+=f'<rect x="{x-w/2:.1f}" y="{y-hh/2:.1f}" width="{w:.1f}" height="{hh:.1f}" rx="5" fill="#fff" stroke="{col}" stroke-width="1.8"/>'+''.join(f'<text x="{x}" y="{y-hh/2+f*(1.15+1.25*i):.1f}" text-anchor="middle">{q}</text>' for i,q in enumerate(l))
    return f'<svg viewBox="0 0 {W} {H}" style="width:{larg}mm;display:block;margin:0 auto" font-family="Fira Sans" font-size="{f:.1f}" font-weight="600" fill="#222"><image href="data:image/png;base64,{base64.b64encode(j).decode()}" width="{W}" height="{H}"/>{h}</svg>'
B_,O_,G_,C_='#1f6fae','#e07b00','#6a605a','#245fa5'
F1=figure(sc(0),32,24,620,470,4.5,[0,-6,-9],[('châssis',(30,-38,3),(90,60),G_),('équerre',(26,5,-3),(80,270),B_),('porte-capteurs',(-30,7.5,zc+12),(500,80),O_),('carte',(-20,YB+19,zc),(520,420),C_),('vis de réglage',(24,11.5,-S),(125,430),G_)],95)
F2=figure(sc(1),32,24,960,900,6.1,[0,14,-6],[('2 vis M3 × 10|(châssis)',(-25,-8,48),(810,70),G_),('châssis : 2 trous Ø 3,2|à 50 mm d\'écart',(45,-20,29),(150,90),G_),('2 écrous|(châssis)',(25,-8,-12.5),(90,350),G_),('équerre',(-20,5,-10),(800,310),B_),('porte-capteurs',(-20,32.5,zc+5),(830,400),O_),('2 écrous (réglage)|par le bas',(24,1.4,-S-19),(110,680),G_),('2 vis M3 × 8|(réglage)',(-24,59.5,-S-6),(860,575),G_),('2 écrous|(carte)',(32.5,YB+28,zc+12),(100,540),G_),('carte HW-871,|capteurs dessous',(-47,YB+40,zc-24),(830,760),C_),('2 vis M3 × 10 (carte),|tête côté capteurs',(32.5,YB+28,zc-41),(170,845),G_)],160)
F3=figure(sc(0,False),208,-10,800,470,6.6,[0,2,-13],[('rainure et écrou|de réglage',(-24,.2,-S),(110,60),B_),('fils',(0,YB-14.8,zc+1.6),(400,50),G_),('vis de la carte',(32.5,YB+4,zc-4.8),(690,440),G_),('5 capteurs, vers le sol',(0,YB+14.6,zc-8.6),(360,440),C_),('porte-capteurs',(36,5,zc+11),(690,60),O_)],128)
CSS='@page{size:A4;margin:14mm 15mm}*{box-sizing:border-box}body{font:11.5pt/1.45 "Fira Sans",Arial,sans-serif;color:#2f2826;margin:0}h1{font-size:22pt;margin:0 0 1mm;color:#3c3432}h2{font-size:14pt;margin:5mm 0 2mm;color:#006896}.s{color:#6a605a;margin:0 0 4mm}.p{page-break-after:always}td{border-bottom:.3mm solid #d9cec5;padding:1.5mm 2mm}table{border-collapse:collapse;width:100%}ol{margin:0;padding-left:7mm}li{margin:0 0 1.8mm}.n{background:#fff1e3;border-left:1.2mm solid #f57c00;padding:2.5mm 4mm;margin:4mm 0 0}.deux{display:grid;grid-template-columns:95mm 1fr;gap:5mm;align-items:center}.deux h2{margin-top:0}footer{color:#6a605a;font-size:9pt;margin-top:4mm}'
PI=[('1','équerre imprimée (bleue)'),('1','porte-capteurs imprimé (orange)'),('1','barrette HW-871, 5 capteurs'),('2','vis M3 × 8 : réglage'),('4','vis M3 × 10 : carte et châssis'),('6','écrous M3')]
H=f"""<!doctype html><html lang="fr"><meta charset="utf-8"><title>Assemblage du support : barrette 5 capteurs de ligne HW-871</title><style>{CSS}</style>
<section class="p"><h1>Assemblage du support</h1><p class="s">Support réglable pour barrette 5 capteurs de ligne (HW-871)</p>
<div class="deux"><div>{F1}</div><div><h2>Il te faut</h2><table>{''.join(f'<tr><td><b>{a}</b></td><td>{b}</td></tr>' for a,b in PI)}</table></div></div>
<h2>Les pièces dans l'ordre</h2>{F2}</section>
<h2 style="margin-top:0">Montage</h2><ol>
<li><b>Fixe la carte</b> sous le porte-capteurs avec 2 vis M3 × 10 : tête du côté des capteurs, écrou sur la patte. Les capteurs regardent vers le sol, les broches vers le robot. Centre la carte avant de serrer.</li>
<li><b>Glisse un écrou</b> dans chaque rainure de l'équerre, par le bas.</li>
<li><b>Pose le porte-capteurs</b> devant l'équerre. Mets les 2 vis M3 × 8 à travers les fentes, sans serrer à fond.</li>
<li><b>Visse l'équerre</b> au châssis avec 2 vis M3 × 10 et 2 écrous (châssis de 3 mm). Elle va sous le châssis, ou dessus si le robot est trop bas.</li>
<li><b>Branche les fils</b> en passant au milieu, entre les deux jambes de l'équerre. Suis les noms imprimés sur la carte : GND, 5V, OUT1 à OUT5.</li></ol>
{F3}
<h2>Réglage de la hauteur</h2><ol>
<li>Pose le robot sur ses roues, sur une table bien plate.</li>
<li>Glisse une cale de <b>3 mm</b> sous les capteurs, par exemple une chute de châssis.</li>
<li>Fais descendre le porte-capteurs jusqu'à la cale, bien droit, puis serre les 2 vis de réglage.</li>
<li>Retire la cale et essaie sur la ligne. Si les voyants de la carte ne distinguent pas bien le noir du blanc, change un peu la hauteur.</li></ol>
<div class="n"><b>Vérifie :</b> rien ne frotte le sol, la roue folle tourne librement et le robot reste dans la longueur maximale du règlement (le support ajoute environ 28 mm à l'avant).</div>
<footer>VAUBAN · Espace Technologie. Dans VauMaker, sélectionne le support : la fiche donne le réglage calculé pour ton robot.</footer></html>"""
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=b.new_page();pg.set_content(H);pg.evaluate('document.fonts.ready');pg.pdf(path=str(pathlib.Path(__file__).resolve().parents[1]/'assemblage-support-5-capteurs.pdf'),prefer_css_page_size=True,print_background=True);b.close()
