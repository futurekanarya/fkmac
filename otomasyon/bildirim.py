"""Telefon bildirimleri: canlı gol, kırmızı kart, ilk 11, maç başladı, devre arası, maç sonucu, maçtan 1 saat önce hatırlatma,
takip edilen oyuncu (ilk 11, oyuna giriş, gol, asist) ve maçın oyuncusu (oylama açıldı, kazanan).
canli.js: g (goller), k (kartlar), bas:1 (maç başladı), iy:[fb,op] (devre arası skoru).

Aboneler sitenin /api/abone/liste adresinden (BILDIRIM_ANAHTAR ile) okunur, bildirim
pywebpush + VAPID (VAPID_OZEL) ile gönderilir. Geçersiz abonelikler (404/410) silinir.
Ne gönderildiği otomasyon/bildirim-durum.json'da tutulur; dosya yoksa ilk çalıştırmada
mevcut maçlar "gönderildi" sayılır, kimseye eski maç bildirimi gitmez.

Kullanım:
  python3 otomasyon/bildirim.py                 # gerçek: yeni sonuçlar + bugünün hatırlatmaları
  python3 otomasyon/bildirim.py --test          # herkese "test bildirimi"
  python3 otomasyon/bildirim.py --ornek         # son sonuç + sıradaki maç örneği (durum dosyasına dokunmaz)
  --api https://tema-deneme.fkmac.pages.dev     # hangi sitenin abonelerine (varsayılan fkmac.com)
  --kuru                                        # göndermeden ne gideceğini yazdır
  --say                                         # yalnızca gidecek bildirim sayısını yazdır (durum dosyasına dokunmaz)
"""
import argparse, datetime as dt, json, os, subprocess, sys, urllib.error, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DURUM = os.path.join(ROOT, 'otomasyon', 'bildirim-durum.json')
TR = dt.timezone(dt.timedelta(hours=3))


def js(dosya, ad):
    kod = open(os.path.join(ROOT, dosya), encoding='utf-8').read() + f'\nprocess.stdout.write(JSON.stringify({ad}));'
    return json.loads(subprocess.run(['node', '-'], input=kod, capture_output=True, text=True, check=True).stdout)


def tarih(d):
    g, a, y = d.split('.')
    return dt.date(int(y), int(a), int(g))


def maclar():
    """Bütün maçlar tek biçimde: id, c (takım), d, t, h, o, fb, op, v, goller"""
    D = js('data.js', 'DATA')
    UP = js('data.js', 'UP')
    U = js('uyl.js', 'UYL')
    gol = {}
    for g in D.get('G', []):
        if g.get('fb') and not g.get('own'):
            gol.setdefault(g['m'], []).append((g.get('n') or 0, g['p'], g.get('mi') or ''))
    L = []
    for m in D['M']:
        L.append(dict(id=m['id'], c=m['c'], d=m['d'], t=m.get('t', ''), h=m.get('h'), o=m['o'], fb=m.get('fb'), op=m.get('op'), v=m.get('v', ''),
                      g=[p for _, p, _ in sorted(gol.get(m['id'], []))]))
    bilinen = {m['id'] for m in L}
    for m in UP:
        if m.get('id') and m['id'] not in bilinen and not m.get('uz'):
            L.append(dict(id=m['id'], c=m['c'], d=m['d'], t=m.get('t', ''), h=m.get('h'), o=m['o'], fb=None, op=None, v=m.get('v', ''), g=[]))
    for m in U.get('M', []):
        gl = [x[1] for x in m.get('g', []) if len(x) > 2 and x[2] == 1]
        L.append(dict(id=m['id'], c='UYL', d=m['d'], t=m.get('t', ''), h=m.get('h'), o=m['o'], fb=m.get('fb'), op=m.get('op'), v=m.get('v', ''), g=gl))
    return L


def taze(m, simdi):
    """Sonuç bildirimi yalnızca maçın başlamasından sonraki 6 saat içinde gider; saati belli değilse aynı gün"""
    if not m['t']:
        return tarih(m['d']) == simdi.date()
    bas = dt.datetime.combine(tarih(m['d']), dt.time(int(m['t'][:2]), int(m['t'][3:5])), TR)
    return simdi - bas <= dt.timedelta(hours=6)


