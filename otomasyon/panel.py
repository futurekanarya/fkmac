"""Yönetim panelinden gelen istekleri uygular (GitHub Actions · panel.yml).
İstekler otomasyon/panel/istek/*.json dosyalarındadır; sırayla işlenir, sonra silinir.
Türler:
  ilk11  {id, dz:[[kaleci],[defans sağdan sola],...], yd:[yedekler]}         → ilk11.js IK
  ilk11sil {id}                                                                 → ilk11.js IK'den çıkar
  detay  {id, d?, t?, kanal?, link?}                                            → data.js UP, yayin.js YAY
  oyuncu {ad, pos?, pos2?, foto? (base64 jpeg/png/webp), fotoSil?}             → pos.js POS/POS2, foto.js PH, photos/
  bitir  {id, canli:{s:[fb,rakip], iy?, g:[[dk,golcü,asist]], d?, k?}, td?}     → data.js M/G/A/C, kariyer-ek.js ASEK
         golcü 'rakip' = rakip golü, 'kk' = rakibin kendi kalesine (bizim golümüz)
Sonuç otomasyon/panel/sonuc.json'a yazılır. Hata olursa veri dosyaları eski hâline döner, istek panel/hata/ altına taşınır.
"""
import glob, json, os, re, shutil, subprocess, sys, time

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IST = os.path.join(ROOT, 'otomasyon', 'panel', 'istek')
HATA = os.path.join(ROOT, 'otomasyon', 'panel', 'hata')
SONUC = os.path.join(ROOT, 'otomasyon', 'panel', 'sonuc.json')
DOSYALAR = ['data.js', 'ilk11.js', 'canli.js', 'yayin.js', 'kariyer-ek.js', 'pos.js', 'foto.js']
TD0 = {'U19': 'Mustafa Ertem', 'U17': 'Cengiz Aydın', 'U16': 'Tayfun Seven', 'U15': 'Oğuz Mataracı', 'U14': 'Hakan Tecimer'}
SURE = {'U14': 80, 'U15': 80}  # maç süresi (dakika); diğer yaş grupları 90
J = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':'))


def oku(p):
    with open(os.path.join(ROOT, p), encoding='utf-8') as f:
        return f.read()


def yaz(p, s):
    with open(os.path.join(ROOT, p), 'w', encoding='utf-8') as f:
        f.write(s)


# ---- küçük JS sözlük dosyaları (const AD={ ... };) ----
def js_nesne(dosya, ad):
    """Dosyadaki const AD={...} nesnesini node ile okur (tek tırnaklı yazımlar dahil)."""
    kod = oku(dosya) + f'\n;process.stdout.write(JSON.stringify(typeof {ad}==="undefined"?null:{ad}))'
    r = subprocess.run(['node', '-'], input=kod, capture_output=True, text=True, cwd=ROOT)
    if r.returncode:
        raise RuntimeError(f'{dosya} okunamadı: {r.stderr[:200]}')
    return json.loads(r.stdout)


def js_nesne_yaz(dosya, ad, nesne):
    s = oku(dosya)
    bas = s.index('const ' + ad + '={')
    son = s.index('\n};', bas) if '\n};' in s[bas:] else s.index('};', bas)
    son = s.index('};', son) + 2
    if nesne:
        govde = ',\n'.join(f'{J(k)}:{J(v)}' for k, v in nesne.items())
        yeni = f'const {ad}={{\n{govde}\n}};'
    else:
        yeni = f'const {ad}={{\n}};'
    yaz(dosya, s[:bas] + yeni + s[son:])


# ---- data.js ----
def data_oku():
    s = oku('data.js')
    i = s.index('{', s.index('const DATA'))
    d, e = json.JSONDecoder().raw_decode(s[i:])
    e += i
    u0 = s.index('const UP=[', e)
    u1 = u0 + len('const UP=')
    up, ue = json.JSONDecoder().raw_decode(s[u1:])
    ue += u1
    return s, d, (i, e), up, (u0, ue)


