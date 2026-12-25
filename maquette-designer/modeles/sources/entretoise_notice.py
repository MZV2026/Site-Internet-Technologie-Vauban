# Notice d'assemblage de l'entretoise : python3 entretoise_notice.py (cadquery, vtk, Pillow, playwright) -> ../assemblage-entretoise-driver.pdf
import io,os,tempfile,base64,vtk,numpy as np
from PIL import Image,ImageDraw,ImageFont
from entretoise_driver import DY2,DR2,p,box,cyl,H,HB,T,SH,DR,DX,DY,X0,Y0,X1,Y1,cq
tmp=tempfile.mkdtemp(); G=11.5   # G : ecart Uno - shield (approche)
def U(*a):
    r=a[0]
    for b in a[1:]: r=r.union(b)
    return r
CO={'orange':(1,.55,.1),'noir':(.13,.13,.15),'blanc':(.95,.94,.9),'bleu':(.16,.36,.82),'pcb':(.05,.36,.62),'uno':(.0,.45,.5),'vert':(.45,.75,.38),'alu':(.78,.79,.82),'puce':(.2,.2,.22),'or':(.85,.68,.25),'acier':(.62,.65,.7),'led':(.3,.8,.35),'rouge':(.85,.2,.15)}
M=[]
def add(et,c,s): M.append((et,c,s))
# Arduino Uno
z=-1.6-G
u=box(0,0,z-1.6,68.58,53.34,z)
for x,y in SH+[(13.97,2.54)]: u=u.cut(cyl(x,y,z-3,3.2,5))
add('uno','uno',u); add('uno','alu',box(-6.2,31.8,z,10,43.9,z+10.8)); add('uno','puce',box(-1.8,3.2,z,12.4,12.2,z+10.8))
add('uno','puce',U(box(18,49.5,z,43,52.1,z+8.5),box(44.5,49.5,z,64.5,52.1,z+8.5),box(27,1.3,z,47,3.8,z+8.5),box(49.8,1.3,z,64.8,3.8,z+8.5),box(28,17,z,63.5,24.5,z+4)))
# shield
s=box(0,0,-1.6,68.58,53.34,0)
s=s.cut(cq.Workplane('XY').polyline([(66.04,0),(66.04,2.54),(68.58,5.08),(80,5.08),(80,-5),(66.04,-5)]).close().extrude(6).translate((0,0,-3))).cut(cq.Workplane('XY').polyline([(66.04,60),(66.04,40.4),(68.58,37.85),(80,37.85),(80,60)]).close().extrude(6).translate((0,0,-3)))
for x,y in SH: s=s.cut(cyl(x,y,-2,3.2,3))
add('shield','noir',s)
cv=None;pins=None
for cx in(18.415,30.48,42.545,54.61):
    for cy in(15.24,29.21,43.18):
        c=box(cx-2.2,cy-5,0,cx+2.8,cy+5,8).cut(box(cx-1.3,cy-4.1,1.5,cx+1.9,cy+4.1,9)).cut(box(cx+1,cy-2.2,3,cx+3,cy+2.2,9)); cv=c if cv is None else cv.union(c)
        for k in(-3,-1,1,3): q=box(cx-.1,cy+k-.3,0,cx+.5,cy+k+.3,6); pins=q if pins is None else pins.union(q)
for cy in(13.335,24.765,36.195,47.625): cv=cv.union(box(3.03,cy-5,0,11,cy+5,7.5).cut(box(2,cy-4.1,1.2,9.5,cy+4.1,6.3)).cut(box(2,cy-2.2,4,7,cy+2.2,9)))
add('shield','blanc',cv); add('shield','or',pins)
def hd(x0,x1,y,n):
    h=box(x0,y-1.27,0,x1,y+1.27,HB)
    for i in range(n): xx=x0+1.27+(x1-x0-2.54)*i/(n-1); h=h.cut(box(xx-.45,y-.45,5,xx+.45,y+.45,HB+1))
    return h
