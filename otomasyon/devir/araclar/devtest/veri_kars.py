import subprocess,json,re
def yuk(r):
    s=subprocess.run(['git','show',r+':data.js'],capture_output=True,text=True).stdout
    return json.loads(subprocess.run(['node','-'],input=s+'\nprocess.stdout.write(JSON.stringify({D:DATA,U:typeof UPS!=="undefined"?UPS:UP,S:ST}))',capture_output=True,text=True).stdout)
a,b=yuk('github/main'),yuk('github/otomatik-guncelleme')
MA={m['id']:m for m in a['D']['M']};MB={m['id']:m for m in b['D']['M']}
for i in MB:
    if i not in MA:print('YENI MAC',MB[i]);continue
    d={k:(MA[i].get(k),MB[i].get(k)) for k in set(MA[i])|set(MB[i]) if MA[i].get(k)!=MB[i].get(k)}
    ra,rb=[[json.dumps(x,ensure_ascii=False) for x in q['D']['A'] if x[0]==i] for q in(a,b)]
    ga,gb=[[json.dumps(g,ensure_ascii=False) for g in q['D']['G'] if g['m']==i] for q in(a,b)]
    ca,cb=[[json.dumps(g,ensure_ascii=False) for g in q['D']['C'] if g['m']==i] for q in(a,b)]
    if d or ra!=rb or ga!=gb or ca!=cb:
        print('\n##',MB[i]['c'],MB[i]['d'],MB[i]['o'],i,MB[i]['fb'],MB[i]['op'],d)
        for n,x,y in(('GOL',ga,gb),('KART',ca,cb),('KADRO',ra,rb)):
            for l in x:
                if l not in y:print(n,'-',l)
            for l in y:
                if l not in x:print(n,'+',l)
print([i for i in MA if i not in MB]);
for u in b['U']:
    if u not in a['U']:print('FIKSTUR +',u)
for u in a['U']:
    if u not in b['U']:print('FIKSTUR -',u)
