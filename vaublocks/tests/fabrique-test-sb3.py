import json, zipfile, hashlib, struct, math
def md5(b): return hashlib.md5(b).hexdigest()
svg_bg=b'<svg xmlns="http://www.w3.org/2000/svg" width="480" height="360"><rect width="480" height="360" fill="#ffffff"/><rect x="300" y="0" width="40" height="360" fill="#ff0000"/></svg>'
svg_bg2=b'<svg xmlns="http://www.w3.org/2000/svg" width="480" height="360"><rect width="480" height="360" fill="#c8e6ff"/></svg>'
svg_spr=b'<svg xmlns="http://www.w3.org/2000/svg" width="60" height="40"><rect width="60" height="40" rx="8" fill="#ffa500"/></svg>'
# son IMA ADPCM mono 22050 Hz (bip 440 Hz 0.3 s)
STEP=[7,8,9,10,11,12,13,14,16,17,19,21,23,25,28,31,34,37,41,45,50,55,60,66,73,80,88,97,107,118,130,143,157,173,190,209,230,253,279,307,337,371,408,449,494,544,598,658,724,796,876,963,1060,1166,1282,1411,1552,1707,1878,2066,2272,2499,2749,3024,3327,3660,4026,4428,4871,5358,5894,6484,7132,7845,8630,9493,10442,11487,12635,13899,15289,16818,18500,20350,22385,24623,27086,29794,32767]
IDX=[-1,-1,-1,-1,2,4,6,8,-1,-1,-1,-1,2,4,6,8]
rate=22050;N=int(rate*0.3);pcm=[int(12000*math.sin(2*math.pi*440*i/rate)) for i in range(N)]
align=256;per=(align-4)*2+1;data=b''
for bstart in range(0,N,per):
    blk=pcm[bstart:bstart+per]+[0]*max(0,per-len(pcm[bstart:bstart+per]))
    pred=blk[0];idx=0;out=struct.pack('<hBB',pred,idx,0);nibs=[]
    for smp in blk[1:]:
        st=STEP[idx];diff=smp-pred;nib=0
        if diff<0: nib=8;diff=-diff
        d=st>>3
        if diff>=st: nib|=4;diff-=st;d+=st
        if diff>=st>>1: nib|=2;diff-=st>>1;d+=st>>1
        if diff>=st>>2: nib|=1;d+=st>>2
        pred=pred-d if nib&8 else pred+d;pred=max(-32768,min(32767,pred));idx=max(0,min(88,idx+IDX[nib]));nibs.append(nib)
    for i in range(0,len(nibs),2): out+=bytes([nibs[i]|(nibs[i+1]<<4)])
    data+=out