def data_yaz(s, d, de, up, ue):
    i, e = de
    u0, u1 = ue
    ups = 'const UP=' + ('[\n' + ',\n'.join(J(x) for x in up) + ']' if up else '[]')
    yeni = s[:i] + J(d) + s[e:u0] + ups + s[u1:]
    yaz('data.js', yeni)


def dk_n(mi):
    m = re.match(r'^(\d{1,3})', str(mi or ''))
    return int(m.group(1)) if m else None


# ---- istekler ----
def ilk11(q, oz):
    IK = js_nesne('ilk11.js', 'IK') or {}
    v = {'dz': q['dz']}
    if q.get('yd'):
        v['yd'] = ', '.join(q['yd'])
    IK[q['id']] = v
    js_nesne_yaz('ilk11.js', 'IK', IK)
    oz.append(f"ilk 11 kaydedildi ({q['id']})")


def ilk11sil(q, oz):
    IK = js_nesne('ilk11.js', 'IK') or {}
    if q['id'] in IK:
        IK.pop(q['id'])
        js_nesne_yaz('ilk11.js', 'IK', IK)
    oz.append(f"ilk 11 silindi ({q['id']})")


SIL, YENI = [], []  # istek başarılı olunca silinecek / başarısız olursa geri alınacak foto dosyaları
TR = str.maketrans('çğıöşüâîûÇĞİÖŞÜÂÎÛ', 'cgiosuaiuCGIOSUAIU')


def slug(ad):
    return re.sub(r'[^a-z0-9]+', '-', ad.translate(TR).lower()).strip('-')


def oyuncu(q, oz):
    ad = q['ad'].strip()
    yap = []
    if 'pos' in q or 'pos2' in q:
        for anahtar, ad_ in (('pos', 'POS'), ('pos2', 'POS2')):
            if anahtar not in q:
                continue
            P = js_nesne('pos.js', ad_) or {}
            if q[anahtar]:
                P[ad] = q[anahtar]
            else:
                P.pop(ad, None)
            js_nesne_yaz('pos.js', ad_, P)
        yap.append('mevki')
    PH = js_nesne('foto.js', 'PH') or {}
    eski = PH.get(ad)
    if q.get('foto') or q.get('fotoSil'):
        if q.get('foto'):
            import base64, io
            from PIL import Image
            ham = base64.b64decode(q['foto'], validate=True)
            if len(ham) > 300000:
                raise RuntimeError('fotoğraf çok büyük')
            im = Image.open(io.BytesIO(ham))
            if im.format not in ('JPEG', 'PNG', 'WEBP'):
                raise RuntimeError('fotoğraf biçimi desteklenmiyor')
            im = im.convert('RGB')
            k = min(im.size)
            l, t = (im.width - k) // 2, (im.height - k) // 2
            im = im.crop((l, t, l + k, t + k)).resize((360, 360), Image.LANCZOS)
            dosya = f"{slug(ad)}-{time.strftime('%y%m%d%H%M')}"
            im.save(os.path.join(ROOT, 'photos', dosya + '.webp'), 'WEBP', quality=86, method=6)
            YENI.append(os.path.join(ROOT, 'photos', dosya + '.webp'))
            PH[ad] = dosya
            yap.append('fotoğraf')
        else:
            PH.pop(ad, None)
            yap.append('fotoğraf silindi')
        js_nesne_yaz('foto.js', 'PH', PH)
        # eski dosya artık kullanılmıyorsa sil
        if eski and eski not in PH.values():
            yol = os.path.join(ROOT, 'photos', eski if re.search(r'\.\w+$', eski) else eski + '.webp')
            if os.path.isfile(yol) and os.path.dirname(os.path.realpath(yol)) == os.path.realpath(os.path.join(ROOT, 'photos')):
                SIL.append(yol)
    oz.append(f"{ad}: {', '.join(yap) or 'değişiklik yok'}")


