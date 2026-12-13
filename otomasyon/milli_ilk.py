import json,os,sys,re
sys.path.insert(0,'otomasyon');import milli
s=open('data.js',encoding='utf-8').read();i=s.index('const DATA=')+11;D=json.JSONDecoder().raw_decode(s[i:])[0]
K=json.load(open('otomasyon/kisi.json',encoding='utf-8'));r={'uyari':[],'tablo':[]}
milli.guncelle({a[1] for a in D['A']},K,r,'milli.js','2026-12-13',max_kisi=300)
json.dump(K,open('kisi.json','w',encoding='utf-8'),ensure_ascii=False,indent=0,sort_keys=True);print(r)
# 2
