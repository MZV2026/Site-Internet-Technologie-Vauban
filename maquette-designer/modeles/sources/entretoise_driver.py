# Entretoise entre le Grove Base Shield V2 et la commande de moteurs Grove I2C 108020103 (cadquery).
# python3 entretoise_driver.py : controle les collisions, ecrit ../../stl/entretoise-driver-moteur-grove.stl et .step
# Positions des trous : fichiers Eagle de Seeed Studio (Base Shield V2 et Grove I2C Motor Driver TB6612FNG).
# H = hauteur libre pour les fiches Grove : a changer ici si les cables ne passent pas.
import cadquery as cq, math
# repere = coin bas-gauche du shield (mm), z=0 dessus du shield
H=18.0; T=5.0                       # hauteur libre, epaisseur cadre
DX,DY=36.8,30.8                     # centre driver
HB=11.6                             # hauteur des connecteurs bleus : 11,4 mm releves sur la photo du 22 decembre 2026 (pas des broches 2,54)
SH=[(15.24,50.8),(66.04,35.56),(66.04,7.62)]
DR=[(DX+a,DY+b) for a,b in[(0,-20),(30,-10),(-30,-10),(-20,20),(20,20)]]
# 2e sens (demande de l'enseignant, 25 decembre 2026) : driver tourne de 180 degres, borniers des moteurs du cote de la prise USB.
# centre abaisse a DY2 : 2 trous dans la barre du bas et une seule patte en haut, entre deux fiches Grove.
DY2=27.8
DR2=[(DX-a,DY2-b) for a,b in[(0,-20),(30,-10),(-30,-10),(-20,20),(20,20)]]
def box(x0,y0,z0,x1,y1,z1): return cq.Workplane("XY").box(x1-x0,y1-y0,z1-z0,centered=False).translate((x0,y0,z0))
def cyl(x,y,z,d,h): return cq.Workplane("XY").circle(d/2).extrude(h).translate((x,y,z))
X0,Y0,X1,Y1=3.4,4.0,70.0,53.8
p=box(X0,Y0,H,X1,Y1,H+T).edges("|Z").fillet(3)
p=p.cut(box(10.2,9.8,H-1,62.3,48.6,H+T+1).edges("|Z").fillet(2.5))
# patte du trou bas du driver
p=p.union(box(DR[0][0]-3.1,8,H,DR[0][0]+3.1,DR[0][1]+.2,H+T)).union(cyl(*DR[0],H,6.2,T))
# 2e sens : patte du haut, et un peu de matiere autour des deux trous du bas
p=p.union(box(DR2[0][0]-3.1,DR2[0][1],H,DR2[0][0]+3.1,50,H+T)).union(cyl(*DR2[0],H,6.2,T))
for x,y in DR2[3:]: p=p.union(cyl(x,y,H,5.4,T))
# colonnes droites
for x,y in SH[1:]:
    p=p.union(cyl(x,y,2.5,6,H-2)).union(cyl(x,y,10,7.2,H-9.5))
    p=p.union(cyl(x,y,0,6,2.6).intersect(box(64.4,y-3.4,-1,72,y+3.4,4)))
# colonne gauche : etroite entre A3 et le connecteur bleu, puis evasee vers A3 seulement
# (cote connecteur bleu, l'ancien epaulement x=19,5 a z=10 butait dessus : essai du 22 decembre 2026)
x,y=SH[0]
p=p.union(box(13.3,48.75,0,17.2,53.2,H+1)).union(box(11.2,48.75,10,17.2,53.2,H+1))
# pied d'appui
p=p.union(box(18.5,5.6,0,27,9.4,H+1))
# tetons de centrage
for x,y in SH: p=p.union(cyl(x,y,-1.2,2.9,1.4))
# avant-trous M2
for x,y in SH: p=p.cut(cyl(x,y,-2,1.7,11))
for x,y in DR+DR2: p=p.cut(cyl(x,y,H+T-7,1.7,8))
# degagement soudures OUT1-4
p=p.cut(box(62,DY-5.1,H+T-2.5,68,DY+5.1,H+T+1)).cut(box(2*DX-68,DY2-5.1,H+T-2.5,2*DX-62,DY2+5.1,H+T+1))
print("solides",p.solids().size(),"valide",p.val().isValid(),"vol",p.val().Volume()/1000,"cm3"); bb=p.val().BoundingBox(); print(bb.xlen,bb.ylen,bb.zlen)


