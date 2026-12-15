"""TFF oyuncu sayfasındaki "Milli Maçlar" ve "Attığı Goller" sekmelerini okur, milli.js yazar.
Sekmeler ASP.NET geri gönderimiyle açıldığı için önce sayfa alınır, gizli form alanlarıyla POST edilir."""
import re, json, html, time, os, datetime, urllib.request, urllib.parse, http.cookiejar

UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36'
TAB = 'ctl00$MPane$m_30_202_ctnr$m_30_202$OyuncuIstatistikDisplay1$RadTabStrip1'
_last = [0.0]

def _oku(op, url, data=None):
    w = 0.8 - (time.time() - _last[0])
    if w > 0: time.sleep(w)
    _last[0] = time.time()
    h = {'User-Agent': UA, 'Accept-Language': 'tr-TR,tr;q=0.9'}
    if data is not None: h.update({'Content-Type': 'application/x-www-form-urlencoded', 'Referer': url})
    with op.open(urllib.request.Request(url, data=data, headers=h), timeout=40) as r:
        return r.read().decode('windows-1254', 'replace')

def _gizli(s):
    f = {}
    for m in re.finditer(r'<input[^>]*type="hidden"[^>]*>', s):
        t = m.group(0); n = re.search(r'name="([^"]+)"', t); v = re.search(r'value="([^"]*)"', t)
        if n: f[html.unescape(n.group(1))] = html.unescape(v.group(1)) if v else ''
    return f

def _sekme(op, url, s, ad):
    f = _gizli(s); f['__EVENTTARGET'] = TAB; f['__EVENTARGUMENT'] = TAB + '$' + ad
    return _oku(op, url, urllib.parse.urlencode(f, encoding='windows-1254').encode())

def trb(s):
    def w(x):
        if any(ch.isdigit() for ch in x) or x in ('UEFA', 'FIFA', 'ABD'): return x
        x = x.replace('I', 'ı').replace('İ', 'i').lower()
        return (x[0].replace('i', 'İ').replace('ı', 'I').upper() + x[1:]) if x else x
    r = ' '.join(w(p) for p in s.split(' '))
    for a, b in (('Elıt', 'Elit'), ('Telkı', 'Telki'), ('Istrıa', 'Istria')): r = r.replace(a, b)
    return r

def _hucre(t):
    return re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', t))).strip()

def _satirlar(s, grid):
    i = s.find(grid + '_ctl01')
    if i < 0: return []
    t = s[i:s.find('</table>', i)]
    out = []
    for r in re.findall(r'<tr class="Grid(?:Alt)?Row_TFF_Contents"[^>]*>(.*?)</tr>', t, re.S):
        tds = re.findall(r'<td[^>]*>(.*?)</td>', r, re.S)
        mid = re.search(r'macId=(\d+)', r)
        out.append(([_hucre(x) for x in tds], mid.group(1) if mid else ''))
    return out

def _tum(op, url, s, grid):
    """Izgaranın bütün sayfalarındaki satırlar (TFF 25 satırda bir sayfalıyor)."""
    rows = _satirlar(s, grid)
    for _ in range(12):
        i = s.find(grid + '_ctl01')
        if i < 0: break
        t = s[i:s.find('</table>', i)]
        m = re.search(r'(\d+) / (\d+), Toplam', t)
        nx = re.search(r'__doPostBack\(&#39;([^&]*' + grid + r'[^&]*)&#39;,&#39;&#39;\)">\) Sonraki', t)
        if not m or not nx or int(m.group(1)) >= int(m.group(2)): break
        seen = {(tuple(c), m_) for c, m_ in rows}
        f = _gizli(s); f['__EVENTTARGET'] = html.unescape(nx.group(1)); f['__EVENTARGUMENT'] = ''
        yeni = []
        for _deneme in range(3):
            s2 = _oku(op, url, urllib.parse.urlencode(f, encoding='windows-1254').encode())
            yeni = [r for r in _satirlar(s2, grid) if (tuple(r[0]), r[1]) not in seen]
            if yeni: break
        if not yeni: raise RuntimeError(grid + ' sonraki sayfa okunamadı')
        s = s2; rows += yeni
    return rows, s

def oyuncu(kid):
    url = f'https://www.tff.org/Default.aspx?pageId=30&kisiId={kid}'
    op = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(http.cookiejar.CookieJar()))
    s0 = _oku(op, url)
    sm = _sekme(op, url, s0, 'milli')
    M = []
    rows, sm2 = _tum(op, url, sm, 'grdMilliMaclar')
    for c, mid in rows:
        if len(c) < 6: continue
        org, ev, skor, dep, tarih, kat = c[:6]
        M.append([tarih, kat, trb(org), trb(ev), skor, trb(dep), mid, [], ev.upper(), dep.upper()])
    if not M: return []
    sg = _sekme(op, url, sm2, 'goller')
    grows, _ = _tum(op, url, sg, 'grdGoller')
    for c, _ in grows:
        if len(c) < 6 or c[0].upper() != 'TÜRKİYE': continue
        dk, tip, mac, tarih = c[1], c[2], c[3].upper(), c[5]
        for m in M:
            if m[0] == tarih and m[8] in mac and m[9] in mac:
                m[7].append(dk + (' P' if tip.startswith('P') else '')); break
    for m in M: del m[8:]
    return M

def guncelle(oyn, K, rapor, yol, bugun, max_kisi=25, gun=14):
    """oyn: sitedeki oyuncular, K: kisi.json sözlüğü (id ve 'mt' tarihini kullanır)."""
    try:
        old = json.loads(re.search(r'const MIL=(\{.*\});', open(yol, encoding='utf-8').read(), re.S).group(1))
    except Exception: old = {}
    sinir = (datetime.datetime.strptime(bugun, '%Y-%m-%d') - datetime.timedelta(days=gun)).strftime('%Y-%m-%d')
    sira = sorted((n for n in oyn if K.get(n, {}).get('id')), key=lambda n: K[n].get('mt', ''))
    new = {n: v for n, v in old.items() if n in oyn}; okundu = 0
    for n in sira:
        if okundu >= max_kisi: break
        if K[n].get('mt', '') > sinir: continue
        okundu += 1
        try: M = oyuncu(K[n]['id'])
        except Exception:
            rapor['uyari'].append(f'Milli maçlar: {n} okunamadı'); continue
        K[n]['mt'] = bugun
        if M: new[n] = M
        else: new.pop(n, None)
    jd = lambda x: json.dumps(x, ensure_ascii=False, separators=(',', ':'))
    if jd(new) == jd(old): return False
    yeni = [n for n in new if n not in old]
    if yeni: rapor['tablo'].append(f'Milli maçlar: {len(yeni)} oyuncu eklendi')
    out = ('// TFF milli maç kayıtları (oyuncu sayfası > Milli maçlar). Otomasyon (otomasyon/milli.py) yazar; elle değiştirme.\n'
           '// Ad: [[tarih, kategori, organizasyon, ev sahibi, skor, misafir, TFF maç no, [gol dakikaları]], ...]\nconst MIL={\n' +
           ',\n'.join(f'{jd(n)}:{jd(new[n])}' for n in sorted(new)) + '\n};\n')
    open(yol, 'w', encoding='utf-8').write(out)
    return True
