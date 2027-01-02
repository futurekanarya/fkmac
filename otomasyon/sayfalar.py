"""Oyuncu ve maç sayfaları için paylaşım önizlemesi ve site haritası üretir.

Çıktılar (hepsi sitenin kökünde, yayına çıkar):
  paylas.json      : /oyuncu/<slug>/ ve /mac/<id>/ için başlık, açıklama ve görsel. functions/oyuncu ve functions/mac okur.
  img/og/p/*.jpg   : oyuncu kartları (1200x630)
  img/og/m/*.jpg   : maç kartları (1200x630)
  sitemap.xml      : ana sayfa, kategoriler, SSS, gizlilik, bütün oyuncu ve maç sayfaları
Görseller yalnızca içerikleri değişince yeniden çizilir (otomasyon/og.json'daki özetlerle karşılaştırılır).
Oyuncu kartında değişen istatistik yok (ad, fotoğraf, kategori, mevki); istatistikler yalnızca açıklama metninde.
Kullanım: python3 otomasyon/sayfalar.py
"""
import urllib.parse
import hashlib, json, os, re, subprocess, sys, unicodedata

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = 'https://fkmac.com'
FONT = os.path.join(ROOT, 'otomasyon', 'font')
OGDIR = os.path.join(ROOT, 'img', 'og')
OGJ = os.path.join(ROOT, 'otomasyon', 'og.json')
CIZIM = 3  # çizim sürümü: tasarım değişince artır, bütün görseller yeniden çizilir
PN = {'KL': 'Kaleci', 'DF': 'Defans', 'OS': 'Orta saha', 'FV': 'Forvet'}
LIG = {'U19': 'U19 PAF Ligi', 'U17': 'U17 Gelişim Ligi', 'U16': 'U16 Gelişim Ligi', 'U15': 'U15 Gelişim Ligi', 'U14': 'U14 Gelişim Ligi'}


HF = lambda m: f"{m['w']}. hafta · " if m.get('w') else ''

def node_json(code):
    r = subprocess.run(['node', '-'], input=code, capture_output=True, text=True, check=True, cwd=ROOT)
    return json.loads(r.stdout)


def yukle():
    """Sitenin kendi dosyalarından veri, fotoğraf ve logo eşlemelerini okur."""
    return node_json(r"""
const fs=require('fs'),r=f=>fs.readFileSync(f,'utf8');
eval(r('data.js')+';global.DATA=DATA;global.UP=UP;');eval(r('uyl.js')+';global.UYL=UYL;');eval(r('pos.js')+';global.POS=POS;');eval(r('foto.js')+';global.PH=PH;');
try{eval(r('kariyer.js')+';'+(fs.existsSync('kariyer-ek.js')?r('kariyer-ek.js'):'')+';global.TF=TFFG;')}catch(e){global.TF={}}
const a=r('app.js'),g=n=>{const m=a.match(new RegExp('const '+n+'=(\\{[^\\n]*?\\});'));return m?eval('('+m[1]+')'):{}};
process.stdout.write(JSON.stringify({DATA,UP,UYL,POS,TF:global.TF||{},PH:global.PH||{},LOGO:g('LOGO')}));
""")


def slug(n):
    """app.js slugOf ile aynı: toLocaleLowerCase('tr') → ı→i → aksanları at → a-z0-9 dışını tire yap."""
    s = n.replace('I', 'ı').replace('İ', 'i').lower().replace('ı', 'i')
    s = ''.join(c for c in unicodedata.normalize('NFD', s) if unicodedata.category(c) != 'Mn')
    return re.sub(r'[^a-z0-9]+', '-', s).strip('-')


def mn(x):
    if isinstance(x, (int, float)): return x
    m = re.match(r'\d+', str(x or ''))
    return int(m.group()) if m else 0


def dk(d):
    return d[6:10] + d[3:5] + d[:2]


