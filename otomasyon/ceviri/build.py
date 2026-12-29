"""app.js → app.en.js, app.de.js, app.nl.js, app.fr.js
Kaynak metin parçalarını (string ve template parçaları) t*.tsv sözlüğüyle çevirir, dile özel kod yamalarını uygular,
başa dil yükleyici koyar. Türkçe app.js'in başına da yükleyiciyi ekler (seçili dil Türkçe değilse çeviriyi yükler).
Kullanım: python3 build.py /home/claude/td
"""
import glob, json, os, re, subprocess, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from runs import runs

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = sys.argv[1] if len(sys.argv) > 1 else '/home/claude/td'
LANGS = ['en']  # kullanıcı kararı 4 Ara 2026: şimdilik yalnızca İngilizce; de/nl/fr çevirileri t*.tsv'de hazır
GUARD_MARK = '/*FKDIL*/'

def load_T():
    T = {}
    for f in sorted(glob.glob(os.path.join(HERE, 't*.tsv'))):
        for ln in open(f, encoding='utf-8'):
            if not ln.strip(): continue
            p = ln.rstrip('\n').split('\t')
            if len(p) != 5: raise SystemExit(f'bozuk satır {f}: {p[:2]}')
            T[p[0]] = ['' if x == '∅' else x for x in p[1:]]
    return T

# dile özel kod yamaları: (Türkçe kaynak, {dil: yeni kaynak})
PATCH = [
    ("▲ Üst yaş: ${up.join(' ve ')}${EK_[up[up.length-1]]} ${/e/.test(EK_[up[up.length-1]])?'de':'da'} oynuyor",
     {'en': "▲ Also plays in ${up.join(' and ')}", 'de': "▲ Spielt auch in der ${up.join(' und ')}",
      'nl': "▲ Speelt ook in ${up.join(' en ')}", 'fr': "▲ Joue aussi en ${up.join(' et ')}"}),
    ("`${k==='UEFA'?'UEFA Gençlik Ligi':k}'${k==='UEFA'?'nde':EK_[k]?EK_[k].slice(1):'da'} ilk maç`",
     {'en': "`First match in ${k==='UEFA'?'the UEFA Youth League':k}`", 'de': "`Erstes Spiel · ${k==='UEFA'?'UEFA Youth League':k}`",
      'nl': "`Eerste wedstrijd in ${k==='UEFA'?'de UEFA Youth League':k}`", 'fr': "`Premier match en ${k==='UEFA'?'UEFA Youth League':k}`"}),
    ("`${k==='UEFA'?'UEFA Gençlik Ligi':k}'${k==='UEFA'?'nde':EK_[k]?EK_[k].slice(1):'da'} ilk gol`",
     {'en': "`First goal in ${k==='UEFA'?'the UEFA Youth League':k}`", 'de': "`Erstes Tor · ${k==='UEFA'?'UEFA Youth League':k}`",
      'nl': "`Eerste goal in ${k==='UEFA'?'de UEFA Youth League':k}`", 'fr': "`Premier but en ${k==='UEFA'?'UEFA Youth League':k}`"}),    ('`<i class="ms">MS</i>`', {'en': '`<i class="ms">FT</i>`', 'de': '`<i class="ms">Ende</i>`', 'nl': '`<i class="ms">Eind</i>`', 'fr': '`<i class="ms">Fin</i>`'}),
    ("'GBM'['WDL'", {'en': "'WDL'['WDL'", 'de': "'SUN'['WDL'", 'nl': "'WGV'['WDL'", 'fr': "'VNP'['WDL'"}),
    ("<small>${r[7]} puan</small>", {'en': "<small>${r[7]} pts</small>", 'de': "<small>${r[7]} Pkt.</small>", 'nl': "<small>${r[7]} ptn</small>", 'fr': "<small>${r[7]} pts</small>"}),
    ("fillText('CANLI YAYIN',540,y-18)",
     {'en': "fillText('LIVE STREAM',540,y-18)", 'de': "fillText('LIVESTREAM',540,y-18)", 'nl': "fillText('LIVESTREAM',540,y-18)", 'fr': "fillText('EN DIRECT',540,y-18)"}),
    ("v.ms?'MAÇ SONU':'CANLI'",
     {'en': "v.ms?'FULL TIME':'LIVE'", 'de': "v.ms?'ENDSTAND':'LIVE'", 'nl': "v.ms?'EINDSTAND':'LIVE'", 'fr': "v.ms?'FIN DU MATCH':'EN DIRECT'"}),
]

# çevrilmeyecek tek kelimelik anahtarlar ve kod parçaları
NOTR = {'lig', 'puan', 'kadro', 'oyuncu', 'sarı', 'Fenerbahçe', 'Tam', 'genel', 'maclar', 'takim', 'all', 'uyl'}
# e-postayla bize gelen iç metinler Türkçe kalsın
KEEP = {'Oyuncu:', 'Önerilen mevki:', 'nBağı:', 'nKaldırılacak:', 'Sayfa:', '· kayıt no', 'Yeni fotoğraf önerisi ·', 'Site geneli', ', Türkiye', 'Stadı'}

