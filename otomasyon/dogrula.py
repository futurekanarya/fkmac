"""Otomatik güncellemenin yayına doğrudan çıkıp çıkamayacağını denetler.
Önceki sürüm (git HEAD) ile yeni dosyaları karşılaştırır. Her şey yolundaysa 'guvenli=1' yazar;
şüpheli bir değişiklik varsa 'guvenli=0' ve nedenini yazar: o zaman iş akışı yayına almaz, onay isteği açar.
Kural: yeni maç, yeni gol, yeni sonuç, gelecek maç/saha değişikliği serbest. Bitmiş bir maçın skoru ya da
golleri değişirse, maç silinirse, oyuncu kayıtları azalırsa ya da veri dosyaları dışında bir şey değişirse durur."""
import json, os, re, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IZINLI = {'data.js', 'form.js', 'uyl.js', 'kariyer.js', 'milli.js', 'yayin.js', 'otomasyon/kisi.json', 'sitemap.xml', 'paylas.json', 'otomasyon/og.json'}
OG = re.compile(r'img/og/[pm]/[a-z0-9-]{1,80}\.jpg')  # paylaşım önizleme görselleri (otomasyon/sayfalar.py)

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
try:
    from guncelle import YABANCI  # TFF yabancı ad düzeltmeleri: eski kayıtları da aynı yazımla karşılaştır
except Exception:
    YABANCI = {}
adfix = lambda n: ' '.join(YABANCI.get(w, w) for w in n.split()) if n else n

def yukle(src, ad):
    """Dosyayı tarayıcı gibi çalıştırıp içindeki ad sabitini verir (uyl.js JSON değil, düz JavaScript). Okunamazsa None."""
    r = subprocess.run(['node', '-'], input=f'{src}\nprocess.stdout.write(JSON.stringify({ad}))', capture_output=True, text=True)
    return json.loads(r.stdout) if r.returncode == 0 and r.stdout else None

def eski(path):
    r = subprocess.run(['git', 'show', 'HEAD:' + path], cwd=ROOT, capture_output=True)
    return r.stdout.decode('utf-8') if r.returncode == 0 else ''

def etiket(m):
    sk = f"Fenerbahçe {m['fb']}-{m['op']} {m['o']}" if m.get('h') else f"{m['o']} {m['op']}-{m['fb']} Fenerbahçe"
    return f"{m['c']} · {m['d'][:5]} · {sk}"

def gol_listesi(D, mid):
    L = [g for g in D['G'] if g['m'] == mid]
    L.sort(key=lambda g: (g.get('n') if g.get('n') is not None else 999, g.get('mi') or ''))
    return [{'dk': g.get('mi') or '', 'ad': adfix(g.get('pid') or g.get('p') or ''), 'biz': bool(g.get('fb')), 'kk': bool(g.get('own'))} for g in L]