def controle():

    parts={}
    pcb=box(0,0,-1.6,68.58,53.34,0)
    for x,y in SH: pcb=pcb.cut(cyl(x,y,-2,3.2,3))
    parts['shield']=pcb
    con=None
    def add(a,b): return b if a is None else a.union(b)
    for cx in(18.415,30.48,42.545,54.61):
        for cy in(15.24,29.21,43.18): con=add(con,box(cx-2.2,cy-5,0,cx+2.8,cy+5,15.5 if 0 else 8))
    for cy in(13.335,24.765,36.195,47.625): con=con.union(box(3.03,cy-5,0,12.93,cy+5,8))
    parts['connecteurs']=con
    plugs=None
    for cx in(18.415,30.48,42.545,54.61):
        for cy in(15.24,29.21,43.18): plugs=add(plugs,box(cx-2.2,cy-4.9,8.01,cx+2.8,cy+4.9,15))
    parts['fiches']=plugs
    hd=box(17.53,49.53,0,42.93,52.07,HB).union(box(43.6,49.53,0,64.0,52.07,HB)).union(box(26.67,1.27,0,46.99,3.81,HB)).union(box(49.53,1.27,0,64.77,3.81,HB)).union(box(62.23,24.13,0,67.31,31.75,6)).union(box(62.8,4.8,0,64.14,6.6,.6)).union(box(60.33,4.8,0,61.59,6.6,.6)).union(box(12.06,-.2,0,19.68,3.81,4)).union(box(1.8,-1,0,10.9,5.56,5)).union(cyl(22.86,2.54,0,4,5)).union(box(13,4.95,0,16.51,7.75,.6))
    parts['headers']=hd
    d=box(DX-30,DY-20,H+T,DX+30,DY+20,H+T+1.6)
    for x,y in DR: d=d.union(cyl(x,y,H+T,4.2,1.6))
    for x,y in DR: d=d.cut(cyl(x,y,H+T-1,2.2,4))
    for a,b in[(30,10),(-30,10),(0,20),(-20,-20),(20,-20)]: d=d.cut(cyl(DX+a,DY+b,H+T-1,4.4,4))
    parts['driver']=d
    sol=None
    for a,b in[(28.19,-3.81),(28.19,-1.27),(28.19,1.27),(28.19,3.81),(22.86,-14.99),(22.86,-11.43),(22.86,11.43),(22.86,14.99),(-8.51,13.21),(-12.07,13.21)]: sol=add(sol,cyl(DX+a,DY+b,H+T-2,2.1,2))
    parts['soudures']=sol
    z=H+T+1.6
    parts['bornes']=box(DX+19.05,DY-17,z,DX+26.67,DY-9.4,z+10).union(box(DX+19.05,DY+9.4,z,DX+26.67,DY+17,z+10)).union(box(DX-14.1,DY+9.4,z,DX-6.48,DY+17,z+10))
    parts['divers']=box(DX-30,DY-6.1,z,DX-21,DY+6.1,z+5.5)
    caps=None
    for b in(8.636,-9.652,15.748): caps=add(caps,cyl(DX+5.2,DY+b,z,6.3,7.7))
    parts['condos']=caps
    for k in('driver','soudures','bornes','divers','condos'): parts[k+' (2e sens)']=parts[k].rotate((DX,DY,0),(DX,DY,1),180).translate((0,DY2-DY,0))
    for k,v in parts.items():
        vol=sum(o.Volume() for o in p.intersect(v).solids().vals()); print(k,"collision mm3:",round(vol,3))

if __name__=="__main__":
    controle()
    cq.exporters.export(p,"../../stl/entretoise-driver-moteur-grove.step")
    pr=p.rotate((0,0,0),(1,0,0),180).translate((0,0,H+T)); b=pr.val().BoundingBox(); pr=pr.translate((-b.xmin,-b.ymin,0))
    cq.exporters.export(pr,"../../stl/entretoise-driver-moteur-grove.stl",tolerance=.03,angularTolerance=.15)
