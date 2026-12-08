import pathlib,json,re,base64
root=pathlib.Path(__file__).resolve().parents[1]
d=root/'dist'
engine=re.sub(r'^export ', '',(d/'engine.js').read_text(),flags=re.M)
art=re.sub(r'^export ', '',(d/'art.js').read_text(),flags=re.M)
app=re.sub(r'^import .*?;\n', '',(d/'app.js').read_text(),flags=re.M)
# Embed every painting to keep file:// play independent of adjacent assets or a server.
for image in sorted((d/'assets/rooms').glob('*.jpg')):
 uri='data:image/jpeg;base64,'+base64.b64encode(image.read_bytes()).decode('ascii')
 art=art.replace('./assets/rooms/'+image.name,uri)
start="const response=await fetch('./content.json');if(!response.ok)throw Error('content');data=await response.json();"
app=app.replace(start,'data='+json.dumps(json.loads((d/'content.json').read_text()),ensure_ascii=False)+';')
html=(d/'index.html').read_text().replace('<link rel="stylesheet" href="./style.css">','<style>'+(d/'style.css').read_text()+'</style>').replace('<link rel="icon" href="./assets/icon.svg" type="image/svg+xml">','')
html=html.replace('<script type="module" src="./app.js"></script>','<script type="module">'+engine+'\n'+art+'\n'+app+'</script>')
(root/'Kyoto_House.html').write_text(html)
(root/'index.html').write_text(html)
print('Built standalone game:',(root/'Kyoto_House.html').stat().st_size,'bytes')