def geri(q, oz):
    """Kaydedilmiş sonucu geri alır: maç sonuçlardan çıkar, fikstüre döner (son 14 gün)."""
    import datetime as _dt
    s, d, de, up, ue = data_oku()
    mid = q['id']
    m = next((x for x in d['M'] if x['id'] == mid), None)
    if not m:
        raise RuntimeError(f'kayıtlı maç bulunamadı: {mid}')
    g, a, y = m['d'].split('.')
    if (_dt.date.today() - _dt.date(int(y), int(a), int(g))).days > 14:
        raise RuntimeError('14 günden eski kayıt geri alınamaz')
    d['M'] = [x for x in d['M'] if x['id'] != mid]
    d['G'] = [x for x in d['G'] if x['m'] != mid]
    d['A'] = [x for x in d['A'] if x[0] != mid]
    d['C'] = [x for x in d['C'] if x['m'] != mid]
    u = {k: m[k] for k in ('c', 'd', 't', 'h', 'o') if k in m}
    u['id'] = mid
    for k in ('w', 'v'):
        if m.get(k):
            u[k] = m[k]
    up.append(u)
    up.sort(key=lambda x: (x['d'][6:] + x['d'][3:5] + x['d'][:2], x.get('t') or ''))
    data_yaz(s, d, de, up, ue)
    AS = js_nesne('kariyer-ek.js', 'ASEK') or {}
    if mid in AS:
        AS.pop(mid)
        js_nesne_yaz('kariyer-ek.js', 'ASEK', AS)
    bd = os.path.join(ROOT, 'otomasyon', 'bildirim-durum.json')
    if os.path.exists(bd):  # yeniden kaydedilince sonuç bildirimi yine gitsin
        b = json.load(open(bd, encoding='utf-8'))
        for k, v in b.items():
            if isinstance(v, list) and mid in v:
                v.remove(mid)
        json.dump(b, open(bd, 'w', encoding='utf-8'), ensure_ascii=False)
    oz.append(f"{m['c']} {m['o']} kaydı geri alındı")


def detay(q, oz):
    s, d, de, up, ue = data_oku()
    u = next((x for x in up if x.get('id') == q['id']), None)
    if not u:
        raise RuntimeError(f"maç bulunamadı: {q['id']}")
    eski_anahtar = f"{u['d']} {u['o']}"
    # el: elle değiştirilen gün/saatin TFF'deki değeri. Durduğu sürece guncelle.py o alanı ezmez.
    el = dict(u.get('el') or {})
    for k in ('d', 't'):
        v = q.get(k)
        if v is None or (k == 'd' and not v) or v == u.get(k):
            continue
        el.setdefault(k, u.get(k, ''))
        if el[k] == v:
            del el[k]  # TFF'deki değere geri dönüldü
        u[k] = v
    u.pop('el', None)
    if el:
        u['el'] = el
    up.sort(key=lambda x: (x['d'][6:] + x['d'][3:5] + x['d'][:2], x.get('t') or ''))
    data_yaz(s, d, de, up, ue)
    YAY = js_nesne('yayin.js', 'YAY') or {}
    yeni_anahtar = f"{u['d']} {u['o']}"
    if eski_anahtar != yeni_anahtar and eski_anahtar in YAY:
        YAY[yeni_anahtar] = YAY.pop(eski_anahtar)
    if 'kanal' in q and q['kanal'] is not None:
        if q['kanal'] == '':
            YAY.pop(yeni_anahtar, None)
        else:
            YAY[yeni_anahtar] = [q['kanal']] + ([q['link']] if q.get('link') else [])
    js_nesne_yaz('yayin.js', 'YAY', YAY)
    oz.append(f"{u['c']} {u['o']} maç bilgisi güncellendi")


def asistler(goller):
    """Golcü → asist. Aynı oyuncunun birden çok golü varsa gol sırasıyla liste (asistsiz gol ''); app.js dakikaya göre eşler."""
    say = {}
    for g in sorted(goller, key=lambda g: 999 if dk_n(str(g[0]).strip()) is None else dk_n(str(g[0]).strip())):
        if g[1] not in ('rakip', 'kk'):
            say.setdefault(g[1], []).append(g[2] if len(g) > 2 and g[2] else '')
    return {p: L[0] if len(L) == 1 else L for p, L in say.items() if any(L)}