add('shield','bleu',U(hd(17.53,42.93,50.8,10),hd(43.8,64.1,50.8,8),hd(26.67,46.99,2.54,8),hd(49.53,64.77,2.54,6)))
add('shield','alu',box(1.8,0.2,0,10.9,5.5,4)); add('shield','puce',box(12.1,0,0,19.6,3.8,3.8)); add('shield','led',cyl(22.86,2.54,0,3.4,5))
add('shield','or',U(*[box(a-.3,b-.3,0,a+.3,b+.3,8) for a in(63.5,66.04) for b in(25.4,27.94,30.48)]))
# entretoise
add('piece','orange',p)
# driver
z0=H+T; z=z0+1.6
d=box(DX-30,DY-20,z0,DX+30,DY+20,z)
for x,y in DR: d=d.union(cyl(x,y,z0,4.2,1.6))
for x,y in DR: d=d.cut(cyl(x,y,z0-1,2.2,4))
for a,b in[(30,10),(-30,10),(0,20),(-20,-20),(20,-20)]: d=d.cut(cyl(DX+a,DY+b,z0-1,4.4,4))
add('driver','pcb',d)
add('driver','blanc',box(DX-30,DY-6.1,z,DX-21,DY+6.1,z+5.8).cut(box(DX-31,DY-4.5,z+1,DX-23,DY+4.5,z+4.8)).cut(box(DX-31,DY-2.2,z+3,DX-26,DY+2.2,z+7)))
def borne(cx,cy,vert):
    b=box(cx-3.8,cy-3.8,z,cx+3.8,cy+3.8,z+10)
    for k in(-1.75,1.75):
        X,Y=(cx,cy+k) if vert else (cx+k,cy); b=b.cut(cyl(X,Y,z+8,2.8,4))
        b=b.cut(box(cx+2,Y-1.2,z+1.5,cx+5,Y+1.2,z+5)) if vert else b.cut(box(X-1.2,cy+2,z+1.5,X+1.2,cy+5,z+5))
    return b
add('driver','vert',U(borne(DX+22.86,DY-13.2,1),borne(DX+22.86,DY+13.2,1),borne(DX-10.29,DY+13.2,0)))
add('driver','acier',U(*[cyl(x,y,z+7.6,2.6,1) for x,y in[(DX+22.86,DY-11.45),(DX+22.86,DY-14.95),(DX+22.86,DY+11.45),(DX+22.86,DY+14.95),(DX-8.54,DY+13.2),(DX-12.04,DY+13.2)]]))
add('driver','alu',U(*[cyl(DX+5.2,DY+b,z+1,6.3,6.7) for b in(8.636,-9.652,15.748)]))
add('driver','puce',U(*[box(DX+1.9,DY+b-3.3,z,DX+8.5,DY+b+3.3,z+1) for b in(8.636,-9.652,15.748)],box(DX+8,DY-4.1,z,DX+13.6,DY+4.1,z+1.8),box(DX-10.2,DY-2.2,z,DX-3.7,DY+2.2,z+1.1),box(DX+26.9,DY-5.1,z,DX+29.5,DY+5.1,z+2.5),box(DX-3.6,DY+10.2,z,DX-.4,DY+16.6,z+2.3)))
add('driver','or',U(*[box(DX+27.9,DY+k-.3,z,DX+28.5,DY+k+.3,z+8.5) for k in(-3.81,-1.27,1.27,3.81)]))
# visserie M2 x 8
def vis(x,y,z,s): # s=-1 : tete en haut ; +1 : tete en bas
    h=cyl(x,y,z if s<0 else z-1.5,3.8,1.5); t=box(x-.3,y-1.4,z+.9,x+.3,y+1.4,z+2) if s<0 else box(x-.3,y-1.4,z-2,x+.3,y+1.4,z-.9)
    return h.cut(t).union(cyl(x,y,z-8 if s<0 else z,2,8))