def yayin():
    try:
        return js('yayin.js', 'YAY')
    except Exception:
        return {}


TAKIM_AD = {'UYL': 'UEFA Gençlik Ligi'}


def _ad(m):
    return TAKIM_AD.get(m['c'], m['c'])


def _skor(m, fb, op):
    return f"Fenerbahçe {fb}–{op} {m['o']}" if m['h'] else f"{m['o']} {op}–{fb} Fenerbahçe"


def _eslesme(m):
    return f"Fenerbahçe – {m['o']}" if m['h'] else f"{m['o']} – Fenerbahçe"


def _dk(dk):
    return f"{dk}' " if dk not in (None, '') else ''


def _m(m, tur, t, b):
    return dict(t=t, b=b, u=f"/mac/{m['id']}" if m['c'] != 'UYL' else '/', g=f"{tur}{m['id']}")


def _isimler(L):
    say = {}
    for n in L:
        say[n] = say.get(n, 0) + 1
    return ', '.join(n + (f" ×{k}" if k > 1 else '') for n, k in say.items())


def sonuc_mesaji(m):
    return _m(m, 's', f"🏁 {_skor(m, m['fb'], m['op'])}", f"{_ad(m)} · " + (_isimler(m['g']) if m['g'] else 'Maç sona erdi'))


def _te(t):
    """saat + bulunma eki: 15:00'te, 13:30'da"""
    s, d = int(t[:2]), int(t[3:5])
    n = d or s
    ek = {10: 'da', 20: 'de', 30: 'da', 40: 'ta', 50: 'de', 0: 'da'}[n] if n % 10 == 0 else {1: 'de', 2: 'de', 3: 'te', 4: 'te', 5: 'te', 6: 'da', 7: 'de', 8: 'de', 9: 'da'}[n % 10]
    return f"{t}'{ek}"


def gun_mesaji(m, Y, bugun=None):
    y = Y.get(f"{m['d']} {m['o']}")
    ne = (f"{_te(m['t'])} başlıyor" if m['t'] else 'bugün') if bugun is None or tarih(m['d']) == bugun else m['d'][:5] + (f" · {m['t']}" if m['t'] else '')
    return _m(m, 'h', f"⏰ {_ad(m)} maçı {ne}", _eslesme(m) + (f" · {y[0]}" if y else ''))


def oy_acildi_mesaji(m):
    return dict(_m(m, 'o', f"⭐ {_ad(m)} maçının oyuncusunu seç", f"{_skor(m, m['fb'], m['op'])} · Oylama 24 saat açık"), u=f"/mac/{m['id']}/#oyla")


def oy_sonuc_mesaji(m, K):
    return _m(m, 'o', f"🏆 Maçın oyuncusu: {' ve '.join(K)}", f"{_ad(m)} · {_skor(m, m['fb'], m['op'])}")


# ---- takip edilen oyuncuya özel mesajlar ----
def _kim(L):
    return L[0] if len(L) == 1 else f"{L[0]} ve {L[1]}" if len(L) == 2 else f"Takip ettiğin {len(L)} oyuncu"


def o_ilk11(m):
    return lambda L: _m(m, 'i', f"⭐ {_kim(L)} ilk 11'de", f"{_ad(m)} · {_eslesme(m)}")


def o_girdi(m, dk):
    return lambda L: _m(m, 'r', f"⭐ {_kim(L)} oyuna girdi", f"{_dk(dk)}{_ad(m)} · {_eslesme(m)}")


def o_gol(m, dk, golcu, asist, fb, op):
    def f(L):
        ne = 'gol attı! ⚽' if golcu in L else 'asist yaptı! 🅰️'
        return _m(m, 'c', f"⭐ {golcu if golcu in L else asist} {ne}", f"{_dk(dk)}{_skor(m, fb, op)} · {_ad(m)}")
    return f


def o_mvp(m):
    return lambda L: _m(m, 'o', f"🏆 {_kim(L)} maçın oyuncusu seçildi", f"{_ad(m)} · {_skor(m, m['fb'], m['op'])}")


