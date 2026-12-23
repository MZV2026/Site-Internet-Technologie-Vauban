# Vue 3D des lames de sumo (dessinées par designer.js, lameSTL) : python3 lame_apercu.py  → ../apercus/lame-100.png et lame-150.png
import base64, io, pathlib, sys
import numpy as np
from PIL import Image
from playwright.sync_api import sync_playwright
sys.dont_write_bytecode = True
from render import ren, view
ici = pathlib.Path(__file__).resolve().parent
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/bin/google-chrome"); g = b.new_page(); g.goto((ici.parents[1] / "index.html").as_uri())
    for w in (100, 150):
        d = base64.b64decode(g.evaluate("w=>{const a=new Uint8Array(MD_TEST.lameSTL(w,30));let s='';a.forEach(x=>s+=String.fromCharCode(x));return btoa(s)}", w))
        f = np.frombuffer(d, np.dtype([('n', '<3f4'), ('v', '<9f4'), ('a', '<u2')]), offset=84); A = f['v'].reshape(-1, 3).astype(float)
        np.savez('/tmp/LAME.npz', A=A, T=np.arange(len(A)).reshape(-1, 3))
        I = ren('/tmp/LAME', view(-58, 24), S=9.2 if w == 150 else 12, W=1440, H=1040); vide = (I >= 0.999).all(2)
        im = np.dstack([np.clip(I, 0, 1) * 255, np.where(vide, 0, 255)]).astype('uint8'); Image.fromarray(im, 'RGBA').resize((720, 520), Image.LANCZOS).save(ici.parent / 'apercus' / f'lame-{w}.png'); print(w, len(f), A.min(0), A.max(0))
    b.close()
