# uzun goruntuyu sutunlara boler: sheet.py cikti girdi [sutun yuksekligi]
import sys
from PIL import Image
o=sys.argv[1];H=int(sys.argv[2]);ims=[Image.open(x).convert('RGB') for x in sys.argv[3:]]
cols=[]
for im in ims:
    y=0
    while y<im.height:
        cols.append(im.crop((0,y,im.width,min(im.height,y+H))));y+=H
W=sum(c.width for c in cols)+8*(len(cols)-1);c=Image.new('RGB',(W,H),(60,60,60));x=0
for k in cols:c.paste(k,(x,0));x+=k.width+8
c.save(o,quality=80);print(c.size)
