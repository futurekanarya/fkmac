"""Maçın oyuncusu oylaması: açık oylamaları ve adayları oylama.json'a yazar.

Oylama, maç başlangıcından 2 saat sonra (yaklaşık maç sonu) başlar ve 24 saat açık kalır.
Adaylar: maçta oynayan Fenerbahçe oyuncuları (DATA.A, oynadı=1). Sonuç ya da kadro henüz
girilmemiş maç listeye girmez. Sunucu (functions/api/oy) oy kabul ederken bu dosyaya bakar.

  python3 otomasyon/oylama.py                 # normal
  python3 otomasyon/oylama.py --test 320409   # test sürümü: bu maçı şimdiden 24 saatliğine aç
"""
import datetime as dt, json, os, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TR = dt.timezone(dt.timedelta(hours=3))


def main():
    kod = open(os.path.join(ROOT, 'data.js'), encoding='utf-8').read() + '\nprocess.stdout.write(JSON.stringify(DATA));'
    D = json.loads(subprocess.run(['node', '-e', kod], capture_output=True, text=True, check=True).stdout)
    simdi = dt.datetime.now(TR)
    test = sys.argv[sys.argv.index('--test') + 1] if '--test' in sys.argv else None
    oyn = {}
    for a in D.get('A', []):
        if len(a) > 7 and a[7]:
            oyn.setdefault(a[0], []).append(a[1])
    out = {}
    for m in D['M']:
        if m.get('fb') is None or m['id'] not in oyn:
            continue
        g, ay, y = map(int, m['d'].split('.'))
        sa, dk = map(int, (m.get('t') or '12:00').split(':'))
        bas = dt.datetime(y, ay, g, sa, dk, tzinfo=TR) + dt.timedelta(hours=2)
        bit = bas + dt.timedelta(hours=24)
        if m['id'] == test:
            bas, bit = simdi - dt.timedelta(minutes=1), simdi + dt.timedelta(hours=24)
        if bas <= simdi < bit:
            out[m['id']] = {'b': int(bit.timestamp()), 'a': sorted(set(oyn[m['id']]), key=oyn[m['id']].index)}
    yol = os.path.join(ROOT, 'oylama.json')
    eski = open(yol, encoding='utf-8').read() if os.path.exists(yol) else ''
    yeni = json.dumps({'m': out}, ensure_ascii=False, separators=(',', ':'))
    if yeni != eski:
        open(yol, 'w', encoding='utf-8').write(yeni)
    print(f'{len(out)} açık oylama')


if __name__ == '__main__':
    main()
