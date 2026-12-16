"""Package Biology Review for S3 into dist/: the review site at the root, the game in game/."""
import pathlib, shutil
root = pathlib.Path(__file__).parent; out = root / 'dist'
shutil.rmtree(out, ignore_errors=True); (out / 'game').mkdir(parents=True)

def put(src, dst, *swaps):
    t = (root / src).read_text(encoding='utf-8')
    for a, b in swaps:
        assert a in t, f'{src}: {a!r} not found'
        t = t.replace(a, b)
    (out / dst).write_text(t, encoding='utf-8', newline='\n')

# S3 has no folder index pages over https, so every link names index.html
put('study/index.html', 'index.html', ("const GAME = '../';", "const GAME = 'game/index.html';"), ("'../sw.js'", "'sw.js'"))
put('index.html', 'game/index.html', ("register('sw.js')", "register('../sw.js')"))
put('sw.js', 'sw.js', ("'./', 'study/', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'", "'index.html', 'game/index.html'"))
put('manifest.webmanifest', 'game/manifest.webmanifest', ('"id": "./"', '"id": "./index.html"'), ('"start_url": "./"', '"start_url": "./index.html"'))
shutil.copytree(root / 'icons', out / 'game/icons')