add('visd','acier',U(*[vis(x,y,z,-1) for x,y in DR]))
add('viss','acier',U(*[vis(x,y,-1.9,1) for x,y in SH])); add('rond','acier',U(*[cyl(x,y,-1.9,5,.3).cut(cyl(x,y,-3,2.2,3)) for x,y in SH]))
# driver et ses vis dans le sens conseille : borniers des moteurs cote prise USB
M=[(et,c,s_.rotate((DX,DY,0),(DX,DY,1),180).translate((0,DY2-DY,0)) if et in('driver','visd') else s_) for et,c,s_ in M]
F=[]
for i,(et,c,s_) in enumerate(M): f=f'{tmp}/{i}.stl'; cq.exporters.export(s_,f,tolerance=.04,angularTolerance=.2); F.append((et,c,f))
ft=lambda n:ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',n)
def rendu(pos,foc,angle,size,lift={},etiq=(),sauf=(),fs=30):
    ren=vtk.vtkRenderer(); ren.SetBackground(1,1,1)
    for et,c,f in F:
        if et in sauf: continue
        r=vtk.vtkSTLReader(); r.SetFileName(f); r.Update()
        for k in(0,1):
            if k: q=vtk.vtkFeatureEdges(); q.SetInputConnection(r.GetOutputPort()); q.SetFeatureAngle(35); q.ColoringOff()
            else: q=vtk.vtkPolyDataNormals(); q.SetInputConnection(r.GetOutputPort()); q.SplittingOn(); q.SetFeatureAngle(30)
            m=vtk.vtkPolyDataMapper(); m.SetInputConnection(q.GetOutputPort()); m.ScalarVisibilityOff(); a=vtk.vtkActor(); a.SetMapper(m); a.SetPosition(0,0,lift.get(et,0)); P=a.GetProperty()
            if k: P.SetColor(.08,.08,.08); P.SetLineWidth(1.6)
            else: P.SetColor(*CO[c]); P.SetAmbient(.35); P.SetDiffuse(.75)
            ren.AddActor(a)
    w=vtk.vtkRenderWindow(); w.SetOffScreenRendering(1); w.SetMultiSamples(8); w.SetSize(*size); w.AddRenderer(ren)
    c=ren.GetActiveCamera(); c.SetFocalPoint(*foc); c.SetPosition(*pos); c.SetViewUp(0,0,1); c.SetViewAngle(angle); ren.ResetCameraClippingRange(); w.Render()
    g=vtk.vtkWindowToImageFilter(); g.SetInput(w); g.ReadFrontBufferOff(); pw=vtk.vtkPNGWriter(); pw.SetFileName(tmp+'/v.png'); pw.SetInputConnection(g.GetOutputPort()); pw.Write()
    im=Image.open(tmp+'/v.png').convert('RGB'); dr=ImageDraw.Draw(im); fo=ft(fs)
    for t,q,(lx,ly) in etiq:
        ren.SetWorldPoint(*q,1); ren.WorldToDisplay(); X,Y,_=ren.GetDisplayPoint(); Y=size[1]-Y
        b=dr.multiline_textbbox((lx,ly),t,font=fo,anchor='mm',align='center'); m=fs*.4
        dr.line([(lx,ly),(X,Y)],fill=(40,36,34),width=3); dr.ellipse([X-6,Y-6,X+6,Y+6],fill=(40,36,34))
        dr.rounded_rectangle([b[0]-m,b[1]-m,b[2]+m,b[3]+m],10,fill='white',outline=(90,80,75),width=3); dr.multiline_text((lx,ly),t,font=fo,fill=(35,30,28),anchor='mm',align='center')
    o=io.BytesIO(); im.save(o,'JPEG',quality=90); return 'data:image/jpeg;base64,'+base64.b64encode(o.getvalue()).decode()
monte=rendu((-120,-215,150),(33,27,8),22,(1300,1050),etiq=[('driver moteur',(50,22,H+T+1.6),(1080,110)),('entretoise',(50,4,H+2),(1120,800)),('shield Grove',(60,0,-.8),(1010,900)),('Arduino Uno',(30,0,-14),(560,990))],fs=34)
L={'visd':52,'driver':34,'piece':6,'shield':-28,'rond':-58,'viss':-66,'uno':-96}
ecl=rendu((-150,-345,150),(34,27,-31),29.5,(1500,1740),lift=L,etiq=[('5 vis M2 × 8',(DR2[3][0],DR2[3][1],H+T+3+52),(1250,150)),('borniers des moteurs\ncôté prise USB',(DX-26,DY2-13.2,H+T+7+34),(235,330)),('entretoise imprimée',(60,4,H+2+6),(1270,700)),('pied d\'appui (sans vis)',(20,5.6,8+6),(230,840)),('shield Grove',(62,0,-.8-28),(1320,1010)),('3 rondelles M2',(66.04+2,7.62,-2-58),(1330,1130)),('3 vis M2 × 8\npar-dessous',(66.04+1,7.62,-3-66),(1330,1260)),('Arduino Uno',(50,0,-14-96),(1270,1600))],fs=30)
# plan cote : vue de dessus (cadre) et empilement de cote, en mm
def cote(x1,y1,x2,y2,t,dx=0,dy=0):
    v=abs(x1-x2)<.01; mx,my=(x1+x2)/2+dx,(y1+y2)/2+dy
    return f'<line class="c" x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" marker-start="url(#f)" marker-end="url(#f)"/><text x="{mx}" y="{my}" {"transform=%srotate(-90 %s %s)%s"%(chr(34),mx,my,chr(34)) if v else ""}>{t}</text>'
