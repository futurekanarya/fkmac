import sys
from PIL import Image
o=sys.argv[1];s=float(sys.argv[2]);ims=[Image.open(x).convert('RGB') for x in sys.argv[3:]];ims=[i.resize((int(i.width*s),int(i.height*s)),Image.LANCZOS) for i in ims]
W=sum(i.width for i in ims)+8*(len(ims)-1);H=max(i.height for i in ims);c=Image.new('RGB',(W,H),(90,90,90));x=0
for i in ims:c.paste(i,(x,0));x+=i.width+8
c.save(o,quality=80);print(c.size)
