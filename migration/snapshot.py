import concurrent.futures,hashlib,json,pathlib,urllib.request,tarfile,sys
root=pathlib.Path('listening-library'); archive=pathlib.Path('migration/listening-library.tar.gz'); manifest=json.loads(pathlib.Path('migration/media-manifest.json').read_text())
root.mkdir(exist_ok=True)
with tarfile.open(archive) as tf: tf.extractall(root,filter='data')
def mirror(item):
 p=item['path']; target=root/'assets'/p
 if target.is_file() and hashlib.sha256(target.read_bytes()).hexdigest()==item['sha256']: return p
 target.parent.mkdir(parents=True,exist_ok=True)
 with urllib.request.urlopen('https://celiaenglishteacher.es/'+p,timeout=60) as f: content=f.read()
 if len(content)!=item['size'] or hashlib.sha256(content).hexdigest()!=item['sha256']: raise ValueError('Asset mismatch '+p)
 target.write_bytes(content); return p
with concurrent.futures.ThreadPoolExecutor(max_workers=6) as pool:
 for p in pool.map(mirror,manifest): print('Verified',p,flush=True)
print('Verified',len(manifest),'local media assets and',len(list(root.rglob('index.html'))),'HTML pages')
