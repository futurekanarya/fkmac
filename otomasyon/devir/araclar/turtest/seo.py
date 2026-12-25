import re,urllib.request,os,json,html,collections,concurrent.futures as cf
B='http://127.0.0.1:8810'
locs=[u.replace('https://fkmac.com','') for u in re.findall(r'<loc>([^<]+)</loc>',open('site/pub/sitemap.xml').read())]
def g(u):
    r=urllib.request.urlopen(urllib.request.Request(B+u,headers={'User-Agent':'WhatsApp/2.23'}));s=r.read().decode()
    f=lambda p:(re.search(p,s) or [None,None])[1]
    return u,dict(st=r.status,t=html.unescape(f(r'<title>([^<]*)') or ''),d=html.unescape(f(r'name="description" content="([^"]*)') or ''),c=f(r'rel="?canonical"? href="([^"]*)'),og=f(r'og:image" content="([^"]*)'),ot=html.unescape(f(r'og:title" content="([^"]*)') or ''),ou=f(r'og:url" content="([^"]*)'),ld=s.count('application/ld+json'),lang=f(r'<html lang="([^"]*)'))
with cf.ThreadPoolExecutor(4) as e:R=dict(e.map(g,locs))
print(len(R))
T=collections.Counter(v['t'] for v in R.values());print('aynı başlık:',[x for x in T.items() if x[1]>1][:8]);D=collections.Counter(v['d'] for v in R.values());print('aynı açıklama:',[(k[:60],n) for k,n in D.items() if n>1][:5])
print('canonical yanlış:',[(u,v['c']) for u,v in R.items() if v['c']!='https://fkmac.com'+u][:6]);print('og:url yanlış:',[(u,v['ou']) for u,v in R.items() if v['ou']!='https://fkmac.com'+u][:6])
yok=[(u,v['og']) for u,v in R.items() if not v['og'] or not os.path.exists('site/pub'+v['og'].replace('https://fkmac.com','').split('?')[0])];print('önizleme görseli yok:',yok[:6],len(yok))
print('uzun başlık >65:',sum(len(v['t'])>65 for v in R.values()),'uzun açıklama >165:',sum(len(v['d'])>165 for v in R.values()),'kısa <60:',[(u,v['d']) for u,v in R.items() if len(v['d'])<60][:4])
for u in ['/','/u17/','/mac/356201/','/mac/356198/','/mac/uyl4/','/oyuncu/toprak-kok/','/sss/','/gizlilik/']:print(u,'|',R[u]['t'],'|',R[u]['d'][:170],'|',(R[u]['og'] or '')[-40:],'| ld',R[u]['ld'])
s=open('site/pub/data.js').read();i=s.index('{',s.index('const DATA'));DD=json.JSONDecoder().raw_decode(s[i:])[0]
bad=[]
for m in DD['M']:
    v=R.get('/mac/'+m['id']+'/')
    if not v:bad.append(('sitemap yok',m['id'],m['c'],m['o']));continue
    sc=f"{m['fb']}-{m['op']}" if m['h'] else f"{m['op']}-{m['fb']}"
    if sc not in v['t'].replace(' ','').replace('–','-'):bad.append((m['id'],sc,v['t']))
print('skoru tutmayan önizleme:',bad[:8],len(bad))