def secim(p, tur, c, msj, ek):
    """abonenin alacağı mesaj. Takımını ve türü seçtiyse genel mesaj; takip ettiği oyuncu varsa oyuncuya özel mesaj. Alacağı bir şey yoksa None"""
    if tur == 'test': return msj
    genel = c in p.get('t', []) and tur in p.get('k', [])
    if ek and 'oyuncu' in p.get('k', []):
        benim = [x for x in ek[0] if x in (p.get('o') or [])]
        if benim and (not genel or tur in ('ilk11', 'degis', 'oy')): return ek[1](benim)
    return msj if genel else None


def ilk11_mesaji(m):
    return _m(m, 'i', f"📋 {_ad(m)} ilk 11 belli oldu", _eslesme(m))


def basla_mesaji(m):
    return _m(m, 'b', f"▶️ {_ad(m)} maçı başladı", _eslesme(m))


def devre_mesaji(m, fb, op):
    return _m(m, 'd', f"⏸️ Devre arası · {_skor(m, fb, op)}", _ad(m))


def ikinci_yari_mesaji(m, fb, op):
    return _m(m, 'y', f"▶️ İkinci yarı başladı · {_skor(m, fb, op)}", _ad(m))


def mac_bitti_mesaji(m, fb, op, golculer):
    return _m(m, 's', f"🏁 {_skor(m, fb, op)}", f"{_ad(m)} · " + (_isimler(golculer) if golculer else 'Maç sona erdi'))


def degis_mesaji(m, dk, L):
    return _m(m, 'r', f"🔁 Oyuncu değişikliği" + (f" · {dk}'" if dk else ''),
              f"Giren: {', '.join(x[1] for x in L)} · Çıkan: {', '.join(x[0] for x in L)} · {_ad(m)}")


def gol_mesaji(m, dk, golcu, asist, fb, op):
    if str(golcu).lower() == 'rakip':
        return _m(m, 'c', _skor(m, fb, op), f"{_dk(dk)}{m['o']} golü · {_ad(m)}")
    if str(golcu).lower() == 'kk':
        return _m(m, 'c', f"⚽ GOL! {_skor(m, fb, op)}", f"{_dk(dk)}{m['o']} kendi kalesine · {_ad(m)}")
    return _m(m, 'c', f"⚽ GOL! {_skor(m, fb, op)}", f"{_dk(dk)}{golcu}" + (f" ({asist})" if asist else '') + f" · {_ad(m)}")


def kart_mesaji(m, dk, oyuncu, fb, op):
    kim = m['o'] if str(oyuncu).lower() == 'rakip' else oyuncu
    return _m(m, 'k', f"🟥 Kırmızı kart: {kim}", f"{_dk(dk)}{_skor(m, fb, op)} · {_ad(m)}")


def canli_goller(cn):
    """canli.js gol listesinden sırayla (dk, golcü, asist, fb, op) — skor gol anındaki skor"""
    fb = op = 0; L = []
    for x in cn.get('g', []):
        dk, golcu = (x[0] if len(x) > 0 else ''), (x[1] if len(x) > 1 else '')
        asist = x[2] if len(x) > 2 else ''
        if str(golcu).lower() == 'rakip': op += 1
        else: fb += 1
        L.append((dk, golcu, asist, fb, op))
    return L


def sessiz(p, saat):
    s = p.get('s')
    if not s:
        return False
    a, b = s
    return a <= saat < b if a < b else (saat >= a or saat < b)


def istek(api, yol, anahtar, veri=None):
    r = urllib.request.Request(api + '/api/abone/' + yol, data=json.dumps(veri).encode() if veri is not None else None,
                               headers={'x-anahtar': anahtar, 'content-type': 'application/json', 'User-Agent': 'fkmac-bot'})
    try:
        return json.loads(urllib.request.urlopen(r, timeout=30).read().decode())
    except urllib.error.HTTPError as e:
        sys.exit(f'Site isteği reddetti: {e.code} {e.read()[:200].decode(errors="replace")}')


