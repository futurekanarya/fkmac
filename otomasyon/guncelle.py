# -*- coding: utf-8 -*-
"""FK Maç Merkezi otomatik veri güncelleyici.

TFF fikstür/maç sayfalarından ve UEFA'dan veriyi çeker; data.js, form.js ve uyl.js'i günceller.
Elle (Instagram'dan) girilmiş bilgileri ezmez. Sonuç: değişiklik raporu (rapor.md, rapor.json).

Kullanım: python otomasyon/guncelle.py [--kontrol]
  --kontrol : sitedeki mevcut maçları TFF'den yeniden okuyup farkları raporlar (dosya yazmaz).
"""
import re, json, html, time, sys, os, datetime, urllib.request, urllib.error

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36'
CATS = {'U19': 1750, 'U17': 1752, 'U16': 1753, 'U15': 1754, 'U14': 1755}
DUR = {'U14': 80, 'U15': 80, 'U16': 90, 'U17': 90, 'U19': 90}
TODAY = datetime.datetime.utcnow() + datetime.timedelta(hours=3)  # Türkiye saati
KONTROL = '--kontrol' in sys.argv

# ---------------------------------------------------------------- yardımcılar
LOW = {'İ': 'i', 'I': 'ı'}
# TFF yabancı adları büyük harfle 'I' yazıyor; Türkçe küçültmede 'ı' oluyor. Bilinen düzeltmeler:
YABANCI = {'Blendı': 'Blendi', 'Azız': 'Aziz', 'Danıel': 'Daniel', 'Edrıs': 'Edris', 'Sakhızada': 'Sakhizada',
           'Ibrahıma': 'Ibrahima', 'Kıgbafory': 'Kigbafory', 'Serajı': 'Seraji', 'Alamgır': 'Alamgir', 'Adıat': 'Adiat'}
def tc(s):
    out = []
    for w in s.split():
        if w in ('A.Ş.', 'FK', 'FC'): out.append(w); continue
        w2 = ''.join(LOW.get(ch, ch.lower()) for ch in w)
        w3 = w[0] + w2[1:]
        out.append(YABANCI.get(w3, w3))
    return ' '.join(out)

TEAM = {'MISIRLICOMTR FATİH KARAGÜMRÜK A.Ş.': 'Fatih Karagümrük', 'ORFA YAPI PENDİKSPOR FUTBOL A.Ş.': 'Pendikspor',
        'ORFA YAPI PENDİKSPOR': 'Pendikspor', 'SMS GRUP SARIYER': 'Sarıyer', 'SAKARYASPOR A.Ş.': 'Sakaryaspor',
        'BEŞİKTAŞ A.Ş.': 'Beşiktaş', 'BURSASPOR': 'Bursaspor', 'EMİNEVİM ÜMRANİYESPOR': 'Ümraniyespor',
        'TURKA ESENLER EROKSPOR': 'Esenler Erokspor', 'EYÜPSPOR': 'Eyüpspor', 'GALATASARAY A.Ş.': 'Galatasaray',
        'GENÇLERBİRLİĞİ': 'Gençlerbirliği', 'TÜMOSAN KONYASPOR': 'Konyaspor', 'SAMSUNSPOR A.Ş.': 'Samsunspor',
        'GAZİANTEP FUTBOL KULÜBÜ A.Ş.': 'Gaziantep FK', 'ÇAYKUR RİZESPOR A.Ş.': 'Rizespor',
        'CORENDON ALANYASPOR': 'Alanyaspor', 'ARCA ÇORUM FK': 'Çorum FK', 'KOCAELİSPOR': 'Kocaelispor',
        'ERZURUMSPOR FK': 'Erzurumspor', 'İSTANBUL BAŞAKŞEHİR FK': 'Başakşehir', 'GÖZTEPE A.Ş.': 'Göztepe',
        'KASIMPAŞA A.Ş.': 'Kasımpaşa', 'İSTANBULSPOR A.Ş.': 'İstanbulspor', 'TRABZONSPOR A.Ş.': 'Trabzonspor',
        'AMEDSPOR': 'Amedspor', 'AMED SPORTİF FAALİYETLER': 'Amedspor'}
# Bilinen kısa adlar: sitedeki puan tablolarında geçen adlar. Yeni ad çıkarsa rapora yazılır.
def team(s):
    s = s.strip()
    if s.startswith('FENERBAHÇE'): return 'Fenerbahçe'
    if s in TEAM: return TEAM[s]
    for k, v in TEAM.items():
        if v.upper().replace('İ', 'I') in s.replace('İ', 'I'): return v
    return tc(s)

