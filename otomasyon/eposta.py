"""Otomatik güncelleme e-postasını yazar: ne oldu, onaylarsan ne değişir, ne yapmalısın.
Girdi: otomasyon/dogrulama.json (dogrula.py), otomasyon/rapor.json (guncelle.py). Çıktı (stdout): JSON {konu, mesaj}.
Kullanım: python3 otomasyon/eposta.py --pr URL --onizleme URL   (onay maili)
          python3 otomasyon/eposta.py --hata                    (veri okunamadı maili)"""
import argparse, json, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def oku(ad, bos):
    p = os.path.join(ROOT, 'otomasyon', ad)
    try:
        return json.load(open(p, encoding='utf-8'))
    except Exception:
        return bos


def gol_yazi(g):
    ad = g['ad'] + (' (kendi kalesine)' if g['kk'] else '') + ('' if g['biz'] else ' (rakip)')
    return (f"{g['dk']}' " if g['dk'] else '') + ad


def gol_farki(once, sonra):
    """İki gol listesini oyuncu oyuncu karşılaştırır: dakika değişti / gol eklendi / gol silindi."""
    kalan = list(sonra)
    satir = []
    for g in once:
        es = next((x for x in kalan if x['ad'] == g['ad'] and x['biz'] == g['biz']), None)
        if es:
            kalan.remove(es)
            if (es['dk'] or '') != (g['dk'] or ''):
                satir.append(f"{g['ad']}: {g['dk'] or '?'}' yerine {es['dk'] or '?'}'")
        else:
            satir.append(f"Silinecek gol: {gol_yazi(g)}")
    for x in kalan:
        satir.append(f"Eklenecek gol: {gol_yazi(x)}")
    return satir


def kisa_mac(etiket):  # "U19 · 18.12 · Kasımpaşa 1-3 Fenerbahçe" → "U19 Kasımpaşa"
    p = etiket.split(' · ')
    rakip = re.sub(r'\s*\d+-\d+\s*', ' ', p[-1]).replace('Fenerbahçe', '').strip()
    return f"{p[0]} {rakip}"


SADE = [  # denetim nedenlerinin herkesin anlayacağı hâli
    (r'izin verilmeyen dosya değişti: (.+)', r'Beklenmeyen bir dosya değişti: \1 (otomatik güncelleme normalde bu dosyaya dokunmaz)'),
    (r'oyuncu kayıtları azaldı \((\d+) → (\d+)\)', r'Oyuncu kayıtları azalıyor (\1 → \2): bazı maç kadroları silinmiş olabilir'),
    (r'gelecek maç listesi birden boşaldı', r'Fikstürdeki gelecek maçların hepsi silinecek'),
    (r'olağan dışı skor: (.+)', r'Olağan dışı bir skor var: \1'),
    (r'UEFA bitmiş maç skoru değişti: (.+)', r'UEFA Gençlik Ligi maçının skoru değişiyor: \1'),
    (r'UEFA maçı silindi: (.+)', r'UEFA Gençlik Ligi maçı silinecek: \1'),
    (r'(.+) sözdizimi hatalı', r'\1 dosyası bozuk görünüyor (site açılmayabilir): sakın onaylama'),
]


def sade(n):
    for a, b in SADE:
        if re.fullmatch(a, n):
            return re.sub(a, b, n)
    return n[:1].replace('i', 'İ').upper() + n[1:]


def sigdir(bolumler, sinir=1450):
    """bolumler: [(öncelik, metin)] — sığmazsa en düşük öncelikli bölümler atılır (e-posta en çok 1500 karakter)."""
    b = list(bolumler)
    while len('\n'.join(t for _, t in b)) > sinir and len(b) > 1:
        b.remove(min(b, key=lambda x: x[0]))
    t = '\n'.join(t for _, t in b)
    return t if len(t) <= sinir else t[:sinir - 1] + '…'


