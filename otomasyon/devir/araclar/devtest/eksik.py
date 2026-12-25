"""Çevirisi olmayan metin parçaları: python3 eksik.py <depo> [önceki sürüm commit'i] → yalnız yeni eklenenler"""
import sys,os,subprocess,re
kok=sys.argv[1];sys.path.insert(0,kok+'/otomasyon/ceviri');os.environ.setdefault('ACORN','/home/claude/devtest/node_modules/acorn')
import importlib.util
sp=importlib.util.spec_from_file_location('build',kok+'/otomasyon/ceviri/build.py');sys.argv=['build.py',kok];b=importlib.util.module_from_spec(sp);sp.loader.exec_module(b)
def parca(src):
    if src.startswith(b.GUARD_MARK):src=src.split('\n',1)[1]
    T=b.load_T();L=[]
    for tr,M in b.PATCH:src=src.replace(tr,M['en'])
    for o in b.segments(src):
        v=src[o['s']:o['e']] if o['k']!='s' else o['v']
        if o['k']=='s' and (re.fullmatch(r'[a-zçğıöşü]+',v) or v in b.NOTR):continue
        for _,_,t in b.runs(v,o['k']):
            if t in b.NOTR or t in b.KEEP or t in T:continue
            L.append(t)
    return list(dict.fromkeys(L))
yeni=parca(open(kok+'/app.js',encoding='utf8').read())
ref=os.environ.get('REF')
if ref:
    eski=set(parca(subprocess.run(['git','-C',kok,'show',ref+':app.js'],capture_output=True,text=True).stdout));yeni=[x for x in yeni if x not in eski]
print(len(yeni));[print(repr(x)) for x in yeni]