def pname(s):
    w = re.sub(r'\s*\(.*\)', '', s).split()
    if len(w) >= 4 and len(w) % 2 == 0 and w[:len(w) // 2] == w[len(w) // 2:]: w = w[:len(w) // 2]  # TFF bazen adı iki kez yazıyor
    return tc(' '.join(w))

def txt(s):
    return html.unescape(re.sub(r'<[^>]+>', '', s or '')).replace('\xa0', ' ').strip()

def dkey(d):
    dd, mm, yy = d.split('.'); return yy + mm + dd

def ddate(d, t='00:00'):
    dd, mm, yy = d.split('.'); h, mi = (t or '00:00').split(':')
    return datetime.datetime(int(yy), int(mm), int(dd), int(h), int(mi))

def mn(s):
    m = re.match(r'(\d+)', s or ''); return int(m.group(1)) if m else None

_last = [0.0]
def fetch(url, binary=False, tries=3):
    for i in range(tries):
        wait = 0.8 - (time.time() - _last[0])
        if wait > 0: time.sleep(wait)
        _last[0] = time.time()
        try:
            req = urllib.request.Request(url, headers={'User-Agent': UA, 'Accept-Language': 'tr-TR,tr;q=0.9'})
            with urllib.request.urlopen(req, timeout=40) as r:
                b = r.read()
            if binary: return b
            m = re.search(rb'charset=([\w-]+)', b[:3000])
            enc = (m.group(1).decode() if m else 'windows-1254')
            return b.decode(enc, 'replace')
        except Exception as e:
            err = e; time.sleep(3 * (i + 1))
    raise RuntimeError(f'{url}: {err}')

def span(t, idpart):
    m = re.search(r'id="[^"]*' + re.escape(idpart) + r'"[^>]*>(.*?)</(?:span|a)>', t, re.S)
    return txt(m.group(1)) if m else ''

# ---------------------------------------------------------------- TFF fikstür
def parse_fixture(t, page):
    rows = []
    for m in re.finditer(r'kupaMaclari_ctl(\d+)_lblTarih">([^<]*)</span>', t):
        n = m.group(1); seg = t[m.start(): m.start() + 4000]
        g = lambda k: span(seg, f'kupaMaclari_ctl{n}_{k}')
        sk = re.search(r'kupaMaclari_ctl' + n + r'_lblSkor"\s+href="[^"]*macId=(\d+)"[^>]*>([^<]*)<', seg)
        if not sk:
            sk = re.search(r'macId=(\d+)', seg); mid = sk.group(1) if sk else None; score = ''
        else:
            mid, score = sk.group(1), txt(sk.group(2))
        s = re.match(r'^\s*(\d+)\s*-\s*(\d+)\s*$', score)
        rows.append(dict(id=mid, d=txt(m.group(2)), t=g('lbSaat'), home=g('lblTakim1'), away=g('lblTakim2'),
                         hs=int(s.group(1)) if s else None, as_=int(s.group(2)) if s else None))
    if not rows:
        # U19 (PAF) fikstür sayfası farklı düzende: dtlHaftaninMaclari
        for m in re.finditer(r'dtlHaftaninMaclari_ctl(\d+)_lblTarih">([^<]*)</span>', t):
            n = m.group(1); seg = t[m.start(): m.start() + 4000]
            g = lambda k: span(seg, f'dtlHaftaninMaclari_ctl{n}_{k}')
            mm = re.search(r'macId=(\d+)', seg)
            a1, a2 = g('Label5'), g('Label6')
            ok = bool(re.match(r'^\d+$', a1 or '')) and bool(re.match(r'^\d+$', a2 or ''))
            rows.append(dict(id=mm.group(1) if mm else None, d=txt(m.group(2)), t=g('lblSaat'), home=g('Label4'), away=g('Label1'),
                             hs=int(a1) if ok else None, as_=int(a2) if ok else None))
    weeks = sorted({int(x) for x in re.findall(r'pageID=%d&hafta=(\d+)' % page, t)})
    st = []
    for m in re.finditer(r'grvACetvel_ctl(\d+)_lnkTakim"[^>]*>([^<]*)</a>', t):
        n = m.group(1); seg = t[m.start(): m.start() + 3000]
        v = lambda k: int(span(seg, f'grvACetvel_ctl{n}_{k}') or 0)
        name = re.sub(r'^\d+\.', '', txt(m.group(2)))
        st.append([team(name), v('lblOyun'), v('Label4'), v('lblKazanma'), v('lblPuan'), v('Label1'), v('Label2'), v('Label3')])
    return rows, weeks, st

# ---------------------------------------------------------------- TFF maç sayfası
def parse_match(t):
    p = 'MacBilgiDisplay1_dtMacBilgisi_'
    r = dict(home=span(t, p + 'lnkTakim1'), away=span(t, p + 'lnkTakim2'),
             hs=span(t, p + 'lblTakim1Skor'), as_=span(t, p + 'Label12'),
             stad=span(t, p + 'lnkStad'), tarih=span(t, p + 'lblTarih'))
    hak = [txt(x) for x in re.findall(r'_rpt_ctl\d+_lnkHakem"[^>]*>([^<]*)<', t)]
    r['hakem'] = next((re.sub(r'\(.*', '', h).strip() for h in hak if '(Hakem)' in h), '')
    for k in (1, 2):
        q = f'grdTakim{k}_'
        def lst(rep, field):
            return [(txt(a), txt(b)) for a, b in re.findall(
                q + rep + r'_ctl\d+_formaNo"[^>]*>([^<]*)</span>.*?' + q + rep + r'_ctl\d+_' + field + r'"[^>]*>([^<]*)</a>', t, re.S)]
        xi = lst('rptKadrolar', 'lnkOyuncu'); bench = lst('rptYedekler', 'lnkOyuncu')
        td = [txt(x) for x in re.findall(q + r'rptTeknikKadro_ctl\d+_lnkTeknikSorumlu"[^>]*>([^<]*)<', t)]
        goals = []
        for g in re.findall(q + r'rptGoller_ctl\d+_lblGol"[^>]*>([^<]*)<', t):
            g = txt(g); m = re.match(r'(.+?),\s*([\d+]+)\.\s*dk\s*\((\w*)\)', g)
            if m: goals.append((m.group(1).strip(), m.group(2), m.group(3)))
            else: goals.append((g, '', ''))
        cards = []
        for alt, name, dk in re.findall(q + r'rptKartlar_ctl\d+_k"[^>]*alt="([^"]*)".*?_lblKart"[^>]*>([^<]*)</a>\s*<span[^>]*>([^<]*)<', t, re.S):
            a = alt.lower()
            col = 'çift sarı' if ('sarıdan' in a or 'çift' in a or 'ikinci' in a) else 'kırmızı' if 'kırmızı' in a else 'sarı'
            cards.append((txt(name), re.sub(r'\.?\s*dk', '', txt(dk)), col))
        outs = [(txt(a), txt(b)) for a, b in re.findall(q + r'rptCikanlar_ctl\d+_lblCikan"[^>]*>([^<]*)</a>.*?_oc"[^>]*>([^<]*)<', t, re.S)]
        ins = [(txt(a), txt(b)) for a, b in re.findall(q + r'rptGirenler_ctl\d+_lblGiren"[^>]*>([^<]*)</a>.*?_og"[^>]*>([^<]*)<', t, re.S)]
        kid = {pname(txt(nm)): ki for ki, nm in re.findall(q + r'(?:rptKadrolar|rptYedekler)_ctl\d+_lnkOyuncu"\s+href="[^"]*kisiId=(\d+)"[^>]*>([^<]*)<', t, re.I)}
        r[k] = dict(xi=xi, bench=bench, td=td[0] if td else '', goals=goals, cards=cards, outs=outs, ins=ins, kid=kid)
    return r

def build_records(mid, cat, w, pm, prev=None):
    """TFF maç sayfasından site kayıtları (M, G, C, A)."""
    fbk = 1 if pm['home'].startswith('FENERBAHÇE') else 2
    ok = 2 if fbk == 1 else 1
    if not (pm['hs'].isdigit() and pm['as_'].isdigit()): raise RuntimeError('maç sayfasında skor yok')
    hs, as_ = int(pm['hs']), int(pm['as_'])
    fb, op = (hs, as_) if fbk == 1 else (as_, hs)
    d, _, tm = pm['tarih'].partition(' - ')
    if len(d.split('.')[0]) == 1: d = '0' + d
    F, O = pm[fbk], pm[ok]
    has_xi = len(F['xi']) >= 7
    G = []
    for side, fbside in ((F, True), (O, False)):
        for n, mi, k in side['goals']:
            own = (k == 'K')
            # TFF kendi kalesine golü golü atan oyuncunun takımı altında listeler -> lehine yazılan takım tersidir
            credit_fb = (not fbside) if own else fbside
            G.append(dict(m=mid, c=cat, fb=credit_fb, p=pname(n), mi=mi, n=mn(mi), k=k, own=own, ig=False,
                          pid=pname(n) if (credit_fb and not own) else None))
    C = []
    for side, fbside in ((F, True), (O, False)):
        for n, mi, col in side['cards']:
            C.append(dict(m=mid, c=cat, fb=fbside, p=pname(n), mi=mi, k=col))
    A = []
    if has_xi:
        dur = DUR[cat]
        subs = []
        for minute in sorted({mn(x[1]) for x in F['outs'] + F['ins']}, key=lambda v: (v is None, v)):
            oo = [pname(x[0]) for x in F['outs'] if mn(x[1]) == minute]
            ii = [pname(x[0]) for x in F['ins'] if mn(x[1]) == minute]
            subs += [(minute, o, i) for o, i in zip(oo, ii)]
        reds = {pname(n): mn(mi) for n, mi, col in F['cards'] if col != 'sarı' and mn(mi) is not None}
        for st, lst in ((1, F['xi']), (0, F['bench'])):
            for no, n in lst:
                n = pname(n); no = int(re.sub(r'\D', '', no)) if re.sub(r'\D', '', no) else None
                gin = 0 if st else None; gout = None
                for mi, o, i in subs:
                    if i == n and gin is None: gin = mi
                    if o == n: gout = mi
                if gin is None:
                    A.append([mid, n, no, 0, None, None, 0, 0]); continue
                end = gout if gout is not None else dur
                if n in reds and reds[n] >= gin:
                    end = min(end, reds[n]); gout = reds[n] if gout is None else gout
                A.append([mid, n, no, st, gin, gout, max(end - gin, 0), 1])
    fbg = sum(1 for g in G if g['fb']); opg = sum(1 for g in G if not g['fb'])
    if not has_xi and not G: st = 'Yalnızca skor (kadro/gol yok)'
    elif fbg != fb or opg != op: st = 'Gol listesi skorla uyuşmuyor'
    elif not has_xi: st = 'Golcüler TFF, kadro yok'
    else: st = 'Tam'
    M = dict(id=mid, c=cat, w=w, d=d, t=tm.strip(), h=(fbk == 1), o=team(pm['away'] if fbk == 1 else pm['home']),
             fb=fb, op=op, v=tc(pm['stad'].split(' - ')[0]) if pm['stad'] else '', td=tc(F['td']) if F['td'] else '',
             ref=tc(pm['hakem']) if pm['hakem'] else '', st=st)
    return M, G, C, A

# ---------------------------------------------------------------- JS dosyaları
def js_load(path, names):
    s = open(path, encoding='utf-8').read()
    out = {}
    import subprocess
    code = s + '\nprocess.stdout.write(JSON.stringify({' + ','.join(f'{n}:{n}' for n in names) + '}));'
    res = subprocess.run(['node', '-'], input=code, capture_output=True, text=True, check=True)
    return json.loads(res.stdout), s

def jd(x):
    return json.dumps(x, ensure_ascii=False, separators=(',', ':'))

# ---------------------------------------------------------------- UEFA
UEFA_NAME = {'AEK Athens': 'AEK Atina', 'Atleti': 'Atlético Madrid', 'B. Dortmund': 'Dortmund', 'Bayern München': 'Bayern Münih',
             'Leipzig': 'RB Leipzig', 'Man City': 'Manchester City', 'Man Utd': 'Manchester United', 'Paris': 'PSG',
             'S. Bratislava': 'Slovan Bratislava', 'Shakhtar': 'Shakhtar Donetsk', 'Slavia Praha': 'Slavia Prag'}
def uname(n): n = n.strip(); return UEFA_NAME.get(n, n)

def uefa_matches():
    out = []
    for off in (0, 200, 400):
        b = fetch(f'https://match.uefa.com/v5/matches?competitionId=2008&seasonYear=2027&limit=200&offset={off}', binary=True)
        part = json.loads(b)
        out += part
        if len(part) < 200: break
    return [m for m in out if (m.get('round') or {}).get('metaData', {}).get('name') == 'League Phase']

def uefa_table(L):
    tb = {}
    for m in L:
        if m['status'] != 'FINISHED': continue
        h, a = uname(m['homeTeam']['internationalName']), uname(m['awayTeam']['internationalName'])
        s = m['score']['total']; hs, as_ = s['home'], s['away']
        for t in (h, a): tb.setdefault(t, dict(o=0, g=0, b=0, m=0, a=0, y=0, p=0, aa=0, aw=0))
        for t, f, ag, away in ((h, hs, as_, False), (a, as_, hs, True)):
            r = tb[t]; r['o'] += 1; r['a'] += f; r['y'] += ag
            if away: r['aa'] += f
            if f > ag: r['g'] += 1; r['p'] += 3; r['aw'] += 1 if away else 0
            elif f == ag: r['b'] += 1; r['p'] += 1
            else: r['m'] += 1
    rows = sorted(tb.items(), key=lambda kv: (-kv[1]['p'], -(kv[1]['a'] - kv[1]['y']), -kv[1]['a'], -kv[1]['aa'], -kv[1]['g'], -kv[1]['aw'], kv[0]))
    return [[t, r['o'], r['g'], r['b'], r['m'], r['a'], r['y'], r['p']] for t, r in rows]

def elle_koru(u, old, rapor):
    """Panelden elle değiştirilen gün/saat (UP kaydındaki 'el': alan → TFF'deki değer) TFF'ninkiyle ezilmez; TFF aynı değere gelince işaret kalkar."""
    el = {}
    for k in old.get('el') or {}:
        if u.get(k) == old.get(k): continue
        el[k] = u.get(k) or ''; u[k] = old.get(k, '')
        rapor['uyari'].append(f"{u['c']} · {u['o']}: elle girilen {'gün' if k == 'd' else 'saat'} korundu ({u[k] or 'boş'}; TFF: {el[k] or 'boş'})")
    if el: u['el'] = el

# ---------------------------------------------------------------- ana akış
def main():
    rapor = dict(yeni=[], tamamlanan=[], eksik=[], uyari=[], tablo=[], gelecek=[], yeni_oyuncu=[], hata=[])
    D, data_src = js_load(os.path.join(ROOT, 'data.js'), ['DATA', 'UP', 'ST'])
    FJ, _ = js_load(os.path.join(ROOT, 'form.js'), ['FORM'])
    UJ, uyl_src = js_load(os.path.join(ROOT, 'uyl.js'), ['UYL'])
    DATA, UP, ST, FORM, UYL = D['DATA'], D['UP'], D['ST'], FJ['FORM'], UJ['UYL']
    # Eski kayıtlarda kalan yanlış yazımlar (YABANCI listesi): bir kez düzeltilir, sonra değişiklik yapmaz
    adfix = lambda n: ' '.join(YABANCI.get(w, w) for w in n.split()) if n else n
    for a in DATA['A']:
        if adfix(a[1]) != a[1]: a[1] = adfix(a[1]); rapor['ad_duzeltme'] = True
    for x in DATA['G'] + DATA['C']:
        for k in ('p', 'pid'):
            if x.get(k) and adfix(x[k]) != x[k]: x[k] = adfix(x[k]); rapor['ad_duzeltme'] = True
    known_players = {a[1] for a in DATA['A']}
    Mi = {m['id']: m for m in DATA['M']}
    up_old = {u['id']: u for u in UP if u.get('id')}
    new_up = []
    form_new = {}
    seen_ids = []
    changed = False
    for cat, page in CATS.items():
        try:
            t0 = fetch(f'https://www.tff.org/Default.aspx?pageID={page}')
            _, weeks, table = parse_fixture(t0, page)
            if not weeks: raise RuntimeError('hafta listesi bulunamadı')
            allrows = []
            for w in weeks:
                rows, _, _ = parse_fixture(fetch(f'https://www.tff.org/Default.aspx?pageID={page}&hafta={w}'), page)
                for r in rows: r['w'] = w
                allrows += rows
        except Exception as e:
            rapor['hata'].append(f'{cat}: TFF fikstürü okunamadı ({e})'); continue
        # rakip formu için tüm lig maçları
        form_new[cat] = [[r['w'], team(r['home']), team(r['away']), r['hs'], r['as_']] for r in allrows if r['hs'] is not None]
        # haftanın "normal" tarihi: ertelenmiş maçları bulmak için
        wdate = {}
        for r in allrows:
            if r['d']: wdate.setdefault(r['w'], []).append(dkey(r['d']))
        wmed = {w: sorted(v)[len(v) // 2] for w, v in wdate.items()}
        seen_ids.extend(r['id'] for r in allrows)
        fbrows = list({r['id']: r for r in reversed(allrows) if r['home'].startswith('FENERBAHÇE') or r['away'].startswith('FENERBAHÇE')}.values())
        for r in fbrows:
            mid = r['id']; home = r['home'].startswith('FENERBAHÇE'); opp = team(r['away'] if home else r['home'])
            if opp not in {x[0] for x in ST.get(cat, {}).get('r', [])} and opp not in [x[0] for x in table]:
                rapor['uyari'].append(f'{cat}: tanınmayan takım adı "{opp}"')
            if r['hs'] is None:
                old = up_old.get(mid, {})
                u = dict(c=cat, d=r['d'], t=r['t'], h=home, o=opp, id=mid, w=r['w'])
                elle_koru(u, old, rapor)
                if not u['d']: continue
                when = ddate(u['d'], u['t'])
                wm = wmed.get(r['w'])
                late = bool(wm) and (datetime.datetime.strptime(dkey(u['d']), '%Y%m%d') - datetime.datetime.strptime(wm, '%Y%m%d')).days > 3
                if old.get('n'): u['n'] = old['n']
                elif late: u['n'] = f"{r['w']}. haftadan ertelenen maç"
                if mid in Mi: continue  # sonucu elle (Instagram'dan) girilmiş
                if when.date() > (TODAY + datetime.timedelta(days=35)).date():
                    # sezonun kalanı: takım sayfasında "tarih değişebilir" notuyla görünür; saha okunmaz, bildirim ve takvim aboneliğine girmez
                    if mid: u['uz'] = 1; new_up.append(u)
                    continue
                if (TODAY - datetime.timedelta(days=4)).date() <= when.date() <= (TODAY + datetime.timedelta(days=35)).date():
                    # saha: TFF maç sayfasından (önceki okumada varsa ve tarih değişmediyse yeniden okunmaz)
                    # saha: her çalışmada TFF maç sayfasından yeniden okunur (saha tarih değişmeden de değişebiliyor).
                    # Okunamazsa eski bilgi, eski kontrol zamanıyla korunur; tahmin yazılmaz.
                    # 7 gün içindeki maçlar her çalışmada, diğerleri günde bir kez yeniden kontrol edilir
                    yakin = when <= TODAY + datetime.timedelta(days=7)
                    taze = old.get('v') and old.get('d') == u['d'] and old.get('vt', '')[:5] == TODAY.strftime('%d.%m')
                    if mid and not yakin and taze:
                        u['v'] = old['v']; u['vt'] = old['vt']
                    elif mid:
                        try:
                            st_ = parse_match(fetch(f'https://www.tff.org/Default.aspx?pageId=29&macId={mid}'))['stad']
                            if st_:
                                u['v'] = saha(st_); u['vt'] = TODAY.strftime('%d.%m %H:%M')
                                if old.get('v') and old['v'] != u['v']:
                                    rapor['uyari'].append(f"{cat} · {u['d']}: saha değişti: {old['v']} → {u['v']}")
                        except Exception as e:
                            rapor['uyari'].append(f'{cat} · {u["d"]}: saha okunamadı ({e})')
                            if old.get('v') and old.get('d') == u['d']: u['v'] = old['v']; u['vt'] = old.get('vt', '')
                    new_up.append(u)
                    if when < TODAY - datetime.timedelta(hours=2):
                        rapor['eksik'].append(f"{cat} · {u['d']} · {'Fenerbahçe – ' + opp if home else opp + ' – Fenerbahçe'}: oynandı ama TFF'de skor yok")
                    if mid not in up_old or old.get('uz'):
                        rapor['gelecek'].append(f"{cat} · {u['d']} {u['t']} · {'Fenerbahçe – ' + opp if home else opp + ' – Fenerbahçe'}")
                continue
            # oynanmış maç
            cur = Mi.get(mid)
            if cur and cur.get('st') == 'Tam' and not KONTROL: continue
            M = None
            for deneme in range(2):
                try:
                    pm = parse_match(fetch(f'https://www.tff.org/Default.aspx?pageId=29&macId={mid}'))
                    M, G, C, A = build_records(mid, cat, r['w'], pm); KID.update(pm[1 if home else 2].get('kid', {})); break
                except Exception as e:
                    err = e; time.sleep(5)
            if M is None:
                if cur is not None: continue  # sitede zaten var; TFF sayfası bu sefer okunamadı
                if 'skor yok' not in str(err):
                    rapor['hata'].append(f'{cat} {mid}: maç sayfası okunamadı ({err})'); continue
                M = dict(id=mid, c=cat, w=r['w'], d=r['d'], t=r['t'], h=home, o=opp,
                         fb=r['hs'] if home else r['as_'], op=r['as_'] if home else r['hs'], v='', td='', ref='',
                         st='Yalnızca skor (kadro/gol yok)'); G, C, A = [], [], []
            label = f"{cat} · {M['d']} · {'Fenerbahçe ' + str(M['fb']) + '-' + str(M['op']) + ' ' + M['o'] if M['h'] else M['o'] + ' ' + str(M['op']) + '-' + str(M['fb']) + ' Fenerbahçe'}"
            if KONTROL:
                if cur:
                    diffs = compare(cur, M, G, C, A, DATA)
                    if diffs: rapor['uyari'].append(label + ': ' + '; '.join(diffs))
                continue
            if cur is None:
                DATA['M'].append(M); DATA['G'] += G; DATA['C'] += C; DATA['A'] += A; Mi[mid] = M
                changed = True
                rapor['yeni'].append(label + ('' if M['st'] == 'Tam' else f" — {M['st']}"))
                if M['st'] != 'Tam': rapor['eksik'].append(label + f": {M['st']}")
                for a in A:
                    if a[1] not in known_players and a[7]: rapor['yeni_oyuncu'].append(f'{cat} · {a[1]}')
            else:
                # elle girilmiş eksik maç: TFF artık daha fazla bilgi veriyorsa kadro/kart/değişiklikleri ekle, golleri koru
                snap = lambda: jd([cur, [g for g in DATA['G'] if g['m'] == mid], [c for c in DATA['C'] if c['m'] == mid], [a for a in DATA['A'] if a[0] == mid]])
                before = snap()
                hasA = any(a[0] == mid for a in DATA['A'])
                igG = [g for g in DATA['G'] if g['m'] == mid]
                if not A and not (G and not igG):
                    if M['st'] != 'Tam': rapor['eksik'].append(label + f": {cur['st']} (TFF'de hâlâ eksik)")
                    continue
                if A and (not hasA or cur.get('ka') == 'ig'):
                    # Instagram'dan girilmiş ilk 11 varsa TFF'nin tam kadrosuyla (yedekler, dakikalar) değiştir
                    DATA['A'] = [x for x in DATA['A'] if x[0] != mid] + A; cur.pop('ka', None)
                    if not any(c['m'] == mid for c in DATA['C']): DATA['C'] += C
                tff_fb = sorted(g['p'] for g in G if g['fb'] and not g['own'])
                ig_fb = sorted(g['p'] for g in igG if g['fb'] and not g['own'])
                if not igG:
                    DATA['G'] += G; st = M['st']
                elif tff_fb == ig_fb and len(G) >= len(igG):
                    DATA['G'] = [g for g in DATA['G'] if g['m'] != mid] + G; st = 'Tam'
                else:
                    st = "Kadro TFF, golcü Instagram'dan" if A else cur['st']
                    if G: rapor['uyari'].append(label + f": TFF golcüleri ({', '.join(tff_fb) or '-'}) Instagram'dakinden ({', '.join(ig_fb) or '-'}) farklı; Instagram'daki korundu")
                for k in ('td', 'ref', 'v', 't', 'w'):
                    if not cur.get(k) and M.get(k): cur[k] = M[k]
                if (cur.get('fb'), cur.get('op')) != (M['fb'], M['op']):
                    rapor['uyari'].append(label + f": TFF skoru sitedekinden ({cur.get('fb')}-{cur.get('op')}) farklı; site korundu")
                cur['st'] = st
                if snap() != before:
                    changed = True; rapor['tamamlanan'].append(label + f' — {st}')
        # puan durumu
        if table and not KONTROL:
            fbrow = next((x for x in table if x[0] == 'Fenerbahçe'), None)
            ours = sum(1 for m in DATA['M'] if m['c'] == cat and m.get('fb') is not None)
            if fbrow and fbrow[1] >= ours:
                maxw = max((r['w'] for r in allrows if r['hs'] is not None), default=0)
                newst = dict(n=f'TFF puan durumu · {maxw}. hafta sonu', r=table)
                if ST.get(cat, {}).get('r') != table:
                    ST[cat] = newst; changed = True; rapor['tablo'].append(f'{cat} puan durumu güncellendi')
            elif fbrow:
                rapor['uyari'].append(f"{cat}: TFF puan tablosu henüz bizim maçları işlemedi (TFF {fbrow[1]} maç, sitede {ours}); eski tablo korundu")
    if KONTROL:
        return rapor, False
    # gelecek maçlar: TFF'den okunamayan kategorilerin eski kayıtlarını koru
    ok_cats = {c for c in CATS if c in form_new}
    seen = set(seen_ids)
    keep = [u for u in UP if u['c'] not in ok_cats or (u.get('id') not in seen and ddate(u['d'], u['t']).date() >= (TODAY - datetime.timedelta(days=4)).date())]
    UPn = sorted(keep + new_up, key=lambda u: (dkey(u['d']), u['t'], u['c']))
    if jd(UPn) != jd(UP): yayin_tasi(UP, UPn, rapor); UP = UPn; changed = True
    for c in ok_cats:
        # bir haftanın sayfası o çalışmada okunamadıysa eski satırlarını koru
        yeni_w = {r[0] for r in form_new[c]}
        fn = form_new[c] + [r for r in FORM.get(c, []) if r[0] not in yeni_w]
        fn.sort(key=lambda r: r[0])
        if FORM.get(c) != fn: FORM[c] = fn; changed = True
    # UEFA
    uyl_changed = False
    try:
        L = uefa_matches()
        tbl = uefa_table(L)
        if tbl and len(tbl) >= 30 and tbl != UYL['ST']:
            UYL['ST'] = tbl; uyl_changed = True; rapor['tablo'].append('UEFA Gençlik Ligi puan durumu güncellendi')
        fbm = [m for m in L if 'Fenerbah' in (m['homeTeam']['internationalName'] + m['awayTeam']['internationalName'])]
        opps = {uname(m['awayTeam']['internationalName'] if 'Fenerbah' in m['homeTeam']['internationalName'] else m['homeTeam']['internationalName']) for m in fbm}
        fl = []
        for m in L:
            if m['status'] != 'FINISHED': continue
            h, a = uname(m['homeTeam']['internationalName']), uname(m['awayTeam']['internationalName'])
            if (h in opps or a in opps) or 'Fenerbah' in h + a:
                fl.append([int(m['matchday']['longName'].split()[-1]) if m['matchday']['longName'].split()[-1].isdigit() else int(re.sub(r'\D', '', m['matchday']['name']) or 0),
                           h, a, m['score']['total']['home'], m['score']['total']['away']])
        fl.sort(key=lambda x: x[0])
        if fl and FORM.get('UYL') != fl and len(fl) >= len(FORM.get('UYL', [])):
            FORM['UYL'] = fl; changed = True
        played = {(x['d'], x['o']) for x in UYL['M']}
        for m in fbm:
            home = 'Fenerbah' in m['homeTeam']['internationalName']
            opp = uname(m['awayTeam']['internationalName'] if home else m['homeTeam']['internationalName'])
            dt = datetime.datetime.strptime(m['kickOffTime']['dateTime'][:16], '%Y-%m-%dT%H:%M') + datetime.timedelta(hours=3)
            d = dt.strftime('%d.%m.%Y')
            if m['status'] == 'FINISHED' and not any(x['o'] == opp for x in UYL['M']):
                s = m['score']['total']; fb, op = (s['home'], s['away']) if home else (s['away'], s['home'])
                rapor['eksik'].append(f"UEFA Gençlik Ligi · {d} · Fenerbahçe {fb}-{op} {opp}: sonuç UEFA'da var, kadro ve olaylar elle eklenecek")
        # UYL gelecek maç saatini güncel tut
        for u in UYL['UP']:
            m = next((m for m in fbm if uname(m['awayTeam']['internationalName'] if 'Fenerbah' in m['homeTeam']['internationalName'] else m['homeTeam']['internationalName']) == u['o']), None)
            if m and m['status'] != 'FINISHED':
                dt = datetime.datetime.strptime(m['kickOffTime']['dateTime'][:16], '%Y-%m-%dT%H:%M') + datetime.timedelta(hours=3)
                nd, nt = dt.strftime('%d.%m.%Y'), dt.strftime('%H:%M')
                if (u['d'], u['t']) != (nd, nt):
                    rapor['uyari'].append(f"UEFA: {u['o']} maçı {u['d']} {u['t']} → {nd} {nt} olarak güncellendi"); u['d'], u['t'] = nd, nt; uyl_changed = True
    except Exception as e:
        rapor['hata'].append(f'UEFA verisi okunamadı ({e})')
    kar_changed = False
    try:
        kar_changed = kariyer_guncelle(DATA, rapor)
    except Exception as e:
        rapor['uyari'].append(f'Kariyer yolu güncellenemedi ({e})')
    try:
        sys.path.insert(0, os.path.dirname(__file__)); import milli
        K = json.load(open(KISI_PATH, encoding='utf-8'))
        if milli.guncelle({a[1] for a in DATA['A']}, K, rapor, os.path.join(ROOT, 'milli.js'), TODAY.strftime('%Y-%m-%d')):
            json.dump(K, open(KISI_PATH, 'w', encoding='utf-8'), ensure_ascii=False, indent=0, sort_keys=True); kar_changed = True
        else: json.dump(K, open(KISI_PATH, 'w', encoding='utf-8'), ensure_ascii=False, indent=0, sort_keys=True)
    except Exception as e:
        rapor['uyari'].append(f'Milli maçlar güncellenemedi ({e})')
    if rapor.get('ad_duzeltme'): changed = True
    if changed:
        tarih = TODAY.strftime('%d.%m.%Y %H:%M')
        out = '// Otomatik güncellendi: ' + tarih + ' (TFF)\nconst GUNCEL=' + jd(tarih) + ';\nconst KONTROL=' + jd(tarih) + ';\nconst DATA=' + jd(DATA) + ';\nconst UP=[\n' + ',\n'.join(jd(u) for u in UP) + '];\nconst ST={\n' + ',\n'.join(f'{k}:{jd(v)}' for k, v in ST.items()) + '};\n'
        open(os.path.join(ROOT, 'data.js'), 'w', encoding='utf-8').write(out)
        open(os.path.join(ROOT, 'form.js'), 'w', encoding='utf-8').write(
            '// Lig fikstürleri: rakip formu için. TFF haftalık fikstür sayfaları ve UEFA.com. Otomatik: ' + tarih + '\nconst FORM=' + jd(FORM) + ';\n')
    if uyl_changed:
        s = uyl_src
        s = re.sub(r'UP:\[.*?\],\nST:', 'UP:' + jd(UYL['UP']) + ',\nST:', s, flags=re.S)
        s = re.sub(r'ST:\[\[.*\]\]\};', 'ST:' + jd(UYL['ST']) + '};', s, flags=re.S)
        open(os.path.join(ROOT, 'uyl.js'), 'w', encoding='utf-8').write(s)
    kon_changed = False
    if not changed and not rapor['hata'] and TODAY.hour >= 21:
        kon_changed = son_kontrol()
        if kon_changed and not (uyl_changed or kar_changed): rapor['sadece_kontrol'] = True
    return rapor, changed or uyl_changed or kar_changed or kon_changed

def yayin_tasi(eski, yeni, rapor):
    """yayin.js linkleri 'tarih rakip' ile bulunur: TFF maçın gününü değiştirirse link yeni tarihe taşınır."""
    p = os.path.join(ROOT, 'yayin.js')
    try: s = open(p, encoding='utf-8').read()
    except Exception: return
    E = {u['id']: u for u in eski if u.get('id')}; ilk = s
    for u in yeni:
        e = E.get(u.get('id'))
        if not e or (e['d'], e['o']) == (u['d'], u['o']): continue
        a, b = jd(e['d'] + ' ' + e['o']), jd(u['d'] + ' ' + u['o'])
        m = re.search(r'^' + re.escape(a) + r'\s*:\s*(\[.*?\])', s, re.M)
        if not m or re.search(r'^' + re.escape(b) + r'\s*:', s, re.M): continue
        if any(x is not u and (x['d'], x['o']) == (e['d'], e['o']) for x in yeni):  # o gün aynı rakiple başka maçımız var: onun linki kalsın
            continue
        s = s[:m.start()] + b + ':' + m.group(1) + s[m.end():]
        rapor['uyari'].append(f"{u['c']}: {u['o']} maçının yayın linki {e['d']} → {u['d']} taşındı")
    if s != ilk: open(p, 'w', encoding='utf-8').write(s)

def son_kontrol():
    """Veri değişmese de günde bir kez (akşam) 'son kontrol' saatini data.js'e yazar; sitede 'Son kontrol' olarak görünür."""
    p = os.path.join(ROOT, 'data.js')
    s = open(p, encoding='utf-8').read()
    m = re.search(r'^const KONTROL="([^"]*)";$', s, re.M)
    bugun = TODAY.strftime('%d.%m.%Y')
    if m and m.group(1).startswith(bugun): return False
    yeni = 'const KONTROL=' + jd(TODAY.strftime('%d.%m.%Y %H:%M')) + ';'
    if m: s = s[:m.start()] + yeni + s[m.end():]
    else: s = re.sub(r'^(const GUNCEL="[^"]*";)$', lambda x: x.group(1) + '\n' + yeni, s, count=1, flags=re.M)
    open(p, 'w', encoding='utf-8').write(s)
    return True

# ---------------------------------------------------------------- TFF oyuncu sayfaları (kariyer yolu)
KID = {}  # bu çalışmada maç sayfalarından okunan oyuncu kimlikleri
KISI_PATH = os.path.join(ROOT, 'otomasyon', 'kisi.json')
KAR_PATH = os.path.join(ROOT, 'kariyer.js')
AYLAR = ['ocak', 'şubat', 'mart', 'nisan', 'mayıs', 'haziran', 'temmuz', 'ağustos', 'eylül', 'ekim', 'kasım', 'aralık']

def kulup(s):
    s = txt(s)
    if s.upper().startswith('FENERBAHÇE'): return 'Fenerbahçe'
    t = team(s)
    t = re.sub(r'\s+A\.?\s*Ş\.?$', '', t, flags=re.I).strip()
    return re.sub(r'\b(Ve|Ile|İle)\b', lambda m: m.group(1).lower(), t)

def saha(st):
    """TFF saha adı → okunur ad: 'İBB ŞENLİKKÖY STADI - İSTANBUL - BAKIRKÖY' → 'İBB Şenlikköy Stadı'"""
    n = tc(st.split(' - ')[0].strip())
    n = re.sub(r'\b[İI]bb\b', 'İBB', n)
    n = re.sub(r'\.(\w)', lambda m: '.' + ('İ' if m.group(1) == 'i' else m.group(1).upper()), n)
    return n

def parse_kisi(t):
    """TFF oyuncu sayfası → (doğum yılı, [[lisans tarihi, kulüp, lisans türü], ...])"""
    rows = []
    for tr in re.findall(r'<tr[^>]*>(.*?)</tr>', t, re.S | re.I):
        tds = [txt(x) for x in re.findall(r'<td[^>]*>(.*?)</td>', tr, re.S | re.I)]
        if len(tds) < 4: continue
        ti = next((i for i, x in enumerate(tds) if i > 0 and re.search(r'lisans|transfer|vize|profesyonel|kiral', x, re.I) and len(x) < 40), None)
        if ti is None: continue
        dt = next((x for x in tds[ti + 1:] if re.fullmatch(r'\d{2}\.\d{2}\.\d{4}', x)), None)
        if not dt or not tds[0] or len(tds[0]) > 80: continue
        rows.append([dt, kulup(tds[0]), tds[ti]])
    y = None
    m = re.search(r'Doğum\s*Tarihi\s*:?\s*(\d{1,2})\s+(\S+)\s+(\d{4})', txt(t)) or re.search(r'Doğum\s*Tarihi\s*:?\s*\d{2}\.\d{2}\.(\d{4})', txt(t))
    if m: y = int(m.groups()[-1])
    seen = set(); out = []
    for r in rows:
        k = tuple(r)
        if k not in seen: seen.add(k); out.append(r)
    return y, out

def kariyer_guncelle(DATA, rapor, max_mac=40, max_kisi=60):
    """Oyuncuların TFF kimliğini maç sayfalarından bulur, TFF oyuncu sayfasından lisans geçmişini ve doğum yılını okur.
    Her çalışmada sınırlı sayıda sayfa okur; eksikler sonraki çalışmalarda tamamlanır. Değişiklik varsa kariyer.js yazılır."""
    try: K = json.load(open(KISI_PATH, encoding='utf-8'))
    except Exception: K = {}
    try:
        src = open(KAR_PATH, encoding='utf-8').read()
        old = json.loads(re.search(r'const TFFG=(\{.*\});', src, re.S).group(1))
    except Exception: old = {}
    oyn = {a[1] for a in DATA['A']}  # kadroya giren herkes (oynamayan yedekler dahil)
    for n, ki in KID.items():
        if n in oyn and K.get(n, {}).get('id') != ki: K[n] = dict(id=ki)
    eksik = [n for n in oyn if not K.get(n, {}).get('id')]
    if eksik:
        mlist = sorted([m for m in DATA['M'] if str(m['id']).isdigit()], key=lambda m: dkey(m['d']), reverse=True)
        bak = 0
        for m in mlist:
            if not eksik or bak >= max_mac: break
            if not any(a[0] == m['id'] and a[1] in eksik for a in DATA['A']): continue
            bak += 1
            try:
                pm = parse_match(fetch(f'https://www.tff.org/Default.aspx?pageId=29&macId={m["id"]}'))
            except Exception as e:
                rapor['uyari'].append(f'Kariyer: maç sayfası okunamadı ({m["id"]})'); continue
            for n, ki in pm[1 if m['h'] else 2].get('kid', {}).items():
                if n in oyn and not K.get(n, {}).get('id'): K[n] = dict(id=ki)
            eksik = [n for n in oyn if not K.get(n, {}).get('id')]
    bugun = TODAY.strftime('%Y-%m-%d'); sinir = (TODAY - datetime.timedelta(days=14)).strftime('%Y-%m-%d')
    sira = sorted((n for n in oyn if K.get(n, {}).get('id')), key=lambda n: K[n].get('t', ''))
    new = dict(old); okundu = 0
    for n in sira:
        if okundu >= max_kisi: break
        if K[n].get('t', '') > sinir and n in old: continue
        okundu += 1
        try:
            y, L = parse_kisi(fetch(f'https://www.tff.org/Default.aspx?pageId=30&kisiId={K[n]["id"]}'))
        except Exception as e:
            rapor['uyari'].append(f'Kariyer: {n} oyuncu sayfası okunamadı'); continue
        K[n]['t'] = bugun
        if L: new[n] = dict(y=y, L=L)
    for n in list(new):
        if n not in oyn: del new[n]
    json.dump(K, open(KISI_PATH, 'w', encoding='utf-8'), ensure_ascii=False, indent=0, sort_keys=True)
    if jd(new) == jd(old): return False
    yeni = [n for n in new if n not in old]
    if yeni: rapor['tablo'].append(f'Kariyer yolu: {len(yeni)} oyuncunun TFF lisans geçmişi eklendi')
    out = ('// TFF lisans kayıtları (oyuncu sayfası > Kariyer yolu). Otomasyon (otomasyon/guncelle.py) yazar; elle değiştirme.\n'
           '// Ad: {y: doğum yılı, L: [[lisans tarihi, kulüp, lisans türü], ...]}\nconst TFFG={\n' +
           ',\n'.join(f'{jd(n)}:{jd(new[n])}' for n in sorted(new)) + '\n};\n')
    open(KAR_PATH, 'w', encoding='utf-8').write(out)
    return True

def compare(cur, M, G, C, A, DATA):
    mid = cur['id']; out = []
    for k in ('fb', 'op', 'd', 'o', 'h'):
        if cur.get(k) != M.get(k): out.append(f'{k}: site {cur.get(k)} / TFF {M.get(k)}')
    sg = sorted((g['p'], g['fb'], g['own']) for g in DATA['G'] if g['m'] == mid and not g.get('ig'))
    tg = sorted((g['p'], g['fb'], g['own']) for g in G)
    if sg != tg and not any(g['m'] == mid and g.get('ig') for g in DATA['G']): out.append(f'goller farklı: site {sg} / TFF {tg}')
    sa = sorted(tuple(a[1:]) for a in DATA['A'] if a[0] == mid)
    ta = sorted(tuple(a[1:]) for a in A)
    if sa and ta and sa != ta:
        d1 = set(sa) - set(ta); d2 = set(ta) - set(sa)
        out.append(f'kadro farkı: sitede fazla {sorted(d1)[:3]} / TFF fazla {sorted(d2)[:3]}')
    sc = sorted((c['p'], c['k']) for c in DATA['C'] if c['m'] == mid)
    tc_ = sorted((c['p'], c['k']) for c in C)
    if sc != tc_: out.append(f'kartlar farklı: site {sc} / TFF {tc_}')
    return out

def rapor_md(r, changed):
    L = []
    def sec(title, key):
        if r[key]: L.extend([f'**{title}**'] + [f'- {x}' for x in r[key]] + [''])
    sec('Yeni maç sonuçları', 'yeni'); sec('Tamamlanan maçlar', 'tamamlanan'); sec('Eksik bilgi (Instagram\'dan tamamlanmalı)', 'eksik')
    sec('Yeni planlanan maçlar', 'gelecek'); sec('Puan durumu', 'tablo'); sec('Kadroya ilk kez giren oyuncular (mevki atanmalı)', 'yeni_oyuncu')
    sec('Uyarılar', 'uyari'); sec('Hatalar', 'hata')
    if not L: L = ['Değişiklik yok.']
    return '\n'.join(L)

if __name__ == '__main__':
    r, changed = main()
    r['yeni_oyuncu'] = sorted(set(r['yeni_oyuncu']))
    md = rapor_md(r, changed)
    open(os.path.join(ROOT, 'otomasyon', 'rapor.md'), 'w', encoding='utf-8').write(md)
    json.dump(dict(r, degisti=changed), open(os.path.join(ROOT, 'otomasyon', 'rapor.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print(md)
    gh = os.environ.get('GITHUB_OUTPUT')
    if gh:
        with open(gh, 'a') as f: f.write(f"degisti={'1' if changed else '0'}\nhata={'1' if r['hata'] else '0'}\n")