def cihazlar(L):
    """Kayıtlı cihaz sayısı ve türü: yalnızca bildirim servisinin adından (kişi bilgisi yok)"""
    ad = lambda u: 'iPhone, iPad ya da Mac (Apple)' if 'apple.com' in u else 'Firefox' if 'mozilla' in u else 'Windows Edge' if 'windows.com' in u else 'Chrome (bilgisayar ya da Android)'
    say = {}
    for x in L:
        k = ad(x['sub']['endpoint'].split('/')[2]); say[k] = say.get(k, 0) + 1
    return f"{len(L)} cihaz: " + ', '.join(f'{n} {k}' for k, n in say.items())


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--api', default='https://fkmac.com')
    ap.add_argument('--test', action='store_true')
    ap.add_argument('--ornek', action='store_true')
    ap.add_argument('--kuru', action='store_true')
    ap.add_argument('--say', action='store_true')
    ap.add_argument('--cihaz', action='store_true')  # yalnızca kaç cihaz var ve türleri (kimlik yok)
    ap.add_argument('--simdi', default='')  # deneme: 2026-12-22T14:05 (Türkiye saati)
    ap.add_argument('--golcu', default='')
    ap.add_argument('--mesaj', default='')
    a = ap.parse_args()
    anahtar, ozel = os.environ.get('BILDIRIM_ANAHTAR', ''), os.environ.get('VAPID_OZEL', '')
    simdi = dt.datetime.fromisoformat(a.simdi).replace(tzinfo=TR) if a.simdi else dt.datetime.now(TR)
    bugun, saat = simdi.date(), simdi.hour
    if a.say: a.kuru = True
    if a.cihaz:
        print(cihazlar(istek(a.api, 'liste', anahtar)['aboneler'])); return

    L = maclar()
    Y = yayin()
    durum = json.load(open(DURUM, encoding='utf-8')) if os.path.exists(DURUM) else None
    ilk_kez = durum is None
    gonder = []  # (tür, takım, genel mesaj, [oyuncular, oyuncuya özel mesaj] ya da yok)
    if a.test:
        gonder.append(('test', None, dict(t='FK Maç Merkezi', b=a.mesaj.strip()[:200] or 'Test bildirimi: bildirimler bu telefonda çalışıyor ✓', u='/', g='mesaj' if a.mesaj.strip() else 'test')))
    elif a.ornek and a.golcu:
        # kişiye özel örnek: bu oyuncunun gol attığı son maçın akışı (dakikasız, devre arası yok)
        G = js('data.js', 'DATA').get('G', [])
        try:
            ASEK = js('kariyer-ek.js', 'ASEK')
        except Exception:
            ASEK = {}
        bitti = sorted([m for m in L if m['fb'] is not None and m['c'] != 'UYL'], key=lambda m: tarih(m['d']))
        for m in reversed(bitti):
            gl = sorted([g for g in G if g['m'] == m['id']], key=lambda g: g.get('n') or 0)
            k = [g for g in gl if g.get('fb') and not g.get('own') and g['p'] == a.golcu]
            if not k:
                continue
            g = k[0]; once = gl[:gl.index(g) + 1]
            fb = sum(1 for x in once if x.get('fb')); op = len(once) - fb
            asist = (ASEK.get(m['id'], {}) or {}).get(a.golcu) or g.get('as', '')
            if isinstance(asist, list): asist = asist[0] if asist else ''  # çok gollüde gol sırasıyla liste; burada ilk gol
            gonder += [('ilk11', m['c'], ilk11_mesaji(m)), ('basla', m['c'], basla_mesaji(m)),
                       ('gol', m['c'], gol_mesaji(m, '', a.golcu, asist, fb, op)), ('sonuc', m['c'], sonuc_mesaji(m))]
            break
        if not gonder:
            sys.exit(f'{a.golcu} için gol bulunamadı')
    elif a.ornek:
        bitti = sorted([m for m in L if m['fb'] is not None], key=lambda m: tarih(m['d']))
        gelen = sorted([m for m in L if m['fb'] is None and tarih(m['d']) >= bugun], key=lambda m: (tarih(m['d']), m['t']))
        if bitti:
            m = bitti[-1]; gonder.append(('sonuc', m['c'], sonuc_mesaji(m)))
        if gelen:
            m = gelen[0]; gonder.append(('gun', m['c'], gun_mesaji(m, Y, bugun)))
        # ilk 11 ve canlı gol örneği: ilk 11'i ve asistli golü olan son maç
        G = js('data.js', 'DATA').get('G', [])
        for m in reversed(bitti):
            gl = [g for g in G if g['m'] == m['id'] and g.get('fb') and not g.get('own')]
            if m['c'] != 'UYL' and gl and any(g.get('as') for g in gl):
                g = sorted(gl, key=lambda g: g.get('n') or 0)[0]
                gonder[0:0] = [('ilk11', m['c'], ilk11_mesaji(m)), ('basla', m['c'], basla_mesaji(m)),
                               ('gol', m['c'], gol_mesaji(m, g.get('mi'), g['p'], g.get('as', ''), 1, 0)), ('devre', m['c'], devre_mesaji(m, 1, 0)),
                               ('gol', m['c'], gol_mesaji(m, 63, 'rakip', '', 1, 1)),
                               ('kart', m['c'], kart_mesaji(m, 71, 'rakip', 1, 1))]
                break
    else:
        if durum is None:
            durum = dict(sonuc=[m['id'] for m in L if m['fb'] is not None], gun=[m['id'] for m in L if tarih(m['d']) <= bugun])
            print('Durum dosyası ilk kez oluşturuldu; bu çalıştırmada bildirim yok.')
        else:
            durum.setdefault('saat1', [])
            for m in L:
                if m['fb'] is not None and m['id'] not in durum['sonuc']:
                    if taze(m, simdi):
                        gonder.append(('sonuc', m['c'], sonuc_mesaji(m)))
                    durum['sonuc'].append(m['id'])  # geç girilen sonuç: bildirim gitmez, gönderildi sayılır
                # maçtan yaklaşık 1 saat önce (tetik gecikirse en geç 10 dk kala) bir kez
                if m['fb'] is None and m['t'] and tarih(m['d']) == bugun and m['id'] not in durum['saat1']:
                    kala = int(m['t'][:2]) * 60 + int(m['t'][3:5]) - saat * 60 - simdi.minute
                    if 10 <= kala <= 70:
                        gonder.append(('gun', m['c'], gun_mesaji(m, Y)))
                        durum['saat1'].append(m['id'])

    if not a.test and not a.ornek and durum is not None:
        IK, CN = js('ilk11.js', 'IK'), js('canli.js', 'CN')
        PANEL = set()  # panelden canlı girilen maçlar: tarihine bakmadan bildirim gider (veri 36 saatte silinir)
        try:  # panelden girilen canlı skor (D1) dosyadakinin önüne geçer
            r = urllib.request.Request(a.api + '/api/canli', headers={'User-Agent': 'fkmac-bot'})
            canli = json.loads(urllib.request.urlopen(r, timeout=20).read().decode()) or {}
            CN.update(canli); PANEL = set(canli)
        except Exception as e:
            print('canlı veri alınamadı:', str(e)[:120])
        mac = {m['id']: m for m in L}
        for k in ('ilk11', 'basla', 'devre'): durum.setdefault(k, [])
        durum.setdefault('gol', {}); durum.setdefault('kart', {})
        for mid in IK:
            if mid in mac and mid not in durum['ilk11']:
                durum['ilk11'].append(mid)
                if not ilk_kez and (tarih(mac[mid]['d']) - bugun).days in (0, 1):
                    gonder.append(('ilk11', mac[mid]['c'], ilk11_mesaji(mac[mid]), ([n for r in IK[mid].get('dz', []) for n in r], o_ilk11(mac[mid]))))
        for mid, cn in CN.items():
            if mid not in mac:
                continue
            gl = canli_goller(cn)
            # gönderilen goller imzayla tutulur (dakika|golcü): silinip yeniden girilen ya da düzeltilen gol tekrar gitmez, yenisi kaçmaz
            durum.setdefault('goli', {})
            # imza: golcü + kaçıncı golü (dakika yok: 23' → 24' düzeltmesi ikinci bildirim göndermez, dakikasız iki gol karışmaz)
            imza, kac = [], {}
            for _, golcu, _, _, _ in gl:
                kac[golcu] = kac.get(golcu, 0) + 1
                imza.append(f"{golcu}#{kac[golcu]}")
            onceki = durum['gol'].get(mid, 0)
            gorulen = durum['goli'].get(mid)
            if gorulen is None or any('|' in x for x in gorulen):  # eski biçim: sayıdan geç
                gorulen = imza[:onceki]
            # yalnızca gol sayısı arttıysa ve arttığı kadar: adı düzeltilen gol yeni gol sayılmaz
            yeni_gol = [i for i in imza if i not in gorulen]
            yeni_gol = set(yeni_gol[-(len(gl) - onceki):]) if len(gl) > onceki else set()
            if not ilk_kez and (tarih(mac[mid]['d']) == bugun or mid in PANEL):
                for (dk, golcu, asist, fb, op), i in zip(gl, imza):
                    if i in yeni_gol:
                        gonder.append(('gol', mac[mid]['c'], gol_mesaji(mac[mid], dk, golcu, asist, fb, op), ([x for x in (golcu, asist) if x and str(x).lower() not in ('rakip', 'kk')], o_gol(mac[mid], dk, golcu, asist, fb, op))))
            durum['goli'][mid] = sorted(set(gorulen) | set(imza))[-60:]
            durum['gol'][mid] = len(gl)
            bugunku = not ilk_kez and (tarih(mac[mid]['d']) == bugun or mid in PANEL)
            fb, op = (gl[-1][3], gl[-1][4]) if gl else (0, 0)
            # panelde düğme geri alınırsa (başladı / devre kaldırılırsa) tekrar basıldığında bildirim yeniden gider
            if not cn.get('bas') and mid in durum['basla'] and mid in PANEL: durum['basla'].remove(mid)
            if not cn.get('iy') and mid in durum['devre'] and mid in PANEL: durum['devre'].remove(mid)
            for k in ('y2', 'ms'):
                durum.setdefault(k, [])
                if not cn.get(k) and mid in durum[k] and mid in PANEL: durum[k].remove(mid)
            if cn.get('bas') and mid not in durum['basla']:
                durum['basla'].append(mid)
                if bugunku and not gl: gonder.append(('basla', mac[mid]['c'], basla_mesaji(mac[mid])))
            if cn.get('iy') and mid not in durum['devre']:
                durum['devre'].append(mid)
                if bugunku: gonder.append(('devre', mac[mid]['c'], devre_mesaji(mac[mid], *cn['iy'])))
            if cn.get('y2') and mid not in durum['y2']:
                durum['y2'].append(mid)
                if bugunku: gonder.append(('basla', mac[mid]['c'], ikinci_yari_mesaji(mac[mid], fb, op)))
            if cn.get('ms') and mid not in durum['ms']:
                durum['ms'].append(mid)
                if bugunku and mid not in durum['sonuc']:  # sonuç zaten gittiyse (Siteye kaydet) tekrar gönderme
                    golculer = [mac[mid]['o'] + ' (k.k.)' if str(g).lower() == 'kk' else g for _, g, _, _, _ in gl if str(g).lower() != 'rakip']
                    gonder.append(('sonuc', mac[mid]['c'], mac_bitti_mesaji(mac[mid], cn['s'][0], cn['s'][1], golculer)))
                    if mid not in durum['sonuc']: durum['sonuc'].append(mid)  # "Siteye kaydet"te sonuç bildirimi ikinci kez gitmesin
            # oyuncu değişiklikleri (aynı dakikadakiler tek bildirim), imzayla izlenir
            durum.setdefault('degi', {})
            dl = [(str(x[0] or ''), x[1], x[2]) for x in cn.get('d', []) if len(x) > 2]
            gorulen = set(durum['degi'].get(mid, []))
            yeni = [x for x in dl if '|'.join(x) not in gorulen]
            if bugunku and yeni:
                grup = {}
                for dk, cik, gir in yeni: grup.setdefault(dk, []).append((cik, gir))
                for dk, DL in grup.items(): gonder.append(('degis', mac[mid]['c'], degis_mesaji(mac[mid], dk, DL), ([x[1] for x in DL], o_girdi(mac[mid], dk))))
            durum['degi'][mid] = sorted(gorulen | {'|'.join(x) for x in dl})[-60:]
            kl = [x for x in cn.get('k', []) if len(x) > 2 and str(x[2]).lower() != 'sarı']
            once = durum['kart'].get(mid, 0)
            if bugunku:
                for x in kl[once:]:
                    gonder.append(('kart', mac[mid]['c'], kart_mesaji(mac[mid], x[0], x[1], fb, op)))
            durum['kart'][mid] = len(kl)
        # maçın oyuncusu: oylama açıldı / kazanan belli oldu (sitenin kendisi açar ve kapatır)
        try:
            r = urllib.request.Request(a.api + '/api/oy', headers={'User-Agent': 'fkmac-bot'})
            oy = json.loads(urllib.request.urlopen(r, timeout=20).read().decode()) or {}
        except Exception as e:
            oy = {}
        if oy.get('ok'):
            ilk_oy = 'oya' not in durum
            oya, oyk = durum.setdefault('oya', []), durum.setdefault('oyk', [])
            for x in oy.get('acik', []):
                if x['mid'] in mac and x['mid'] not in oya:
                    oya.append(x['mid'])
                    if not ilk_oy and x['bitis'] - simdi.timestamp() > 18 * 3600: gonder.append(('oy', mac[x['mid']]['c'], oy_acildi_mesaji(mac[x['mid']])))
            for mid, K in (oy.get('kazanan') or {}).items():
                if mid in mac and mid not in oyk:
                    oyk.append(mid)
                    if not ilk_oy and mid in oya and (bugun - tarih(mac[mid]['d'])).days <= 5: gonder.append(('oy', mac[mid]['c'], oy_sonuc_mesaji(mac[mid], K), (K, o_mvp(mac[mid]))))

    if a.say:
        print(len(gonder)); return
    gonder = [(x + (None,))[:4] for x in gonder]
    for tur, c, msj, ek in gonder:
        print(f"[{tur}] {c or '-'} | {msj['t']} | {msj['b']}" + (f" | oyuncu: {', '.join(ek[0])}" if ek and ek[0] else ''))
    if gonder and not a.kuru:
        if not anahtar or not ozel:
            sys.exit('BILDIRIM_ANAHTAR ya da VAPID_OZEL eksik')
        from pywebpush import webpush, WebPushException
        aboneler = istek(a.api, 'liste', anahtar)['aboneler']
        print(f'{len(aboneler)} abone')
        olu, n = set(), 0
        for ab in aboneler:
            p = ab['p']
            if sessiz(p, saat) and not a.test:
                continue
            for tur, c, genel, ek in gonder:
                msj = secim(p, tur, c, genel, ek)
                if not msj:
                    continue
                try:
                    webpush(subscription_info=ab['sub'], data=json.dumps(msj, ensure_ascii=False), vapid_private_key=ozel,
                            vapid_claims={'sub': 'mailto:futurekanarya@gmail.com'}, ttl=6 * 3600, timeout=20)
                    n += 1
                except WebPushException as e:
                    kod = getattr(e.response, 'status_code', None)
                    if kod in (404, 410):
                        olu.add(ab['id']); break
                    print('gönderilemedi', kod, str(e)[:120])
                except Exception as e:
                    print('gönderilemedi', str(e)[:120])
        if olu:
            try:
                istek(a.api, 'sil', anahtar, {'ids': sorted(olu)})
            except (SystemExit, Exception) as e:  # silinemese de durum kaydedilir: aynı bildirim bir daha gitmez
                print('geçersiz abonelikler silinemedi:', str(e)[:160])
        print(f'{n} bildirim gönderildi, {len(olu)} geçersiz abonelik')
    if durum is not None and not a.test and not a.ornek and not a.kuru:
        durum['sonuc'] = durum['sonuc'][-400:]; durum['gun'] = durum['gun'][-400:]; durum['ilk11'] = durum.get('ilk11', [])[-400:]
        for k in ('basla', 'devre', 'y2', 'ms', 'saat1', 'oya', 'oyk'):
            if k in durum: durum[k] = durum[k][-400:]
        json.dump(durum, open(DURUM, 'w', encoding='utf-8'), ensure_ascii=False)


if __name__ == '__main__':
    main()