def onay_maili(pr, onizleme):
    d = oku('dogrulama.json', {'neden': [], 'detay': []})
    r = oku('rapor.json', {})
    detay, neden = d.get('detay', []), d.get('neden', [])
    # konu: ilk ve en önemli değişiklik
    if detay:
        x = detay[0]
        ne = {'gol': None, 'skor': 'skoru değişti', 'silindi': 'siteden silinecek'}[x['tur']]
        if x['tur'] == 'gol':
            ayni_golcu = sorted(g['ad'] for g in x['once'] if g['biz']) == sorted(g['ad'] for g in x['sonra'] if g['biz'])
            ne = 'gol dakikaları değişti' if ayni_golcu else 'golleri değişti'
        konu = f"Onayın lazım: {kisa_mac(x['mac'])} maçının {ne}"
        if len(neden) > 1:
            konu += f" (+{len(neden) - 1} değişiklik)"
    else:
        konu = 'Onayın lazım: otomatik güncellemede kontrol gereken değişiklik'
    B = []  # (öncelik, bölüm)
    B.append((9, "TFF'den gelen yeni veride sitedekiyle çelişen bir değişiklik var. Sen onaylamadan sitede hiçbir şey değişmez.\n"))
    L = ['KONTROL ETMEN GEREKENLER']
    i = 0
    for x in detay:
        i += 1
        if x['tur'] == 'gol':
            L.append(f"{i}) {x['mac']}: goller")
            L.append(f"   Sitede şu an: {' · '.join(gol_yazi(g) for g in x['once']) or '—'}")
            L.append(f"   Onaylarsan:   {' · '.join(gol_yazi(g) for g in x['sonra']) or '—'}")
            for f in gol_farki(x['once'], x['sonra']):
                L.append(f"   • {f}")
        elif x['tur'] == 'skor':
            L.append(f"{i}) Skor değişiyor")
            L.append(f"   Sitede şu an: {x['once']}")
            L.append(f"   Onaylarsan:   {x['sonra']}")
        elif x['tur'] == 'silindi':
            L.append(f"{i}) Bu maç siteden silinecek: {x['mac']}")
        L.append('')
    # detayı olmayan nedenler (dosya, sözdizimi vb.)
    for n in neden:
        if re.match(r'(maç silindi|bitmiş maçın skoru|bitmiş maçın golleri)', n):
            continue
        i += 1
        L.append(f"{i}) {sade(n)}")
        L.append('')
    B.append((8, '\n'.join(L)))
    B.append((10, '\n'.join(['NE YAPMALISIN?',
              (f"• Doğruysa onayla: {pr} (sayfadaki yeşil \"Merge pull request\" düğmesi)" if pr.startswith('http')
               else "• Doğruysa: bu sayfanın altındaki yeşil \"Merge pull request\" düğmesine bas."),
              "• Yanlışsa ya da emin değilsen: hiçbir şeye basma, Claude'a \"onay maili geldi\" yaz.", ''])))
    L = []
    diger = []
    for k, bas in (('tamamlanan', 'Sonuç işlenecek'), ('yeni', 'Yeni sonuç'), ('tablo', None)):
        for v in r.get(k, []):
            diger.append(v if bas is None else f"{bas}: {v}")
    if diger:
        L.append('ONAYLARSAN BUNLAR DA GÜNCELLENİR (bunlarda sorun yok)')
        for v in diger[:8]:
            L.append(f"• {v}")
        if len(diger) > 8:
            L.append(f"• … ve {len(diger) - 8} değişiklik daha")
        L.append('')
        B.append((5, '\n'.join(L)))
    L = []
    notlar = [v for v in r.get('uyari', []) if 'korundu' in v]
    if notlar:
        L.append('BİLGİ (bir şey yapmana gerek yok)')
        for v in notlar[:4]:
            v = re.sub(r'TFF golcüleri \((.*?)\) Instagram\'dakinden \((.*?)\) farklı; Instagram\'daki korundu',
                       lambda m: "TFF'nin golcü listesi senin girdiğinden farklı; senin girdiğin korunuyor", v)
            L.append(f"• {v[:220]}")
        L.append('')
        B.append((3, '\n'.join(L)))
    B.append((7, f"Önizleme (onaylarsan site böyle görünecek): {onizleme}"))
    return konu, sigdir(B)


def hata_maili():
    r = oku('rapor.json', {})
    h = r.get('hata', [])
    konu = 'Otomatik güncelleme TFF verisini okuyamadı'
    L = ["Bugünkü otomatik güncellemede TFF'den veri okunurken hata oluştu. Sitede bir şey bozulmadı; "
         "okunamayan maçlar bir sonraki denemede tekrar alınacak.", '']
    if h:
        L.append('OKUNAMAYANLAR')
        L += [f"• {x[:200]}" for x in h[:8]]
        L.append('')
    L.append("Bu hata birkaç gün üst üste gelirse Claude'a \"otomatik güncelleme hata veriyor\" yaz.")
    return konu, sigdir([(9, '\n'.join(L))])


if __name__ == '__main__':
    a = argparse.ArgumentParser()
    a.add_argument('--pr', default='')
    a.add_argument('--onizleme', default='')
    a.add_argument('--hata', action='store_true')
    a = a.parse_args()
    konu, mesaj = hata_maili() if a.hata else onay_maili(a.pr, a.onizleme)
    print(json.dumps({'konu': konu, 'mesaj': mesaj}, ensure_ascii=False))
