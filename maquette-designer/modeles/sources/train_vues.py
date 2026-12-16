import sys
from grand import *; from train import A0,R,ZA; import math
from csg import prism
VE,RO,BL2,BLC,NO,GR2=(46,140,60),(210,45,40),(45,105,215),(240,240,240),(52,56,61),(176,184,190)
D={k:np.load('S_'+k+'.npz') for k in('P9','PS','FD','FG','BA','RO')}
def P(k,c,rz=0,d=(0,0,0),f=None):
    A=D[k]['A'].copy(); A=f(A) if f else A; a=math.radians(rz);Q=np.array([[math.cos(a),-math.sin(a),0],[math.sin(a),math.cos(a),0],[0,0,1]]); return M(A@Q.T+np.array(d,float),D[k]['T'],c)
def T(m,rz,d):
    a=math.radians(rz);Q=np.array([[math.cos(a),-math.sin(a),0],[math.sin(a),math.cos(a),0],[0,0,1]]);return (m[0]@Q.T+np.array(d,float),m[1],m[2])
def axe(y,r,x0,x1,z,c,n=24): A,Tt=tomesh(prism(circ(y,z,r,n),x0,x1,'z'));return M(A[:,[2,0,1]],Tt,c)
def servo(v,d=(0,0,0)):
    if v=='9g': c,ys,w,f,b,of,ob,top,bot=(30,136,229),6,6.05,6.1,16.4,11,21.3,-.8,-24.2;o=[pz(box(-6,6,ys-8,ys+6),-1,3.5,c,d)];z0,a=4,14
    else: c,ys,w,f,b,of,ob,top,bot=(38,41,45),0,9.85,10.2,30.5,17,37.5,2.5,-35.5;o=[pz(circ(0,0,6),2,6,(200,170,70),d)];z0,a=6.5,20
    return o+[pz(box(-w,w,ys-b,ys+f),bot,top,c,d),pz(box(-w,w,ys-ob,ys+of),-7.5,-5,c,d)],ys,z0,a
def palonnier(v,ys,z0,a,phi,d):
    o=[pz(circ(0,0,3.6 if v=='9g' else 5,32),z0,z0+2.5,BLC),pz([(-3,0),(3,0),(2,a+2),(-2,a+2)],z0,z0+2.5,BLC),pz([(-3,0),(3,0),(2,-a-2),(-2,-a-2)],z0,z0+2.5,BLC),pz(circ(0,0,2,20),z0+2.5,z0+4,GR2),pz(circ(0,a,1.9,20),z0+2.5,z0+4.3,GR2),pz(circ(0,a,1,12),1,z0,GR2)]
    return [T(m,-phi,np.array([0,ys,0])+np.array(d)) for m in o]
def ensemble(v,th=0,e=0,ch=True):
    t=math.radians(th);o=[P('P9' if v=='9g' else 'PS',VE)];s,ys,z0,a=servo(v,(0,0,-34*e));o+=s
    bx,by=R*math.sin(t),R*math.cos(t);phi=math.degrees(math.asin(bx/a));o+=[P('BA',RO,0,(bx,by,.6+22*e))]+palonnier(v,ys,z0,a,phi,(0,0,44*e))
    for g in(1,-1):
        k=(0,0,-32*e);lx=26*e*g
        fu=P('FD' if g>0 else 'FG',BL2);ro=P('RO',NO,0,(0,0,0),lambda A:np.c_[g*(28-A[:,2])+lx,A[:,0],A[:,1]+ZA])
        ex=[axe(0,3.5,*sorted((g*(28.8+2*abs(lx)),g*(32.8+2*abs(lx)))),ZA,GR2),axe(0,1.95,*sorted((g*(4+2*abs(lx)*.55*(e>0)),g*(28.8+2*abs(lx)))),ZA,GR2),axe(0,3.9,*sorted((g*(13+lx*g*.35),g*(16.2+lx*g*.35))),ZA,GR2,6)]
        bd=axe(0,34,*sorted((g*18.5+lx,g*26.5+lx)),ZA,(90,96,102),72)
        o+=[T(m,-th,np.array([g*A0,0,0])+np.array(k)) for m in [fu,ro,bd]+ex]
        o+=[pz(circ(g*A0,0,2.75,24),0+30*e,3+30*e,GR2),pz(circ(g*A0,0,1.45,16),-21+30*e,0+30*e,GR2),pz(circ(g*A0,0,3.1,6),-21.5-34*e,-17.5-34*e,(130,138,145)),pz(circ(g*A0+bx,by,2.75,24),3.7+38*e,6.7+38*e,GR2),pz(circ(g*A0+bx,by,1.4,16),-6+38*e,3.7+38*e,GR2)]
    if ch and not e:
        y=-24 if v=='9g' else -41;o.append(pz(box(-48,48,y-32,y),0,3,(226,202,160)))
        for x in(16,-16):
            for q in((-30,-42) if v=='9g' else (-47,-59)):o.append(pz(circ(x,q,2.75,20),3,6,GR2))
    return o
if __name__=='__main__':
    g='#8a7b72';os=''
    page(os+'t1.png',ensemble('9g',25),view(62,38),1300,900,6.6,(0,-4,-8),'Train avant monté, roues braquées','Le servomoteur pousse la barre, la barre fait pivoter les deux roues',
      [('platine en T',(35,-9,0),(200,400),'#2e8c3c'),('barre d\'accouplement',(25,24,3),(420,810),'#d22d28'),('bras du servomoteur\n(palonnier fourni)',(5,13,6),(800,790),'#777'),('porte-fusée',(-58,12,-11),(980,640),'#2d69d7'),('châssis du robot',(-30,-40,3),(950,130),g)])
    page(os+'t2.png',ensemble('9g',0,1),view(62,24),1300,1250,5.5,(0,0,-10),'Vue éclatée','6 pièces imprimées ; le servomoteur se met par le dessous',
      [('platine',(20,-38,0),(230,330),'#2e8c3c'),('servomoteur',(0,8,-50),(690,1205),'#222'),('barre d\'accouplement',(-12,20,25.6),(700,250),'#d22d28'),('palonnier',(0,-5,50),(420,180),'#777'),('vis M3 × 25 :\npivot',(-55,0,33),(1090,190),g),('écrou frein M3',(-55,0,-53),(920,1180),g),('porte-fusée',(55,24,-44),(470,1180),'#2d69d7'),('roue libre',(109,10,-70),(170,1205),'#333')])

    o=[P('FD',BL2)]+[axe(0,3.5,3.9,6.9,-11+(-16),GR2,6),axe(0,1.95,16,41,ZA,GR2),axe(0,3.5,41,45,ZA,GR2),axe(0,3.9,17.5,20.7,ZA,GR2,6),pz(circ(0,0,1.45,16),-40,-19,GR2)]
    page(os+'t3.png',o,view(-38,-38),1200,800,13,(12,5,-13),'Porte-fusée vu de dessous','L\'écrou M4 se glisse dans sa fente ; la vis M4 vient s\'y visser',
      [('écrou M4 dans la fente',(5.4,0,-28),(260,640),g),('trou du pivot (M3)',(0,0,-19),(230,180),g),('écrou M4 de blocage',(19,0,-14),(720,690),g),('vis M4 × 25 : axe de la roue',(34,0,-11),(950,200),g)])
