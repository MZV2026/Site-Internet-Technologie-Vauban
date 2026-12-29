# Dessine les illustrations : npm i three esbuild ; esbuild scene.js --bundle --outfile=b.js ; page i.html qui charge b.js.
# Placer a cote les STL et les pieces coupees (*-coupe.stl, moitie y > 0, couvercle retourne a z = 12,4 mm).
import subprocess,time
from playwright.sync_api import sync_playwright
from PIL import Image
N=['cale','pieces','pose','coulee','coupe','demoulage','montage','ecart']
s=subprocess.Popen(['python3','-m','http.server','8124'],cwd='.',stdout=-3,stderr=-3);time.sleep(1)
try:
  with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    g=b.new_page(viewport={'width':900,'height':620},device_scale_factor=2);g.on('pageerror',lambda e:print(e))
    g.goto('http://localhost:8124/i.html')
    for n in N: g.evaluate('n=>draw(n)',n);g.screenshot(path=f'o-{n}.png')
finally:s.terminate()
o=Image.new('RGB',(1500,2080))
for i,n in enumerate(N):o.paste(Image.open(f'o-{n}.png').convert('RGB').resize((750,517)),(i%2*750,i//2*520))
o.save('all.png')