def esle(V):
    """Oyuncular: app.js players('ALL') ile aynı küme (lig kadroları + lig golcüleri); sayılara UEFA da eklenir."""
    D, U = V['DATA'], V['UYL']
    M = {m['id']: m for m in D['M']}
    P = {}
    def get(n): return P.setdefault(n, dict(n=n, mp=0, mn=0, g=0, cats=set(), ms=set(), uyl=0))
    kadro = {a[0] for a in D['A']}
    for mid, n, no, xi, inn, out, mins, pl in D['A']:
        p = get(n); p['cats'].add(M[mid]['c'])
        if pl: p['mp'] += 1; p['ms'].add(mid); p['mn'] += mins or 0
    for g in D['G']:
        if not g.get('pid'): continue
        p = get(g['pid']); p['g'] += 1; p['cats'].add(g['c'])
        if g['m'] not in kadro and g['m'] not in p['ms']: p['ms'].add(g['m']); p['mp'] += 1
    for p in P.values(): p['lig'] = set(p['cats'])
    # UEFA Gençlik Ligi (yalnızca sayılar; sayfa kümesini değiştirmez)
    for m in U['M']:
        red = {c[1]: min(90, mn(c[0])) for c in m['c'] if c[2] != 'sarı'}
        def add(n, xi):
            if n not in P: return
            i = 0 if xi else None; o = None
            for t, ou, inn in m['sub']:
                if inn == n and i is None: i = t
                if ou == n: o = t
            if i is None: return
            e = o if o is not None else 90
            if n in red and red[n] >= i: e = min(e, red[n])
            p = P[n]; p['mp'] += 1; p['mn'] += max(0, e - i); p['uyl'] += 1; p['cats'].add('U19')
        for n in m['xi']: add(n, 1)
        for n in m['bench']: add(n, 0)
        for g in m['g']:
            if g[2] and g[1] in P: P[g[1]]['g'] += 1
    return P


def kat_sira(cats):
    return sorted(cats)


# ---------------------------------------------------------------- çizim
def ciz_hazirla():
    from PIL import Image, ImageDraw, ImageFont, ImageFilter
    F = lambda w, s: ImageFont.truetype(os.path.join(FONT, f'Inter-{w}.otf'), s)
    W, H = 1200, 630
    # zemin: sitenin lacivert tonları, sağda hafif halka ve altın şerit (img/og.jpg ile aynı dil)
    bg = Image.new('RGB', (W, H))
    px = bg.load()
    for x in range(W):
        for y in range(0, H, 1):
            t = x / W * .78 + y / H * .22
            px[x, y] = (int(8 + 14 * t), int(10 + 30 * t), int(40 + 118 * t))
    d = ImageDraw.Draw(bg)
    d.ellipse((800, 60, 1330, 590), outline=(54, 70, 190), width=3)
    d.rectangle((W - 22, 0, W, H), fill=(138, 115, 70))
    fk = Image.open(os.path.join(ROOT, 'logos', 'fk.png')).convert('RGBA')
    fk = fk.resize((int(fk.width * 58 / fk.height), 58), Image.LANCZOS)
    return dict(Image=Image, ImageDraw=ImageDraw, ImageFilter=ImageFilter, F=F, W=W, H=H, bg=bg, fk=fk)


def imza(C, im):
    d = C['ImageDraw'].Draw(im)
    im.paste(C['fk'], (70, 532), C['fk'])
    x = 70 + C['fk'].width + 16
    d.text((x, 534), 'Maç Merkezi', font=C['F']('Bold', 30), fill='white')
    d.text((x, 570), 'fkmac.com', font=C['F']('SemiBold', 22), fill=(201, 180, 120))


def sigdir(d, metin, font_ad, boyut, genislik, C, en_kucuk=40):
    while boyut > en_kucuk and d.textlength(metin, font=C['F'](font_ad, boyut)) > genislik: boyut -= 2
    return C['F'](font_ad, boyut)


def satirla(d, metin, font, genislik):
    """Adı en fazla iki satıra böler."""
    w = metin.split()
    if d.textlength(metin, font=font) <= genislik or len(w) < 2: return [metin]
    for i in range(len(w) - 1, 0, -1):
        a, b = ' '.join(w[:i]), ' '.join(w[i:])
        if d.textlength(a, font=font) <= genislik and d.textlength(b, font=font) <= genislik: return [a, b]
    return [' '.join(w[:-1]), w[-1]]