Yf=lambda y:56-y
def top():
    o=f'<rect class="t" x="0" y="{Yf(53.34)}" width="68.58" height="53.34" rx="1.2"/><path class="p" fill-rule="evenodd" d="M{X0+3} {Yf(Y1)}H{X1-3}a3 3 0 0 1 3 3V{Yf(Y0)-3}a3 3 0 0 1 -3 3H{X0+3}a3 3 0 0 1 -3 -3V{Yf(Y1)+3}a3 3 0 0 1 3 -3Z M12.7 {Yf(48.6)}a2.5 2.5 0 0 0 -2.5 2.5V{Yf(9.8)-2.5}a2.5 2.5 0 0 0 2.5 2.5H{DR[0][0]-3.1}V{Yf(DR[0][1])}a3.1 3.1 0 0 1 6.2 0V{Yf(9.8)}H59.8a2.5 2.5 0 0 0 2.5 -2.5V{Yf(48.6)+2.5}a2.5 2.5 0 0 0 -2.5 -2.5H{DR2[0][0]+3.1}V{Yf(DR2[0][1])}a3.1 3.1 0 0 1 -6.2 0V{Yf(48.6)}Z"/><rect class="h" x="62" y="{Yf(DY+5.1)}" width="6" height="10.2"/><rect class="h" x="5.6" y="{Yf(DY2+5.1)}" width="6" height="10.2"/><rect class="h" x="18.5" y="{Yf(9.4)}" width="8.5" height="3.8"/>'
    for x,y in SH: o+=f'<circle class="s" cx="{x}" cy="{Yf(y)}" r="1.6"/>'
    for x,y in DR: o+=f'<circle cx="{x}" cy="{Yf(y)}" r="1" fill="#fff" stroke="#8d8078" stroke-width=".35"/>'
    for x,y in DR2: o+=f'<circle class="d" cx="{x}" cy="{Yf(y)}" r="1.1"/>'
    a=lambda x,y,yy:f'<line class="r" x1="{x}" y1="{Yf(y)}" x2="{x}" y2="{yy}"/>'
    b=lambda x,y,xx:f'<line class="r" x1="{x}" y1="{Yf(y)}" x2="{xx}" y2="{Yf(y)}"/>'
    o+=a(DR2[4][0],DR2[4][1],61)+a(DR2[3][0],DR2[3][1],61)+cote(DR2[4][0],60,DR2[3][0],60,'40',0,-1)
    o+=a(DR2[1][0],DR2[1][1],-3)+a(DR2[2][0],DR2[2][1],-3)+cote(DR2[1][0],-2,DR2[2][0],-2,'60',0,-1)
    o+=b(*DR2[0],-5)+b(*DR2[1],-5)+b(*DR2[4],-5)+cote(-4,Yf(47.8),-4,Yf(37.8),'10',-1)+cote(-4,Yf(37.8),-4,Yf(7.8),'30',-1)
    o+=b(66.04,35.56,75)+b(66.04,7.62,75)+cote(74,Yf(35.56),74,Yf(7.62),'27,94',-1)+b(56.8,50.8,75)+cote(74,Yf(50.8),74,Yf(35.56),'15,24',-1)
    o+=a(SH[0][0],SH[0][1],-9)+a(SH[1][0],SH[1][1],-9)+cote(SH[0][0],-8,SH[1][0],-8,'50,8',0,-1)
    o+=a(X0,30,67)+a(X1,30,67)+cote(X0,66,X1,66,'66,6',0,-1)+b(X1-3,Y1,83)+b(X1-3,Y0,83)+cote(82,Yf(Y1),82,Yf(Y0),'49,8',-1)
    return f'<svg viewBox="-11 -13 98 82" style="width:114mm"><defs><marker id="f" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 1.5 9 5 0 8.5Z" fill="#2f2826"/></marker></defs>{o}</svg>'