def esc_s(v, q):
    v = v.replace('\\', '\\\\').replace(q, '\\' + q).replace('\n', '\\n').replace('\r', '\\r')
    return q + v + q

def esc_t(v):
    return v.replace('\\', '\\\\').replace('`', '\\`').replace('${', '\\${')

def segments(src):
    tmp = os.path.join(HERE, '_src.js'); open(tmp, 'w', encoding='utf-8').write(src)
    out = []
    for ex, js in (('extract.js', '_s1.json'), ('extract2.js', '_s2.json')):
        subprocess.run(['node', os.path.join(HERE, ex), tmp, os.path.join(HERE, js)], check=True, capture_output=True)
        out += json.load(open(os.path.join(HERE, js)))
    # acorn konumları UTF-16 birimi; Python dizini koda noktası: dönüştür (emoji vb.)
    m16 = {}; u = 0
    for i, ch in enumerate(src):
        m16[u] = i; u += 2 if ord(ch) > 0xFFFF else 1
    m16[u] = len(src)
    seen = {}
    for o in out:
        o['s'], o['e'] = m16[o['s']], m16[o['e']]
        seen[(o['s'], o['e'])] = o
    return sorted(seen.values(), key=lambda o: o['s'])

def translate(src, T, li):
    segs = segments(src)
    pieces = []; pos = 0; nrep = 0
    for o in segs:
        s, e, k = o['s'], o['e'], o['k']
        if k == 's':
            v = json.loads(json.dumps(o['v']))
            if re.fullmatch(r'[a-zçğıöşü]+', v) or v in NOTR: continue
        else:
            v = src[s:e]
        R = runs(v, k)
        if not R: continue
        new = v; changed = False
        for a, b, t in sorted(R, reverse=True):
            if t in NOTR or t in KEEP or t not in T: continue
            tr = T[t][li]
            if tr == t: continue
            if k == 't':
                # template raw: kaçışlı karakter içeren parçaları atla (güvenlik)
                if '\\' in t: continue
                tr = esc_t(tr)
            new = new[:a] + tr + new[b:]; changed = True
            # boş çeviri: önceki boşluğu da al
            if tr == '' and a > 0 and new[a - 1] == ' ': new = new[:a - 1] + new[a:]
        if not changed: continue
        pieces.append(src[pos:s]); pieces.append(esc_s(new, src[s]) if k == 's' else new); pos = e; nrep += 1
    pieces.append(src[pos:])
    return ''.join(pieces), nrep

def guard(lang):
    pre = "window.FKCEVIRI=1;window.FKDIL='%s';" % lang if lang != 'tr' else ''
    langs = json.dumps(LANGS).replace('"', "'")
    return (GUARD_MARK + pre + "if(window.FKDIL===undefined){try{window.FKDIL=localStorage.getItem('fk_dil')||'tr'}catch(e){window.FKDIL=(/^fkdil=(\\w+)$/.exec(window.name)||[])[1]||'tr'}}"
            "if(!window.FKCEVIRI&&" + langs + ".includes(window.FKDIL)){const s=document.createElement('script');"
            "s.src='app.'+window.FKDIL+'.js'+((document.currentScript&&document.currentScript.src.match(/\\?v=\\w+/))||[''])[0];document.head.append(s)}else\n")

def main():
    T = load_T()
    fixer = open(os.path.join(HERE, 'fixer.js'), encoding='utf-8').read()
    p = os.path.join(ROOT, 'app.js')
    src = open(p, encoding='utf-8').read()
    if src.startswith(GUARD_MARK): src = src.split('\n', 1)[1]
    assert src.startswith('{'), 'app.js { ile başlamalı'
    ALL = ['en', 'de', 'nl', 'fr']
    for lang in LANGS:
        li = ALL.index(lang)
        s = src
        for tr_src, M in PATCH:
            assert s.count(tr_src) == 1, ('yama bulunamadı', tr_src[:50])
            s = s.replace(tr_src, M[lang])
        s, n = translate(s, T, li)
        STATIC = {k: v[li] for k, v in T.items()}
        fx = fixer.replace('__LANG__', lang).replace('__STATIC__', json.dumps(STATIC, ensure_ascii=False))
        s = s[0] + '\n' + fx + '\n' + s[1:]
        out = guard(lang) + s
        open(os.path.join(ROOT, f'app.{lang}.js'), 'w', encoding='utf-8').write(out)
        r = subprocess.run(['node', '--check', os.path.join(ROOT, f'app.{lang}.js')], capture_output=True, text=True)
        print(lang, n, 'parça çevrildi', 'OK' if not r.returncode else r.stderr[:500])
    open(p, 'w', encoding='utf-8').write(guard('tr') + src)
    r = subprocess.run(['node', '--check', p], capture_output=True, text=True); print('tr', 'OK' if not r.returncode else r.stderr[:500])

if __name__ == '__main__':
    main()