def daire(C, src, cap):
    Image = C['Image']
    im = Image.open(src).convert('RGB')
    s = min(im.size); im = im.crop(((im.width - s) // 2, (im.height - s) // 2, (im.width + s) // 2, (im.height + s) // 2)).resize((cap, cap), Image.LANCZOS)
    m = Image.new('L', (cap * 4, cap * 4), 0); C['ImageDraw'].Draw(m).ellipse((0, 0, cap * 4 - 1, cap * 4 - 1), fill=255)
    return im, m.resize((cap, cap), Image.LANCZOS)


def bas_harf(n):
    p = [w for w in re.sub(r'^(FK|FC) ', '', n).split() if w]
    return ''.join(w[0] for w in p[:2]).upper()


def oyuncu_karti(C, p, foto, yol):
    Image, ImageDraw = C['Image'], C['ImageDraw']
    im = C['bg'].copy(); d = ImageDraw.Draw(im)
    cap, cx, cy = 300, 70, 112
    d.ellipse((cx - 8, cy - 8, cx + cap + 8, cy + cap + 8), fill=(253, 185, 30))
    if foto:
        f, m = daire(C, foto, cap); im.paste(f, (cx, cy), m)
    else:
        d.ellipse((cx, cy, cx + cap, cy + cap), fill=(22, 36, 120))
        fnt = C['F']('Black', 112); t = bas_harf(p['n'])
        d.text((cx + cap / 2, cy + cap / 2), t, font=fnt, fill='white', anchor='mm')
    x0, gen = 430, 1200 - 430 - 70
    d.text((x0, 128), 'FENERBAHÇE ALTYAPISI', font=C['F']('Bold', 26), fill=(253, 185, 30))
    fnt = C['F']('Black', 74)
    L = satirla(d, p['n'], fnt, gen)
    if len(L) == 1: fnt = sigdir(d, L[0], 'Black', 74, gen, C)
    else: fnt = C['F']('Black', min(74, *[sigdir(d, s, 'Black', 74, gen, C).size for s in L]))
    y = 172
    for s in L:
        d.text((x0, y), s, font=fnt, fill='white'); y += int(fnt.size * 1.08)
    alt = ' · '.join(x for x in [' · '.join(kat_sira(p['cats'])), p.get('pos')] if x)
    d.text((x0, y + 16), alt, font=C['F']('SemiBold', 32), fill=(201, 209, 255))
    imza(C, im)
    im.save(yol, 'JPEG', quality=84, optimize=True, progressive=True)


def logo_ciz(C, im, takim, LOGO, x, y, s):
    d = C['ImageDraw'].Draw(im)
    f = LOGO.get(takim)
    yol = f and os.path.join(ROOT, 'logos', f + '.png')
    if yol and not os.path.exists(yol): yol = os.path.join(ROOT, 'logos', f + '.webp')
    if yol and os.path.exists(yol):
        lg = C['Image'].open(yol).convert('RGBA'); r = s / max(lg.size)
        lg = lg.resize((max(1, int(lg.width * r)), max(1, int(lg.height * r))), C['Image'].LANCZOS)
        # hafif gölge
        sh = C['Image'].new('RGBA', lg.size, (0, 0, 0, 0)); sh.putalpha(lg.split()[3].point(lambda a: int(a * .45)))
        sh = sh.filter(C['ImageFilter'].GaussianBlur(8))
        im.paste((0, 0, 0), (x + (s - lg.width) // 2 + 4, y + (s - lg.height) // 2 + 8), sh)
        im.paste(lg, (x + (s - lg.width) // 2, y + (s - lg.height) // 2), lg)
    else:
        d.ellipse((x + 10, y + 10, x + s - 10, y + s - 10), fill=(22, 36, 120), outline=(70, 90, 200), width=3)
        d.text((x + s / 2, y + s / 2), bas_harf(takim), font=C['F']('Black', s // 3), fill='white', anchor='mm')


def mac_karti(C, k, LOGO, yol):
    im = C['bg'].copy(); d = C['ImageDraw'].Draw(im)
    W = C['W']; orta = (W - 22) / 2
    d.text((orta, 70), k['ust'], font=sigdir(d, k['ust'], 'Bold', 30, 1000, C, 22), fill=(253, 185, 30), anchor='mm')
    s, ly = 190, 140
    ev, dep = k['ev'], k['dep']
    logo_ciz(C, im, ev, LOGO, int(orta - 330 - s / 2), ly, s)
    logo_ciz(C, im, dep, LOGO, int(orta + 330 - s / 2), ly, s)
    for ad, cx in ((ev, orta - 330), (dep, orta + 330)):
        f = sigdir(d, ad, 'Bold', 34, 380, C, 22)
        d.text((cx, ly + s + 36), ad, font=f, fill='white', anchor='mm')
    if k.get('skor'):
        d.text((orta, ly + s / 2 + 4), k['skor'], font=C['F']('Black', 128), fill='white', anchor='mm')
    else:
        d.text((orta, ly + s / 2 - 22), k['saat'], font=C['F']('Black', 96), fill='white', anchor='mm')
        d.text((orta, ly + s / 2 + 52), k['tarih'], font=C['F']('SemiBold', 30), fill=(201, 209, 255), anchor='mm')
    if k.get('alt'):
        d.text((orta, 440), k['alt'], font=sigdir(d, k['alt'], 'SemiBold', 28, 1000, C, 20), fill=(201, 209, 255), anchor='mm')
    imza(C, im)
    im.save(yol, 'JPEG', quality=84, optimize=True, progressive=True)


# ---------------------------------------------------------------- ana iş
def iso(d, t=None):
    g, a, y = d.split('.'); s = f'{y}-{a}-{g}'
    if t and re.fullmatch(r'\d{1,2}[:.]\d{2}', str(t)):
        sa, dk_ = re.split('[:.]', str(t)); s += f'T{int(sa):02d}:{dk_}:00+03:00'
    return s


def gol_yaz(goller):
    """[(ad, dakika, kendi kalesine mi)] -> "Kök 9', Ketenci 8' (kendi kalesine), Özdemir (2)". Dakikası bilinmeyenler oyuncu başına toplanır."""
    out, sayi, yer = [], {}, {}
    for ad, dk, kk in goller:
        kisa = ad if ad == 'Rakip oyuncu' else ad.split()[-1]
        ek = ' (kendi kalesine)' if kk else ''
        if dk: out.append(f"{kisa} {dk}'{ek}"); continue
        a = (ad, bool(kk)); sayi[a] = sayi.get(a, 0) + 1
        if a not in yer: yer[a] = len(out); out.append('')
        out[yer[a]] = kisa + (f' ({sayi[a]})' if sayi[a] > 1 else '') + ek
    return ', '.join(out)


def yol_j(kat, son):
    """Google sonucunda adres yerine görünen sayfa yolu: FK Maç Merkezi › U17 › …"""
    L = [('FK Maç Merkezi', f'{SITE}/')] + ([(kat, f'{SITE}/{kat.lower()}/')] if kat else [])
    return {'@context': 'https://schema.org', '@type': 'BreadcrumbList', 'itemListElement':
            [{'@type': 'ListItem', 'position': n + 1, 'name': a, 'item': u} for n, (a, u) in enumerate(L)]
            + [{'@type': 'ListItem', 'position': len(L) + 1, 'name': son}]}


def mac_j(mid, ev, dep, c, d, t, aciklama, resim, skor=None, saha=None):
    """schema.org SportsEvent + sayfa yolu. Saha yalnızca oynanmış lig maçında verilir: gelecek maçınki değişebilir."""
    tk = lambda ad: {'@type': 'SportsTeam', 'name': f'{ad} {c}'}
    j = {'@context': 'https://schema.org', '@type': 'SportsEvent', 'name': f'{ev} - {dep} · {c}', 'sport': 'Soccer',
         'startDate': iso(d, t), 'homeTeam': tk(ev), 'awayTeam': tk(dep), 'url': f'{SITE}/mac/{mid}/',
         'image': SITE + resim, 'description': aciklama, 'inLanguage': 'tr'}
    if saha: j['location'] = {'@type': 'Place', 'name': saha}
    return [j, yol_j(c, f"{ev} {skor or '-'} {dep}")]


def main():
    V = yukle()
    D, U, LOGO, PH = V['DATA'], V['UYL'], V['LOGO'], V['PH']
    P = esle(V)
    eski = {}
    if os.path.exists(OGJ):
        try: eski = json.load(open(OGJ, encoding='utf-8'))
        except Exception: eski = {}
    yeni_oz, meta = {}, {'p': {}, 'm': {}}
    Mtar = {m['id']: m['d'] for m in D['M']}; lm = {}  # site haritası tarihleri (yalnızca veriden: veri değişmezse değişmez)
    isler = []  # (tür, anahtar, özet, çizim fonksiyonu)

    # oyuncular
    for n, p in sorted(P.items()):
        sl = slug(n)
        pos = V['POS'].get(n)
        p['pos'] = PN.get(pos) if pos in PN else None
        T = V['TF'].get(n) or {}
        foto = None
        if PH.get(n):
            v = PH[n]
            adaylar = [v] if re.search(r'\.\w+$', v) else [v + '.jpg', v + '.webp']
            for ad in adaylar:
                f = os.path.join(ROOT, 'photos', ad)
                if os.path.exists(f): foto = f; break
        kats = kat_sira(p['cats'])
        oz = hashlib.md5(json.dumps([CIZIM, n, kats, p['pos'], foto and hashlib.md5(open(foto, 'rb').read()).hexdigest()]).encode()).hexdigest()[:10]
        parca = [f"{p['mp']} maç", f"{p['mn']} dakika"] + ([f"{p['g']} gol"] if p['g'] else [])
        bilgi = ' · '.join(x for x in [' · '.join(kats), p['pos'], (f"{T['y']} doğumlu" if T.get('y') else None)] if x)
        meta['p'][sl] = dict(
            t=f"{n} · {' · '.join(kats)} | FK Maç Merkezi",
            d=f"{bilgi}. 2026-27{' (lig ve UEFA)' if p['uyl'] else ''}: {', '.join(parca)}. Fenerbahçe altyapısı maçları, dakikaları ve golleri.",
            i=f"/img/og/p/{sl}.jpg?v={oz}")
        resim = '/photos/' + urllib.parse.quote(os.path.basename(foto)) if foto else meta['p'][sl]['i']
        meta['p'][sl]['j'] = [{'@context': 'https://schema.org', '@type': 'ProfilePage', 'url': f'{SITE}/oyuncu/{sl}/', 'inLanguage': 'tr',
            'mainEntity': {'@type': 'Person', 'name': n, 'url': f'{SITE}/oyuncu/{sl}/', 'image': SITE + resim,
                           'memberOf': [{'@type': 'SportsTeam', 'name': f'Fenerbahçe {k}'} for k in kats]}},
            yol_j(max(p['lig']) if p['lig'] else None, n)]
        ld = [iso(Mtar[x]) for x in p['ms'] if x in Mtar]
        if ld: lm[f'/oyuncu/{sl}/'] = max(ld)
        isler.append(('p', sl, oz, lambda C, p=p, foto=foto, sl=sl: oyuncu_karti(C, p, foto, os.path.join(OGDIR, 'p', sl + '.jpg'))))

    # oynanmış lig maçları
    for m in D['M']:
        ev, dep = ('Fenerbahçe', m['o']) if m['h'] else (m['o'], 'Fenerbahçe')
        skor = f"{m['fb']} - {m['op']}" if m['h'] else f"{m['op']} - {m['fb']}"
        gol = [g for g in D['G'] if g['m'] == m['id'] and g.get('fb') and (g.get('pid') or g.get('p'))]
        gol.sort(key=lambda g: g.get('n') or mn(g.get('mi')))
        golt = gol_yaz([(g.get('pid') or g['p'], g.get('mi'), g.get('own')) for g in gol])
        k = dict(ust=f"{LIG.get(m['c'], m['c'])} · {HF(m)}{m['d']}", ev=ev, dep=dep, skor=skor,
                 alt=('Gol: ' + golt) if golt else '')
        oz = hashlib.md5(json.dumps([CIZIM, k]).encode()).hexdigest()[:10]
        meta['m'][m['id']] = dict(
            t=f"{ev} {skor} {dep} · {m['c']} | FK Maç Merkezi",
            d=f"{LIG.get(m['c'], m['c'])}, {HF(m)}{m['d']}." + (f" Fenerbahçe golleri: {golt}." if golt else '') + " Kadro, dakikalar, kartlar ve oyuncu değişiklikleri.",
            i=f"/img/og/m/{m['id']}.jpg?v={oz}")
        x = meta['m'][m['id']]; x['j'] = mac_j(m['id'], ev, dep, m['c'], m['d'], m.get('t'), f"Sonuç: {ev} {skor} {dep}. " + x['d'], x['i'], skor, m.get('v'))
        lm[f"/mac/{m['id']}/"] = iso(m['d'])
        isler.append(('m', m['id'], oz, lambda C, k=k, i=m['id']: mac_karti(C, k, LOGO, os.path.join(OGDIR, 'm', i + '.jpg'))))

    # UEFA Gençlik Ligi
    for m in U['M']:
        ev, dep = ('Fenerbahçe', m['o']) if m['h'] else (m['o'], 'Fenerbahçe')
        skor = f"{m['fb']} - {m['op']}" if m['h'] else f"{m['op']} - {m['fb']}"
        gol = [g for g in m['g'] if g[2]]
        golt = ', '.join(f"{g[1].split()[-1]} {g[0]}'" for g in gol)
        k = dict(ust=f"UEFA Gençlik Ligi · {HF(m)}{m['d']}", ev=ev, dep=dep, skor=skor, alt=('Gol: ' + golt) if golt else '')
        oz = hashlib.md5(json.dumps([CIZIM, k]).encode()).hexdigest()[:10]
        meta['m'][m['id']] = dict(
            t=f"{ev} {skor} {dep} · UEFA Gençlik Ligi | FK Maç Merkezi",
            d=f"UEFA Gençlik Ligi, {HF(m)}{m['d']}." + (f" Fenerbahçe golleri: {golt}." if golt else '') + " Kadro, dakikalar, kartlar ve oyuncu değişiklikleri.",
            i=f"/img/og/m/{m['id']}.jpg?v={oz}")
        x = meta['m'][m['id']]; x['j'] = mac_j(m['id'], ev, dep, 'U19', m['d'], m.get('t'), f"Sonuç: {ev} {skor} {dep}. " + x['d'], x['i'], skor)
        lm[f"/mac/{m['id']}/"] = iso(m['d'])
        isler.append(('m', m['id'], oz, lambda C, k=k, i=m['id']: mac_karti(C, k, LOGO, os.path.join(OGDIR, 'm', i + '.jpg'))))

    # gelecek lig maçları (sayfası olanlar: TFF kimliği var). Saha bilgisi önizlemeye yazılmaz: değişebilir, sayfada güncel hâli var.
    for u in V['UP']:
        if not u.get('id') or u['id'] in meta['m']: continue
        ev, dep = ('Fenerbahçe', u['o']) if u['h'] else (u['o'], 'Fenerbahçe')
        if u.get('uz'):  # tarihi değişebilecek uzak maç: görsel çizilmez, tarih yazılmaz
            lig = LIG.get(u['c'], u['c'])
            meta['m'][u['id']] = dict(t=f"{ev} - {dep} · {u['c']} · {u['w']}. hafta | FK Maç Merkezi", d=f"{lig}, {u['w']}. hafta. Maçın tarihi, saati ve sahası belli olunca bu sayfada görünür.", i='/img/og.jpg')
            continue
        k = dict(ust=f"{LIG.get(u['c'], u['c'])} · Gelecek maç", ev=ev, dep=dep, saat=u['t'], tarih=u['d'], alt='Türkiye saati')
        oz = hashlib.md5(json.dumps([CIZIM, k]).encode()).hexdigest()[:10]
        meta['m'][u['id']] = dict(
            t=f"{ev} - {dep} · {u['c']} · {u['d']} {u['t']} | FK Maç Merkezi",
            d=f"{LIG.get(u['c'], u['c'])} · {u['d']}, saat {u['t']} (Türkiye saati). Saha, yol tarifi, takvime ekle ve rakibin son maçları.",
            i=f"/img/og/m/{u['id']}.jpg?v={oz}")
        x = meta['m'][u['id']]; x['j'] = mac_j(u['id'], ev, dep, u['c'], u['d'], u.get('t'), x['d'], x['i'])
        isler.append(('m', u['id'], oz, lambda C, k=k, i=u['id']: mac_karti(C, k, LOGO, os.path.join(OGDIR, 'm', i + '.jpg'))))

    # görseller
    os.makedirs(os.path.join(OGDIR, 'p'), exist_ok=True); os.makedirs(os.path.join(OGDIR, 'm'), exist_ok=True)
    C = None; ciz = 0
    for tur, key, oz, f in isler:
        yol = os.path.join(OGDIR, tur, key + '.jpg')
        yeni_oz[f'{tur}/{key}'] = oz
        if eski.get(f'{tur}/{key}') == oz and os.path.exists(yol): continue
        if C is None: C = ciz_hazirla()
        f(C); ciz += 1
    # artık sayfası olmayanların görsellerini sil
    for tur in ('p', 'm'):
        for fn in os.listdir(os.path.join(OGDIR, tur)):
            if fn.endswith('.jpg') and f"{tur}/{fn[:-4]}" not in yeni_oz: os.remove(os.path.join(OGDIR, tur, fn))

    jd = lambda x: json.dumps(x, ensure_ascii=False, separators=(',', ':'), sort_keys=True)
    open(os.path.join(ROOT, 'paylas.json'), 'w', encoding='utf-8').write(jd(meta) + '\n')
    open(OGJ, 'w', encoding='utf-8').write(json.dumps(yeni_oz, indent=0, sort_keys=True) + '\n')

    # site haritası: tarih yalnızca veriden (son oynanan maç), her güncellemede gereksiz değişiklik olmasın
    son = max(lm.values()) if lm else None
    for u in ['/', '/hafta/', '/u19/', '/u17/', '/u16/', '/u15/', '/u14/']:
        if son: lm[u] = son
    U_ = ['/', '/hafta/', '/u19/', '/u17/', '/u16/', '/u15/', '/u14/', '/sss/', '/gizlilik/']
    U_ += [f'/oyuncu/{s}/' for s in sorted(meta['p'])]
    mlar = sorted(meta['m'], key=lambda i: (not i.startswith('uyl'), i))
    uzak = {u.get('id') for u in V['UP'] if u.get('uz')}  # içi henüz boş sayfalar haritaya girmez
    U_ += [f'/mac/{i}/' for i in mlar if i not in uzak]
    xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + ''.join(
        f'<url><loc>{SITE}{u}</loc>' + (f'<lastmod>{lm[u]}</lastmod>' if lm.get(u) else '') + ('<changefreq>daily</changefreq>' if u.count('/') <= 2 and not u.startswith(('/sss', '/gizlilik')) else '') + '</url>\n' for u in U_) + '</urlset>\n'
    open(os.path.join(ROOT, 'sitemap.xml'), 'w', encoding='utf-8').write(xml)
    print(f"paylaşım: {len(meta['p'])} oyuncu, {len(meta['m'])} maç · {ciz} görsel çizildi · site haritası {len(U_)} adres")


if __name__ == '__main__':
    main()