def bitir(q, oz):
    s, d, de, up, ue = data_oku()
    mid = q['id']
    u = next((x for x in up if x.get('id') == mid), None)
    if not u:
        raise RuntimeError(f'maç bulunamadı ya da zaten girilmiş: {mid}')
    if any(m['id'] == mid for m in d['M']):
        raise RuntimeError(f'maç zaten sitede: {mid}')
    cv = q['canli']
    IK = js_nesne('ilk11.js', 'IK') or {}
    ik = IK.get(mid) or {}
    dz = ik.get('dz')
    goller = cv.get('g') or []
    dakikali = all(str(g[0]).strip() for g in goller) if goller else True
    M = {'id': mid, 'c': u['c']}
    w = u.get('w') or (lambda x: int(x.group(1)) if x else None)(re.match(r'(\d+)\. hafta', u.get('n', '')))
    if w:
        M['w'] = w
    M.update({'d': u['d'], 't': u.get('t', ''), 'h': u['h'], 'o': u['o'], 'fb': cv['s'][0], 'op': cv['s'][1],
              'v': u.get('v', ''), 'td': q.get('td') or TD0.get(u['c'], '')})
    M['st'] = ('Skor ve golcüler oyuncumuzdan; ' +
               ('yedekler ve kartlar TFF\'den gelecek' if dakikali else 'dakikalar, yedekler ve kartlar TFF\'den gelecek'))
    if dz:
        M['ka'] = 'ig'
        M['dz'] = dz
    G = []
    for g in goller:
        mi, p = str(g[0]).strip(), g[1]
        a = g[2] if len(g) > 2 else ''
        if p == 'rakip':
            G.append({'m': mid, 'c': u['c'], 'fb': False, 'p': 'Rakip oyuncu', 'mi': mi, 'n': dk_n(mi), 'k': '', 'own': False, 'ig': True, 'pid': None})
        elif p == 'kk':
            G.append({'m': mid, 'c': u['c'], 'fb': True, 'p': u['o'], 'mi': mi, 'n': dk_n(mi), 'k': 'K', 'own': True, 'ig': True, 'pid': None})
        else:
            G.append({'m': mid, 'c': u['c'], 'fb': True, 'p': p, 'mi': mi, 'n': dk_n(mi), 'k': '', 'own': False, 'ig': True, 'pid': p})
    fb_g = sum(1 for x in G if x['fb'])
    if G and (fb_g != cv['s'][0] or len(G) - fb_g != cv['s'][1]):
        # Skorla gol listesi tutmuyorsa yalnızca bizim gollerimiz tutarlı olmalı (rakip golleri girilmemiş olabilir)
        if fb_g != cv['s'][0]:
            raise RuntimeError(f"gol sayısı skorla tutmuyor: {fb_g} gol, skor {cv['s'][0]}")
        G = [x for x in G if x['fb']]
    A = []
    if dz:
        cik = {}
        gir = []
        for x in cv.get('d') or []:
            n = dk_n(x[0]) or 0
            cik[x[1]] = n
            gir.append((x[2], n))
        for x in cv.get('k') or []:  # kırmızı kart (çift sarı da) gören oyuncunun süresi o dakikada biter
            if len(x) > 2 and x[2] != 'sarı' and dk_n(x[0]) is not None:
                cik[x[1]] = dk_n(x[0])
        sure = SURE.get(u['c'], 90)
        for p in [p for row in dz for p in row]:
            A.append([mid, p, None, 1, 0, cik.get(p), cik.get(p, sure), 1])
        for p, n in gir:
            A.append([mid, p, None, 0, n, cik.get(p), max(cik.get(p, sure) - n, 1), 1])
    C = []
    for x in cv.get('k') or []:
        if x[1] == 'rakip':
            continue
        C.append({'m': mid, 'c': u['c'], 'fb': True, 'p': x[1], 'mi': str(x[0]), 'k': x[2] if len(x) > 2 else 'sarı'})
    d['M'].append(M)
    d['G'] += G
    d['A'] += A
    d['C'] += C
    up = [x for x in up if x.get('id') != mid]
    data_yaz(s, d, de, up, ue)
    if mid in IK:
        IK.pop(mid)
        js_nesne_yaz('ilk11.js', 'IK', IK)
    CN = js_nesne('canli.js', 'CN') or {}
    if mid in CN:
        CN.pop(mid)
        js_nesne_yaz('canli.js', 'CN', CN)
    asist = asistler(goller)
    if asist:
        AS = js_nesne('kariyer-ek.js', 'ASEK') or {}
        AS[mid] = {**AS.get(mid, {}), **asist}
        js_nesne_yaz('kariyer-ek.js', 'ASEK', AS)
    sk = f"{cv['s'][0]}-{cv['s'][1]}"
    oz.append(f"{u['c']} {u['o']} {sk} sonucu kaydedildi")