def main():
    neden = []
    detay = []  # e-posta için: ne değişecek (önce / sonra)
    deg = subprocess.run(['git', 'status', '--porcelain', '--untracked-files=all'], cwd=ROOT, capture_output=True, text=True).stdout.splitlines()
    for ln in deg:
        f = ln[3:].strip().strip('"')
        if f.startswith('otomasyon/rapor') or f.startswith('otomasyon/__pycache__'): continue
        if f in IZINLI: continue
        if OG.fullmatch(f):
            yol = os.path.join(ROOT, f)
            if os.path.exists(yol) and (os.path.getsize(yol) > 400_000 or open(yol, 'rb').read(3) != b'\xff\xd8\xff'): neden.append(f'önizleme görseli olağan dışı: {f}')
            continue
        neden.append(f'izin verilmeyen dosya değişti: {f}')
    if os.path.exists(os.path.join(ROOT, 'paylas.json')):
        try:
            pj = json.load(open(os.path.join(ROOT, 'paylas.json'), encoding='utf-8'))
            if len(pj.get('p', {})) < 50 or len(pj.get('m', {})) < 20: neden.append('paylas.json eksik görünüyor')
        except Exception: neden.append('paylas.json okunamadı')
    # dosyalar tarayıcıda çalışır mı
    for f in ['data.js', 'form.js', 'uyl.js', 'kariyer.js', 'milli.js', 'yayin.js']:
        if os.path.exists(os.path.join(ROOT, f)):
            r = subprocess.run(['node', '--check', os.path.join(ROOT, f)], capture_output=True, text=True)
            if r.returncode: neden.append(f'{f} sözdizimi hatalı')
    yeni_src = open(os.path.join(ROOT, 'data.js'), encoding='utf-8').read(); eski_src = eski('data.js')
    try:
        Y, E = yukle(yeni_src, 'DATA'), yukle(eski_src, 'DATA')
        YU = yukle(yeni_src, 'UP')
    except Exception as e:
        Y = E = YU = None; neden.append(f'data.js okunamadı ({e})')
    # karşılaştırma yapılamıyorsa asla 'güvenli' denmez
    if not Y or not E: neden.append('data.js karşılaştırılamadı: maç verisi (DATA) bulunamadı')
    if YU is None: neden.append('data.js denetlenemedi: gelecek maç listesi (UP) bulunamadı')
    if Y and E:
        Ym = {m['id']: m for m in Y['M']}
        for m in E['M']:
            n = Ym.get(m['id'])
            if not n:
                neden.append(f"maç silindi: {m['c']} {m['d']} {m['o']}")
                detay.append({'tur': 'silindi', 'mac': etiket(m)}); continue
            if (m['fb'], m['op']) != (n['fb'], n['op']):
                neden.append(f"bitmiş maçın skoru değişti: {m['c']} {m['d']} {m['o']} {m['fb']}-{m['op']} → {n['fb']}-{n['op']}")
                detay.append({'tur': 'skor', 'mac': etiket(m), 'once': etiket(m), 'sonra': etiket(n)})
            gE = sorted((adfix(g.get('pid') or g.get('p') or ''), g.get('mi')) for g in E['G'] if g['m'] == m['id'] and g.get('fb'))
            gY = sorted((g.get('pid') or g.get('p') or '', g.get('mi')) for g in Y['G'] if g['m'] == m['id'] and g.get('fb'))
            # Instagram'dan dakikasız girilmiş gol TFF'den dakikasıyla gelirse sorun değil: golcüler aynı, eski dakikalar korunmuş olmalı
            if gE and (sorted(x[0] for x in gE) != sorted(x[0] for x in gY) or any(mi and (p, mi) not in gY for p, mi in gE)):
                neden.append(f"bitmiş maçın golleri değişti: {m['c']} {m['d']} {m['o']}")
                detay.append({'tur': 'gol', 'mac': etiket(n), 'once': gol_listesi(E, m['id']), 'sonra': gol_listesi(Y, m['id'])})
            # rakip golleri: eksilmesin, yazılmış golcü kaybolmasın (yeni ad ya da dakika eklenmesi serbest)
            rE = [adfix(g.get('p') or '') for g in E['G'] if g['m'] == m['id'] and not g.get('fb')]
            rY = [adfix(g.get('p') or '') for g in Y['G'] if g['m'] == m['id'] and not g.get('fb')]
            if len(rY) < len(rE) or any(p and rE.count(p) > rY.count(p) for p in rE):
                neden.append(f"bitmiş maçın rakip golleri değişti: {m['c']} {m['d']} {m['o']}")
                detay.append({'tur': 'gol', 'mac': etiket(n), 'once': gol_listesi(E, m['id']), 'sonra': gol_listesi(Y, m['id'])})
        if len(Y['A']) < len(E['A']): neden.append(f"oyuncu kayıtları azaldı ({len(E['A'])} → {len(Y['A'])})")
        for m in Y['M']:
            if not (0 <= m['fb'] <= 30 and 0 <= m['op'] <= 30): neden.append(f"olağan dışı skor: {m['c']} {m['d']} {m['fb']}-{m['op']}")
        if YU is not None and len(YU) == 0 and len(yukle(eski_src, 'UP') or []) > 3: neden.append('gelecek maç listesi birden boşaldı')
    # UEFA: bitmiş maç skoru değişmesin
    try:
        uy, ue = yukle(open(os.path.join(ROOT, 'uyl.js'), encoding='utf-8').read(), 'UYL'), yukle(eski('uyl.js'), 'UYL')
        if not uy or not ue: neden.append('uyl.js karşılaştırılamadı: UEFA verisi bulunamadı')
        else:
            Ui = {m['id']: m for m in uy['M']}
            for m in ue['M']:
                n = Ui.get(m['id'])
                if not n: neden.append(f"UEFA maçı silindi: {m['d']} {m['o']}")
                elif (m.get('fb'), m.get('op')) != (n.get('fb'), n.get('op')): neden.append(f"UEFA bitmiş maç skoru değişti: {m['d']} {m['o']}")
    except Exception as e:
        neden.append(f'uyl.js denetlenemedi ({e})')
    # milli maçlar ve yayın linkleri: dosya okunuyor mu, kayıt kaybı var mı
    for f, ad in (('milli.js', 'MIL'), ('yayin.js', 'YAY')):
        try:
            n, e = yukle(open(os.path.join(ROOT, f), encoding='utf-8').read(), ad), yukle(eski(f), ad)
            if n is None: neden.append(f'{f} okunamadı')
            elif e and len(n) < len(e): neden.append(f'{f} kayıtları azaldı ({len(e)} → {len(n)})')
        except Exception as x: neden.append(f'{f} denetlenemedi ({x})')
    guvenli = not neden
    print('GÜVENLİ' if guvenli else 'ONAY GEREKİYOR:\n- ' + '\n- '.join(neden))
    gh = os.environ.get('GITHUB_OUTPUT')
    if gh:
        with open(gh, 'a') as f: f.write(f"guvenli={'1' if guvenli else '0'}\n")
    with open(os.path.join(ROOT, 'otomasyon', 'dogrulama.json'), 'w', encoding='utf-8') as f:
        json.dump({'guvenli': guvenli, 'neden': neden, 'detay': detay}, f, ensure_ascii=False, indent=1)
    with open(os.path.join(ROOT, 'otomasyon', 'dogrulama.txt'), 'w', encoding='utf-8') as f:
        f.write('Güvenli: yayına doğrudan alındı.\n' if guvenli else 'Onay gerekiyor:\n- ' + '\n- '.join(neden) + '\n')

if __name__ == '__main__':
    main()