def cot():
    zz=lambda z:36-z
    R=lambda c,x0,z0,x1,z1:f'<rect fill="{c}" stroke="#2f2826" stroke-width=".25" x="{x0}" y="{zz(z1)}" width="{x1-x0}" height="{z1-z0}"/>'
    o=R('#00737f',0,-14.7,68.58,-13.1)+R('#c8cace',-6.2,-13.1,10,-2.3)+R('#333',27,-13.1,47,-4.6)+R('#333',49.8,-13.1,64.8,-4.6)+R('#222',0,-1.6,68.58,0)
    o+=R('#fff',3,0,11,7.5)+''.join(R('#fff',x-2.2,0,x+2.8,8) for x in(18.415,30.48,42.545,54.61))+R('#ff8c1a',13.3,0,17.2,10)+R('#ff8c1a',11.2,10,17.2,18)+R('#ff8c1a',18.5,0,27,18)+R('#ff8c1a',63,0,69,10)+R('#ff8c1a',62.4,10,69.6,18)+R('#ff8c1a',X0,18,X1,23)+R('#0d5c9e',DX-30,23,DX+30,24.6)+R('#fff',DX+21,24.6,DX+30,30.4)+R('#73bf61',DX+6.5,24.6,DX+14.1,34.6)+R('#73bf61',DX-26.7,24.6,DX-19,34.6)+R('#c8cace',DX-8.4,24.6,DX-2,32.3)
    l=lambda z,x0,x1:f'<line class="r" x1="{x0}" y1="{zz(z)}" x2="{x1}" y2="{zz(z)}"/>'
    o+=l(0,69,75)+l(18,70,75)+l(23,70,75)+cote(74,zz(18),74,zz(0),'18',-1)+cote(74,zz(23),74,zz(18),'')+f'<text x="78.5" y="{zz(19.7)}">5</text>'
    return f'<svg viewBox="-9 -1 94 54" style="width:98mm;display:block;margin:0 auto">{o}</svg>'
