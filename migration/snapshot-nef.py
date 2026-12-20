import concurrent.futures, hashlib, json, pathlib, shutil, tarfile, tempfile, time, urllib.request, urllib.parse
root=pathlib.Path('nef-library')
base='https://celiaenglishteacher.es/'
manifest=json.loads(pathlib.Path('migration/nef-media-manifest.json').read_text())
with tempfile.TemporaryDirectory() as td:
    dest=pathlib.Path(td)
    with tarfile.open('migration/nef-library.tar.gz') as archive:
        archive.extractall(dest, filter='data')
    def pull(item):
        path=item['path']; target=dest/'assets'/path
        if target.is_file() and hashlib.sha256(target.read_bytes()).hexdigest()==item['sha256']: return
        target.parent.mkdir(parents=True,exist_ok=True)
        for attempt in range(4):
            try:
                request=urllib.request.Request(base+urllib.parse.quote(path),headers={'User-Agent':'CeliaEnglishStudio-Migration/1.0'})
                with urllib.request.urlopen(request,timeout=45) as response: data=response.read()
                if len(data)!=item['size'] or hashlib.sha256(data).hexdigest()!=item['sha256']: raise ValueError('Asset differs from source manifest: '+path)
                target.write_bytes(data); return
            except Exception:
                if attempt==3: raise
                time.sleep(2**attempt)
    with concurrent.futures.ThreadPoolExecutor(max_workers=16) as pool:
        for i,_ in enumerate(pool.map(pull,manifest),1):
            if i%100==0: print('Verified',i,'of',len(manifest),flush=True)
    if root.exists():shutil.rmtree(root)
    shutil.copytree(dest,root)
print('Verified all',len(manifest),'assets; standalone library ready.')
