# Support de carte Arduino Uno a imprimer (cadquery), d'apres la photo et le plan du support du commerce (23 decembre 2026)
# python3 support_uno.py : controle, ecrit ../../stl/support-arduino-uno.stl et .step
# repere = coin bas-gauche de la carte Uno (USB a gauche), z=0 sous le support ; plan : carte decalee de (2,05 ; 0,96) dans le support
# releve sur la photo (echelle : entraxes 52,1 et 48,2 du plan) : patte de gauche 7,6 mm et 4 trous de fixation au chassis, a +/- 0,4 mm
import cadquery as cq, math
FOND,APPUI,HAUT=2.0,4.0,6.0              # fond, dessous de la carte, haut des bords (6 mm sur le plan)
UNO=[(13.97,2.54),(15.24,50.8),(66.04,7.62),(66.04,35.56)]
OX,OY=2.05,.96                           # plan -> carte
CH=[(-3.7-OX,3.5-OY),(-3.7-OX,51.7-OY),(58.3-OX,8.1-OY),(58.3-OX,46.5-OY)]
CONT=[(0,0),(66.04,0),(66.04,2.54),(68.58,5.08),(68.58,37.85),(66.04,40.4),(66.04,51.8),(64.5,53.34),(0,53.34)]
XG=-7.6-OX                               # bord gauche de la patte
def cyl(x,y,z,d,h): return cq.Workplane("XY").circle(d/2).extrude(h).translate((x,y,z))
def box(a,b,c,d,e,f): return cq.Workplane("XY").box(d-a,e-b,f-c,centered=False).translate((a,b,c))
def cont(o,h): return cq.Workplane("XY").polyline(CONT).close().offset2D(o,'intersection').extrude(h)
def piece():
    p=cont(1.9,HAUT).cut(cont(.3,HAUT).translate((0,0,FOND)))
    p=p.cut(box(-3,-3,APPUI-.4,-.3+.35,57,9))                               # cote USB : bord bas, les prises passent au-dessus
    p=p.union(box(XG,-1.9,0,0,55.24,FOND).edges("|Z and <X").fillet(2))
    for x,y in UNO: p=p.union(cyl(x,y,0,5.2,APPUI))
    for i in range(7):                                                       # aerations, sous le regulateur
        p=p.cut(cq.Workplane("XY").slot2D(22,2.6).extrude(9).translate((16.5,8.7+i*6,-1)))
    for x,y in UNO: p=p.union(cyl(x,y,0,5.2,APPUI)).cut(cyl(x,y,-1,2.8,9))     # vis M3 x 6 autotaraudeuses ; 2,8 au lieu de 2,6 : retrait du PLA (avis de l'enseignant, 23 decembre 2026)
    for x,y in CH: p=p.cut(cyl(x,y,-1,3.3,9))
    for x,y in CH[2:]: p=p.cut(cq.Workplane("XY").circle(1.65).workplane(offset=1.6).circle(3.25).loft().translate((x,y,FOND-1.6)))   # tetes fraisees sous la carte
    return p
p=piece()
def controle():
    pcb=cq.Workplane("XY").polyline(CONT).close().extrude(1.6).translate((0,0,APPUI))
    for x,y in UNO: pcb=pcb.cut(cyl(x,y,0,3.2,9))
    parts={'carte':pcb,'prise USB':box(-6.2,31.8,APPUI+1.6,10,43.9,APPUI+12.4),'prise 9 V':box(-1.8,3.2,APPUI+1.6,12.4,12.2,APPUI+12.4),
     'soudures':box(18,49.6,APPUI-1.9,64.3,52,APPUI).union(box(27,1.3,APPUI-1.9,64.7,3.8,APPUI)).union(box(63.3,24,APPUI-1.9,67.3,31.8,APPUI)).union(box(1,33,APPUI-1.9,9.5,43,APPUI)).union(box(0,3.5,APPUI-1.9,12,9,APPUI)),
     'tetes plates sous la carte':cyl(*CH[2],FOND-1.6,3,1.6).union(cyl(*CH[3],FOND-1.6,3,1.6)),'tetes de la patte':cyl(*CH[0],FOND,5.6,2.5).union(cyl(*CH[1],FOND,5.6,2.5))}
    for k,v in parts.items(): print(k,'collision mm3 :',round(sum(o.Volume() for o in p.intersect(v).solids().vals()),2))
    for a in('tetes de la patte','tetes plates sous la carte'):
        for b in('prise USB','prise 9 V','soudures','carte'): 
            v=sum(o.Volume() for o in parts[a].intersect(parts[b]).solids().vals())
            if v>0: print('  attention',a,'/',b,round(v,2))
if __name__=="__main__":
    b=p.val().BoundingBox(); print('solides',p.solids().size(),'valide',p.val().isValid(),'vol',round(p.val().Volume()/1000,2),'cm3',[round(v,2) for v in(b.xlen,b.ylen,b.zlen,b.xmin,b.ymin)])
    controle(); q=p.translate((-b.xmin,-b.ymin,0))
    cq.exporters.export(q,"../../stl/support-arduino-uno.step"); cq.exporters.export(q,"../../stl/support-arduino-uno.stl",tolerance=.03,angularTolerance=.15)
