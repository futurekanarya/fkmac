import json,re,sys
sys.path.insert(0,'otomasyon');import milli
s=open('milli.js',encoding='utf-8').read();K=json.load(open('otomasyon/kisi.json',encoding='utf-8'))
L={m.group(1):json.loads(m.group(2)) for m in re.finditer(r'^"([^"]+)":(\[.*\]),?$',s,re.M)}
for n,v in list(L.items()):
    if len(v)>=25 and n in K:
        try: L[n]=milli.oyuncu(K[n]['id']);print(n,len(v),'->',len(L[n]))
        except Exception as e: print('ERR',n,e)
jd=lambda x:json.dumps(x,ensure_ascii=False,separators=(',',':'))
head=s[:s.index('const MIL={')]
open('milli.js','w',encoding='utf-8').write(head+'const MIL={\n'+',\n'.join(f'{jd(n)}:{jd(L[n])}' for n in sorted(L))+'\n};\n')
# 2
# 3