fmt=struct.pack('<HHIIHHHH',0x11,1,rate,rate*align//per,align,4,2,per)
wav=b'RIFF'+struct.pack('<I',4+8+len(fmt)+8+len(data))+b'WAVE'+b'fmt '+struct.pack('<I',len(fmt))+fmt+b'data'+struct.pack('<I',len(data))+data
assets={md5(svg_bg)+'.svg':svg_bg,md5(svg_bg2)+'.svg':svg_bg2,md5(svg_spr)+'.svg':svg_spr,md5(wav)+'.wav':wav}
A=lambda b,ext:md5(b)+'.'+ext
N_=lambda v:[1,[4,str(v)]]
blocks={
"f1":{"opcode":"event_whenflagclicked","next":"g1","parent":None,"inputs":{},"fields":{},"shadow":False,"topLevel":True,"x":20,"y":20},
"g1":{"opcode":"motion_gotoxy","next":"v1","parent":"f1","inputs":{"X":N_(-150),"Y":N_(0)},"fields":{},"shadow":False,"topLevel":False},
"v1":{"opcode":"data_setvariableto","next":"fe","parent":"g1","inputs":{"VALUE":[1,[10,"0"]]},"fields":{"VARIABLE":["score","varS"]},"shadow":False,"topLevel":False},
"fe":{"opcode":"control_forever","next":None,"parent":"v1","inputs":{"SUBSTACK":[2,"mv"]},"fields":{},"shadow":False,"topLevel":False},
"mv":{"opcode":"motion_movesteps","next":"if1","parent":"fe","inputs":{"STEPS":N_(10)},"fields":{},"shadow":False,"topLevel":False},
"if1":{"opcode":"control_if","next":"bo","parent":"mv","inputs":{"CONDITION":[2,"tc"],"SUBSTACK":[2,"ch"]},"fields":{},"shadow":False,"topLevel":False},
"tc":{"opcode":"sensing_touchingcolor","next":None,"parent":"if1","inputs":{"COLOR":[1,[9,"#ff0000"]]},"fields":{},"shadow":False,"topLevel":False},
"ch":{"opcode":"data_changevariableby","next":"snd","parent":"if1","inputs":{"VALUE":N_(1)},"fields":{"VARIABLE":["score","varS"]},"shadow":False,"topLevel":False},
"snd":{"opcode":"sound_play","next":"bc","parent":"ch","inputs":{"SOUND_MENU":[1,"sm"]},"fields":{},"shadow":False,"topLevel":False},
"sm":{"opcode":"sound_sounds_menu","next":None,"parent":"snd","inputs":{},"fields":{"SOUND_MENU":["bip",None]},"shadow":True,"topLevel":False},
"bc":{"opcode":"event_broadcast","next":None,"parent":"snd","inputs":{"BROADCAST_INPUT":[1,[11,"gagne","brG"]]},"fields":{},"shadow":False,"topLevel":False},
"bo":{"opcode":"motion_ifonedgebounce","next":"cl","parent":"if1","inputs":{},"fields":{},"shadow":False,"topLevel":False},
"cl":{"opcode":"control_create_clone_of","next":None,"parent":"bo","inputs":{"CLONE_OPTION":[1,"cm"]},"fields":{},"shadow":False,"topLevel":False},
"cm":{"opcode":"control_create_clone_of_menu","next":None,"parent":"cl","inputs":{},"fields":{"CLONE_OPTION":["_myself_",None]},"shadow":True,"topLevel":False},
"k1":{"opcode":"event_whenkeypressed","next":"s1","parent":None,"inputs":{},"fields":{"KEY_OPTION":["space",None]},"shadow":False,"topLevel":True,"x":20,"y":400},
"s1":{"opcode":"looks_sayforsecs","next":None,"parent":"k1","inputs":{"MESSAGE":[3,"j1",[10,"Bonjour"]],"SECS":N_(2)},"fields":{},"shadow":False,"topLevel":False},
"j1":{"opcode":"operator_join","next":None,"parent":"s1","inputs":{"STRING1":[1,[10,"score : "]],"STRING2":[3,[12,"score","varS"],[10,"x"]]},"fields":{},"shadow":False,"topLevel":False},
"c1":{"opcode":"control_start_as_clone","next":None,"parent":None,"inputs":{},"fields":{},"shadow":False,"topLevel":True,"x":400,"y":20}}
stblocks={"sf":{"opcode":"event_whenbroadcastreceived","next":"sb","parent":None,"inputs":{},"fields":{"BROADCAST_OPTION":["gagne","brG"]},"shadow":False,"topLevel":True,"x":10,"y":10},
"sb":{"opcode":"looks_switchbackdropto","next":None,"parent":"sf","inputs":{"BACKDROP":[1,"bm"]},"fields":{},"shadow":False,"topLevel":False},
"bm":{"opcode":"looks_backdrops","next":None,"parent":"sb","inputs":{},"fields":{"BACKDROP":["fond2",None]},"shadow":True,"topLevel":False}}
pj={"targets":[{"isStage":True,"name":"Stage","variables":{"varS":["score",0]},"lists":{},"broadcasts":{"brG":"gagne"},"blocks":stblocks,"comments":{},"currentCostume":0,
"costumes":[{"name":"fond1","dataFormat":"svg","assetId":md5(svg_bg),"md5ext":A(svg_bg,'svg'),"rotationCenterX":240,"rotationCenterY":180},{"name":"fond2","dataFormat":"svg","assetId":md5(svg_bg2),"md5ext":A(svg_bg2,'svg'),"rotationCenterX":240,"rotationCenterY":180}],
"sounds":[],"volume":100,"layerOrder":0},
{"isStage":False,"name":"Orange","variables":{},"lists":{},"broadcasts":{},"blocks":blocks,"comments":{},"currentCostume":0,
"costumes":[{"name":"rect","bitmapResolution":1,"dataFormat":"svg","assetId":md5(svg_spr),"md5ext":A(svg_spr,'svg'),"rotationCenterX":30,"rotationCenterY":20}],
"sounds":[{"name":"bip","assetId":md5(wav),"dataFormat":"wav","format":"adpcm","rate":rate,"sampleCount":N,"md5ext":A(wav,'wav')}],
"volume":100,"layerOrder":1,"visible":True,"x":0,"y":0,"size":100,"direction":90,"draggable":False,"rotationStyle":"left-right"}],
"monitors":[],"extensions":[],"meta":{"semver":"3.0.0","vm":"1.0","agent":"test"}}
with zipfile.ZipFile('test.sb3','w',zipfile.ZIP_DEFLATED) as z:
    z.writestr('project.json',json.dumps(pj))
    for n,b in assets.items(): z.writestr(n,b)
print('ok')
