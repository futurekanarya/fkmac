"""Telefon bildirimleri: canlı gol, kırmızı kart, ilk 11, maç başladı, devre arası, maç sonucu, maç hatırlatması.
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
"""
import argparse, datetime as dt, json, os, subprocess, sys, urllib.error, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DURUM = os.path.join(ROOT, 'otomasyon', 'bildirim-durum.json')
TR = dt.timezone(dt.timedelta(hours=3))


def js(dosya, ad):
    kod = open(os.path.join(ROOT, dosya), encoding='utf-8').read() + f'\nprocess.stdout.write(JSON.stringify({ad}));'
    return json.loads(subprocess.run(['node', '-e', kod], capture_output=True, text=True, check=True).stdout)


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
        if m.get('id') and m['id'] not in bilinen:
            L.append(dict(id=m['id'], c=m['c'], d=m['d'], t=m.get('t', ''), h=m.get('h'), o=m['o'], fb=None, op=None, v=m.get('v', ''), g=[]))
    for m in U.get('M', []):
        gl = [x[1] for x in m.get('g', []) if len(x) > 2 and x[2] == 1]
        L.append(dict(id=m['id'], c='UYL', d=m['d'], t=m.get('t', ''), h=m.get('h'), o=m['o'], fb=m.get('fb'), op=m.get('op'), v=m.get('v', ''), g=gl))
    return L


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


def gun_mesaji(m, Y, bugun=None):
    y = Y.get(f"{m['d']} {m['o']}")
    ne = 'yaklaşıyor' if bugun is None or tarih(m['d']) == bugun else m['d'][:5]
    return _m(m, 'h', f"⏰ {_ad(m)} maçı {ne}" + (f" · {m['t']}" if m['t'] else ''), _eslesme(m) + (f" · {y[0]}" if y else ''))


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


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--api', default='https://fkmac.com')
    ap.add_argument('--test', action='store_true')
    ap.add_argument('--ornek', action='store_true')
    ap.add_argument('--kuru', action='store_true')
    ap.add_argument('--golcu', default='')
    ap.add_argument('--mesaj', default='')
    a = ap.parse_args()
    anahtar, ozel = os.environ.get('BILDIRIM_ANAHTAR', ''), os.environ.get('VAPID_OZEL', '')
    simdi = dt.datetime.now(TR)
    bugun, saat = simdi.date(), simdi.hour

    L = maclar()
    Y = yayin()
    durum = json.load(open(DURUM, encoding='utf-8')) if os.path.exists(DURUM) else None
    ilk_kez = durum is None
    gonder = []  # (tür, takım, mesaj)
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
            for m in L:
                if m['fb'] is not None and m['id'] not in durum['sonuc'] and (bugun - tarih(m['d'])).days <= 3:
                    gonder.append(('sonuc', m['c'], sonuc_mesaji(m)))
                    durum['sonuc'].append(m['id'])
                elif m['fb'] is not None and m['id'] not in durum['sonuc']:
                    durum['sonuc'].append(m['id'])  # eski maç geç girildi: bildirim yok
                if m['fb'] is None and tarih(m['d']) == bugun and m['id'] not in durum['gun'] and saat >= 8:
                    bas = m['t'] and int(m['t'][:2]) * 60 + int(m['t'][3:5])
                    if not bas or bas > saat * 60 + simdi.minute + 30:
                        gonder.append(('gun', m['c'], gun_mesaji(m, Y)))
                    durum['gun'].append(m['id'])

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
                    gonder.append(('ilk11', mac[mid]['c'], ilk11_mesaji(mac[mid])))
        for mid, cn in CN.items():
            if mid not in mac:
                continue
            gl = canli_goller(cn)
            # gönderilen goller imzayla tutulur (dakika|golcü): silinip yeniden girilen ya da düzeltilen gol tekrar gitmez, yenisi kaçmaz
            durum.setdefault('goli', {})
            imza = [f"{dk}|{golcu}" for dk, golcu, _, _, _ in gl]
            gorulen = durum['goli'].get(mid)
            if gorulen is None:  # eski biçim: sayıdan geç
                gorulen = imza[:durum['gol'].get(mid, 0)]
            if not ilk_kez and (tarih(mac[mid]['d']) == bugun or mid in PANEL):
                for (dk, golcu, asist, fb, op), i in zip(gl, imza):
                    if i not in gorulen:
                        gonder.append(('gol', mac[mid]['c'], gol_mesaji(mac[mid], dk, golcu, asist, fb, op)))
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
                for dk, L in grup.items(): gonder.append(('degis', mac[mid]['c'], degis_mesaji(mac[mid], dk, L)))
            durum['degi'][mid] = sorted(gorulen | {'|'.join(x) for x in dl})[-60:]
            kl = [x for x in cn.get('k', []) if len(x) > 2 and str(x[2]).lower() != 'sarı']
            once = durum['kart'].get(mid, 0)
            if bugunku:
                for x in kl[once:]:
                    gonder.append(('kart', mac[mid]['c'], kart_mesaji(mac[mid], x[0], x[1], fb, op)))
            durum['kart'][mid] = len(kl)

    for tur, c, msj in gonder:
        print(f"[{tur}] {c or '-'} | {msj['t']} | {msj['b']}")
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
            for tur, c, msj in gonder:
                if tur != 'test' and (c not in p.get('t', []) or tur not in p.get('k', [])):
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
            istek(a.api, 'sil', anahtar, {'ids': sorted(olu)})
        print(f'{n} bildirim gönderildi, {len(olu)} geçersiz abonelik silindi')
    if durum is not None and not a.test and not a.ornek and not a.kuru:
        durum['sonuc'] = durum['sonuc'][-400:]; durum['gun'] = durum['gun'][-400:]; durum['ilk11'] = durum.get('ilk11', [])[-400:]
        for k in ('basla', 'devre', 'y2', 'ms'): durum[k] = durum.get(k, [])[-400:]
        json.dump(durum, open(DURUM, 'w', encoding='utf-8'), ensure_ascii=False)


if __name__ == '__main__':
    main()
