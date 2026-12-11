from PIL import Image
import glob, os
for p in sorted(glob.glob('screenshots/*.png')):
    try:
        im = Image.open(p)
        print(os.path.basename(p), im.size, round(os.path.getsize(p)/1024), 'KB')
    except Exception as e:
        print(p, e)

print('---- README ----')
b = open('README.md', 'rb').read()
for enc in ('utf-8', 'cp932'):
    try:
        s = b.decode(enc)
        print('ENC', enc)
        for i, l in enumerate(s.splitlines()[248:286], 249):
            print(i, l)
        break
    except Exception as e:
        print('fail', enc, e)