css='@page{size:A4;margin:10mm}*{box-sizing:border-box}body{font:11.5pt/1.42 "Fira Sans","Open Sans","DejaVu Sans",Arial,sans-serif;color:#2f2826;margin:0}h1{font-size:22pt;margin:0 0 1mm;color:#3c3432}h2{font-size:14pt;margin:4mm 0 2mm;color:#006896}.s{color:#6a605a;margin:0 0 3mm}.p{page-break-after:always}img{display:block;margin:0 auto}table{border-collapse:collapse;width:100%}td{border-bottom:.3mm solid #d9cec5;padding:1.4mm 2mm;vertical-align:top}td:first-child{font-weight:600;color:#6a605a}ol{margin:0;padding-left:7mm}li{margin:0 0 1.5mm}.n{background:#fff1e3;border-left:1.2mm solid #f57c00;padding:2.5mm 4mm;margin:3mm 0 0}.deux{display:grid;grid-template-columns:1.08fr 1fr;gap:6mm;align-items:center}.plan{display:grid;grid-template-columns:114mm 1fr;gap:5mm;align-items:center}footer{color:#6a605a;font-size:9pt;margin-top:3mm}svg text{font:600 3.1px "Fira Sans","Open Sans","DejaVu Sans",sans-serif;text-anchor:middle;fill:#2f2826}.c{stroke:#2f2826;stroke-width:.25}.r{stroke:#8d8078;stroke-width:.15}.t{fill:#f4f1ee;stroke:#8d8078;stroke-width:.25;stroke-dasharray:1.5 .8}.p2{}svg .p{fill:#ffb367;stroke:#2f2826;stroke-width:.35}.h{fill:none;stroke:#2f2826;stroke-width:.2;stroke-dasharray:1 .6}.s circle{}svg .s{fill:#fff;stroke:#b3261e;stroke-width:.5}svg .d{fill:#fff;stroke:#0d5c9e;stroke-width:.5}.leg{font-size:10pt;line-height:1.35;margin:2mm 0 0}.leg b.r1{color:#b3261e}.leg b.b1{color:#0d5c9e}'
html=f'''<!doctype html><html lang="fr"><meta charset="utf-8"><title>Assemblage de l'entretoise : driver moteur sur shield Grove</title><style>{css}</style>
<section class="p"><h1>Assemblage de l'entretoise</h1><p class="s">Fixer la commande de moteurs Grove I2C (le « driver ») au-dessus du shield Grove de l'Arduino Uno</p>
<div class="deux"><img style="width:100%" src="{monte}"><div><h2 style="margin-top:0">Il te faut</h2><table><tr><td>1</td><td>entretoise imprimée (orange)</td></tr><tr><td>1</td><td>Arduino Uno et son shield Grove</td></tr><tr><td>1</td><td>driver moteur Grove I2C 108020103 et son câble</td></tr><tr><td>8</td><td>vis M2 × 8 autotaraudeuses (elles creusent leur filet dans le plastique)</td></tr><tr><td>3</td><td>rondelles M2, sous le shield</td></tr></table></div></div>
<h2>Les pièces dans l'ordre</h2><img style="width:142mm" src="{ecl}"></section>
<section><h2 style="margin-top:0">Montage (batterie et câble USB débranchés)</h2><ol><li><strong>Sépare le shield</strong> de la carte Uno.</li><li><strong>Pose l'entretoise</strong> sur le shield : les 3 tétons entrent dans les 3 trous, le pied d'appui se pose à côté du bouton RST.</li><li><strong>Visse par-dessous</strong> avec 3 vis M2 × 8 et 3 rondelles. Arrête dès que la vis serre : le plastique s'abîme vite.</li><li><strong>Remets le shield</strong> sur la carte Uno, sans plier les broches.</li><li><strong>Branche les câbles Grove</strong> par l'ouverture du cadre. Celui du driver va sur une prise <strong>I2C</strong>.</li><li><strong>Visse le driver</strong> avec 5 vis M2 × 8, borniers des moteurs côté prise USB (ou à l'opposé, avec les 5 autres trous), puis branche son câble.</li><li><strong>Relie les moteurs</strong> aux borniers A1-A2 et B1-B2, puis la batterie : le + sur VM, le − sur GND.</li></ol>
<h2>Plan d'assemblage (cotes en mm)</h2><div class="plan"><div>{top()}</div><div><p class="leg"><strong>L'entretoise vue de dessus</strong><br><br><b class="r1">● rouge</b> : 3 fixations sur le shield (trous Ø 3,2)<br><b class="b1">● bleu</b> : 5 fixations du driver, moteurs côté USB (trous Ø 2,2)<br><b style="color:#6a605a">● gris</b> : 5 fixations du driver dans l'autre sens<br><br>Avant-trous de l'entretoise : Ø 1,7<br><br>En haut à gauche, les deux trous sont sur la même ligne, à 1,56 mm l'un de l'autre.<br><br>Pointillés : contour du shield, pied d'appui et les 2 creux pour les soudures du driver.</p></div></div><div class="plan"><div>{cot()}</div><div><p class="leg"><strong>L'empilement vu de côté</strong><br><br>De bas en haut : Arduino Uno, shield, entretoise, driver.<br><br>18 mm libres au-dessus du shield pour les fiches des câbles Grove.</p></div></div>
<div class="n"><strong>Vérifie :</strong> aucun câble n'est écrasé sous le cadre et aucune vis ne touche une soudure. Fais relire le branchement de la batterie avant de la connecter.</div><footer>VAUBAN · Espace Technologie. Positions des trous : plans de Seeed Studio.</footer></section></html>'''
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
    b=pw.chromium.launch(); g=b.new_page(); g.set_content(html); g.wait_for_timeout(500); g.pdf(path='../assemblage-entretoise-driver.pdf',prefer_css_page_size=True,print_background=True); b.close()