def denetle():
    """Değişen dosyalar tarayıcıda hatasız yükleniyor mu ve veri tutarlı mı."""
    kod = ''.join(oku(p) + '\n;' for p in DOSYALAR) + r'''
const ok=(c,m)=>{if(!c){console.error(m);process.exit(1)}};
ok(Array.isArray(DATA.M)&&Array.isArray(DATA.G)&&Array.isArray(DATA.A)&&Array.isArray(UP),'veri yapısı');
const ids=new Set();for(const m of DATA.M){ok(!ids.has(m.id),'çift maç '+m.id);ids.add(m.id);ok(typeof m.fb==='number'||m.fb==null,'skor '+m.id)}
for(const u of UP)ok(!ids.has(u.id),'hem fikstürde hem sonuçta: '+u.id);
for(const g of DATA.G)ok(ids.has(g.m),'maçı olmayan gol: '+g.m);
ok(typeof IK==='object'&&typeof CN==='object'&&typeof YAY==='object'&&typeof ASEK==='object'&&typeof POS==='object'&&typeof POS2==='object'&&typeof PH==='object','sözlükler');
'''
    r = subprocess.run(['node', '-'], input=kod, capture_output=True, text=True, cwd=ROOT)
    if r.returncode:
        raise RuntimeError('denetim: ' + (r.stderr.strip().splitlines() or ['?'])[-1][:200])


def main():
    dosyalar = sorted(glob.glob(os.path.join(IST, '*.json')))
    if not dosyalar:
        print('istek yok')
        return
    yedek = {p: oku(p) for p in DOSYALAR}
    oz, hata = [], []
    for f in dosyalar:
        try:
            with open(f, encoding='utf-8') as h:
                q = json.load(h)
            tur = q.get('tur')
            if tur == 'ilk11':
                ilk11(q, oz)
            elif tur == 'ilk11sil':
                ilk11sil(q, oz)
            elif tur == 'oyuncu':
                oyuncu(q, oz)
            elif tur == 'geri':
                geri(q, oz)
            elif tur == 'detay':
                detay(q, oz)
            elif tur == 'bitir':
                bitir(q, oz)
            else:
                raise RuntimeError(f'bilinmeyen istek: {tur}')
            denetle()
            for y in SIL:
                if os.path.isfile(y):
                    os.remove(y)
            SIL.clear(); YENI.clear()
            yedek = {p: oku(p) for p in DOSYALAR}  # bu istek sağlam: yeni hâl
            os.remove(f)
        except Exception as e:
            for p, s in yedek.items():
                yaz(p, s)  # yalnızca bu isteği geri al
            for y in YENI:
                if os.path.isfile(y):
                    os.remove(y)
            SIL.clear(); YENI.clear()
            os.makedirs(HATA, exist_ok=True)
            shutil.move(f, os.path.join(HATA, os.path.basename(f)))
            hata.append(f'{os.path.basename(f)}: {e}')
    if any(x for x in oz if 'sonucu' in x or 'bilgisi' in x or 'fotoğraf' in x or 'geri alındı' in x):
        try:
            subprocess.run([sys.executable, os.path.join(ROOT, 'otomasyon', 'sayfalar.py')], cwd=ROOT, check=True, capture_output=True)
        except Exception as e:
            hata.append(f'sayfalar.py: {e}')
    with open(SONUC, 'w', encoding='utf-8') as h:
        json.dump({'z': int(time.time()), 'tamam': oz, 'hata': hata}, h, ensure_ascii=False, indent=1)
    print('\n'.join(oz + ['HATA ' + x for x in hata]))


if __name__ == '__main__':
    main()
