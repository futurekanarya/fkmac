"""Sık kontrol (her 30 dk) gerçekten gerekli mi? Gereksiz çalışmaları atlayıp GitHub dakikalarını ve TFF'yi korur.
Çalış: sabit saatlerde (09:00–10:00 ve 21:00–22:00 TR), ya da son 6 saatte başlamış bir maçımız varsa (skor bekleniyor)."""
import datetime, json, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
now = datetime.datetime.utcnow() + datetime.timedelta(hours=3)
sabit = os.environ.get('SABIT') == '1'
# GitHub zamanlanmış çalışmaları geciktirip bazen atlıyor: 09:00–10:00 ve 21:00–22:00 (TR) arasındaki her çalışma tam kontrol sayılır
if now.hour in (9, 21): sabit = True
gerek = sabit
try:
    src = open(os.path.join(ROOT, 'data.js'), encoding='utf-8').read()
    up = json.loads(re.search(r'const UP=(\[.*?\]);\n', src, re.S).group(1))
    try:
        usrc = open(os.path.join(ROOT, 'uyl.js'), encoding='utf-8').read()
        up += [dict(d=u['d'], t=u.get('t') or '12:00') for u in json.loads(re.search(r'UP:(\[.*?\])\s*,\s*ST:', usrc, re.S).group(1))]
    except Exception: pass
    for u in up:
        d, m, y = map(int, u['d'].split('.')); hh, mm = map(int, (u.get('t') or '12:00').split(':'))
        bas = datetime.datetime(y, m, d, hh, mm)
        if bas + datetime.timedelta(minutes=95) <= now <= bas + datetime.timedelta(hours=6): gerek = True
except Exception:
    gerek = True
print('gerekli' if gerek else 'atla')
gh = os.environ.get('GITHUB_OUTPUT')
if gh:
    with open(gh, 'a') as f: f.write(f"gerek={'1' if gerek else '0'}\n")
