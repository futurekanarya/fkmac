/* Deneme turu (geçici). Yalnızca test sitesinde ve Türkçe sayfalarda yüklenir. Cevaplar bu cihazda durur (fk_tt1); bilgisayardaki üç eski/yeni seçimi fk_den2'de. */
(() => {
  if (document.getElementById('tt')) return;
  const TEL = matchMedia('(max-width:760px)').matches, AN = TEL ? 'fk_tt1t' : 'fk_tt1p', D2 = 'fk_den2', F = window.FKD;
  const oku = (k, v) => { try { return Object.assign(v, JSON.parse(localStorage.getItem(k) || '{}')); } catch (e) { return v; } }, yaz = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const st = oku(AN, { c: {}, n: {}, i: 0, ac: 0 }), ds = oku(D2, { s: {}, n: {}, i: 0 });
  const nm = document.currentScript?.dataset.m, nx = nm ? `/mac/${nm}/` : '/';
  const D = TEL ? 'dokun' : 'tıkla', DN = TEL ? 'dokununca' : 'tıklayınca';
  /* b bölüm, t başlık, x ne yapılacak, u sayfa, k önce basılacak düğme, h işaretlenecek yer, c yalnızca telefon (t) ya da bilgisayar (p), s eski/yeni seçimi */
  const L = [
    { b: 'Ana sayfa', t: 'Takım düğmeleri', u: '/', h: '.card.head', x: `U19, U17, U16, U15 ve U14’e sırayla ${D}, sonra “Ana sayfa”ya dön. Yılın yanındaki soru işaretine de ${D}: kısa bir açıklama açılmalı.` },
    { t: 'Arama', u: '/', h: '.brand .search', x: TEL ? 'Arama kutusuna “kaan” yaz. Fotoğraflı öneriler çıkmalı. Birini aç, sonra geri dön.' : 'Klavyede / tuşuna bas, “kaan” yaz. Fotoğraflı öneriler çıkmalı. Ok tuşlarıyla in, Enter’la aç, sonra geri dön.' },
    { t: 'Skor şeridi', u: '/', h: '.ssr', x: TEL ? 'Skorları yana kaydır. Sonra sarı oka dokun: sonuçlar golcüleriyle açılmalı. Tekrar dokununca kapanmalı.' : 'Oklarla yana git. Sonra sarı oka tıkla: sonuçlar golcüleriyle açılmalı. Tekrar tıklayınca kapanmalı.' },
    { c: 't', t: 'Alt menü', u: '/', h: '#alt', x: 'Beş simgeye sırayla dokun: ana sayfa, takip, sonuçlar, fikstür, istatistik. Sayfayı aşağı kaydırınca menü küçülmeli, yukarı kaydırınca geri gelmeli.' },
    { c: 'p', t: 'Filtre çubuğu', u: '/', h: '.hfc', x: 'Tümü, Takip ettiklerim, Sonuçlar, Fikstür ve İstatistikler’e sırayla tıkla. Her birinde sayfa değişmeli.' },
    { t: 'Sıradaki maç kartı', u: '/', h: '#s-bugun', x: `“Türkiye saati”ne ${D}: saatler bulunduğun yere göre değişmeli. Sonra bir maça ${D}: maç sayfası açılmalı.` },
    { t: 'Golcüler', u: '/', h: '#s-gol', x: `Sıralama ve goller doğru mu? Bir oyuncuya ${D}, sayfası açılmalı.` },
    { t: 'Gol krallığı yarışı', u: '/', h: '#s-yaris', x: `“Oyuncu seç”e ${D}. Bir oyuncu ekle, birini çıkar. Çizgiler değişmeli.` },
    { t: 'Akademiye yeni katılanlar', u: '/', h: '#s-yeni', x: TEL ? 'Kartları parmağınla kaydır. Sonra “Hepsini listele”ye dokun.' : 'Oyunculara bak, birine tıkla. Listenin tamamını da aç.' },
    { t: 'Sonuçlar', u: '/', f: 'son', h: '#s-sonuc', x: 'Son maçlar doğru mu? Golcüler maçların altında değil, ayrı bölümde olmalı.' },
    { c: 't', t: 'Sezon takvimi', u: '/', h: '[data-szt]', x: '“Sezon takvimi”ne dokun. Pencerede her kare bir maç. Birine dokun, sonra pencereyi kapat.' },
    { t: 'Fikstür', u: '/', f: 'fik', h: '.fkl,[data-dnsz]', x: `Takım ve “iç saha / deplasman” seçeneklerine ${D}. Liste hemen değişmeli.` },
    { t: 'İstatistikler', u: '/', f: 'ist', h: '#view .card', x: 'Aşağı kadar kaydır. Boş kart, taşan yazı ya da yanlış sayı var mı?' },
    { t: 'Yol tarifi', u: '/', h: '.vyer', x: `“Yol tarifi”ne ${D}: harita doğru yeri göstermeli.` },
    { b: 'Takım sayfası', t: 'Genel', u: '/u17/', k: '#tabs [data-t=genel]', h: '.nxc', x: 'Sıradaki maç, son maçlar, sezonun ilk 11’i ve golcüler görünmeli. İlk 11’deki yerler doğru mu?' },
    { t: 'Puan durumu', u: '/u17/', k: '#tabs [data-t=puan]', h: '#view .card', x: `Tablo TFF ile aynı mı? Başlıktaki kısaltmalara ${D}, açıklaması çıkmalı.${TEL ? ' Hafta hafta sıra çizgisine de bak.' : ''}` },
    { t: 'Maçlar', u: '/u17/', k: '#tabs [data-t=maclar]', h: '#view .card', x: `Gelecek ve oynanan maçlara bak. Birine ${D}, sonra geri dön: aynı yerde kalmalısın.` },
    { t: 'Kadro', u: '/u17/', k: '#tabs [data-t=kadro]', h: '#view .card', x: `“Dk” ve “Gol” başlıklarına ${D}: sıra değişmeli. Bütün adlar tam okunmalı.` },
    { t: 'Oyuncu ve kaleci tabloları', u: '/u17/', k: '#tabs [data-t=oyuncu]', h: '#view .card', x: 'Gol, süre ve kaleci tablolarına bak. Gol yenmeyen maç sayıları doğru mu?' },
    { t: 'Takım istatistikleri', u: '/u17/', k: '#tabs [data-t=takim]', h: '#view .card', x: 'Sezon özeti ve gol dakikalarına bak. Yanlış duran sayı var mı?' },
    { b: 'Maç sayfası', t: 'Maç olayları', u: '/mac/359322/', h: '.mpage', x: 'Goller, kartlar ve değişiklikler doğru sırada ve doğru takımın tarafında mı?' },
    { t: 'Sahadaki kadro', u: '/mac/359322/', h: '.mpitch', x: `Kaleci üstte olmalı. Oyuncular doğru yerde mi? Birine ${D}, sayfası açılmalı.` },
    { t: 'Maçın oyuncusu', u: '/mac/359322/', h: '#motm', x: 'Oylama açıksa giriş yapıp oy ver, sonra oyunu değiştir. Kapandıysa sonuç görünmeli.' },
    { t: 'Paylaşma', u: '/mac/359322/', h: '.shrw', x: 'Paylaş düğmesinden önce linki, sonra görseli dene. Görselde skor ve golcüler doğru mu?' },
    { t: 'Oynanmamış maç', u: nx, h: '.uck', x: `Maç öncesi üç bilgiye bak. “Takvime ekle” ve “Yol tarifi”ne ${D}. Saat ve saha doğru mu?` },
    { t: 'Canlı skor', u: nx, h: '.mpage', x: 'Bunu maç sırasında dene: skor ve dakika sayfayı yenilemeden değişmeli. Şu an maç yoksa atla.', z: 1 },
    { b: 'Oyuncu sayfası', t: 'Oyuncunun üst bölümü', u: '/oyuncu/cengiz-saidoglu/', h: '.phd', x: `“Takip et”, “Karşılaştır” ve “Paylaş”a ${D}. Fotoğraf, numara ve mevki doğru mu?` },
    { t: 'Sezon sayıları', u: '/oyuncu/cengiz-saidoglu/', h: '.dnsc,.ppn', x: `“Milli takım”a ${D}, sonra “Lig”e dön. Sayılar değişmeli.` },
    { t: 'Kariyer ve maçlar', u: '/oyuncu/cengiz-saidoglu/', h: '#kmk', x: 'Eski takımlar ve kilometre taşları doğru mu? Aşağıdaki maçlardan birini aç, geri dön.' },
    { t: 'Karşılaştırma', u: '/karsilastir/?o=cengiz-saidoglu,umut-kaya', h: '#view .card', x: 'Bir oyuncu daha ekle, birini çıkar. En yüksek sayı belirgin olmalı.' },
    { b: 'Haftanın sayfası', t: 'Haftanın özeti', u: '/hafta/', h: '.hfb', x: 'Senin seçtiğin çizgi simgeler görünmeli. Önceki haftaya geç, sonra geri gel. Görsel olarak paylaşmayı da dene.' },
    { t: 'Haftanın 11’i', u: '/hafta/', h: '.h11', x: 'Açıksa kendi 11’ini kur ve gönder. Kapalıysa sonuç ya da açılış zamanı yazmalı.' },
    { b: 'Hesap ve bildirimler', t: 'Google ile giriş', u: '/', h: '#hbtn', z: 1, x: `${TEL ? 'Sağ üstteki kişi simgesine dokun' : '“Giriş yap”a tıkla'}, gerçek hesabınla gir. Çıkış yapıp tekrar girmeyi de dene. Bunu ben deneyemedim.` },
    { t: 'Takip etme', u: '/', f: 'tak', h: '.tkb,.fcard,.tkl', x: 'İki takım ve bir oyuncu takip et. Burada görünmeliler. Girişliyken diğer cihazında da aynı olmalı.' },
    { t: 'Bildirimler', u: '/sss/', h: '[data-bilac]', z: 1, x: `Bu düğmeye ${D}, izin ver, takım seç. Deneme bildirimi varsa gönder: ${TEL ? 'telefonuna' : 'bilgisayarına'} düşmeli.${TEL ? ' iPhone’da önce siteyi ana ekrana eklemen gerekir.' : ''}` },
    { b: 'Diğer', t: 'Sık sorulan sorular', u: '/sss/', h: '.sssh', x: 'Birkaç soruyu aç kapat. Cevaplar açık ve doğru mu?' },
    { t: 'Düzeltme bildirme', u: '/oyuncu/cengiz-saidoglu/', h: '#view [data-rep]', x: `Kalem düğmesine ya da “bilgisini düzelt”e ${D}. Form açılmalı. Göndermen gerekmez, kapat.` },
    { t: 'Gizlilik sayfası', u: '/gizlilik/', dis: 1, x: `“Göster”e ${D}: sayfa yeni sekmede açılır. Yanlış ya da eksik bir şey var mı?` },
    { t: 'İngilizce', u: '/', h: '[data-dilac]', x: `Sayfanın altından dili İngilizce yap, biraz gez, sonra Türkçeye dön. Bu panel İngilizcede gizlenir; Türkçeye dönünce kaldığın yerden sürer.` },
    { b: 'Telefon', c: 't', t: 'Yakınlaştırma', u: '/u17/', x: 'Düğmelere hızlı iki kez dokun: ekran büyümemeli. Arama kutusuna dokununca da yakınlaşmamalı.', z: 1 },
    { c: 't', t: 'Telefonu yan çevirme', u: '/', x: 'Telefonu yan çevir, biraz gez, geri çevir. Düzen bozulmamalı.', z: 1 },
    { c: 't', t: 'Ana ekrana ekleme', u: '/sss/', h: '[data-a2hs]', z: 1, x: 'Siteyi ana ekrana ekle ve oradan aç. Üst başlık ve alt menü kaydırırken yerinde kalmalı.' },
    { b: 'Bilgisayar', c: 'p', t: 'Pencereyi daraltma', u: '/', x: 'Tarayıcı penceresini yavaşça daralt ve genişlet. Yazılar üst üste binmemeli. Çok dar yaparsan telefon düzenine geçer.' },
    { c: 'p', t: 'Klavyeyle gezme', u: '/u17/', x: 'Tab tuşuyla ilerle. Nerede olduğun sarı çerçeveyle belli olmalı. Enter açmalı, Esc pencereyi kapatmalı.' },
    ...(F && !TEL ? [
      { b: 'Eski mi, yeni mi?', c: 'p', s: 'sira', t: 'Hafta hafta sıra', y: 'puan', h: '#s-sira', x: 'Puan durumunun altındaki çizgi, takımımızın her hafta kaçıncı olduğunu gösterir. Bir takım adına tıkla, o da belirginleşsin.' },
      { c: 'p', s: 'takvim', t: 'Sezon takvimi', y: 'ana', h: '#s-sonuc', x: '“Son sonuçlar”ın yanındaki “Sezon takvimi”ne tıkla. Bütün sezon bir pencerede açılır.' },
      { c: 'p', s: 'hareket', t: 'Ortak hareket ayarı', y: 'ana', x: 'Düğme ve pencereler aynı hızda açılıp kapanır. Fark küçük: bir pencereyi açıp kapatarak dene.' }] : []),
    { b: 'Son', t: 'Genel izlenim', u: '/', bos: 1, x: 'Hoşuna gitmeyen, eksik ya da yavaş bulduğun bir şey var mı? “Not yaz”la ekle.' },
  ].filter((s) => !s.c || s.c === (TEL ? 't' : 'p'));
  { let b = ''; for (const s of L) { if (s.b) b = s.b; s.b = b; s.id = s.b + '/' + s.t; } }
  const son = L.length, kac = (t) => t.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const IK = { sol: 'M15 5l-7 7 7 7', sag: 'M9 5l7 7-7 7', asa: 'M5 9l7 7 7-7', yuk: 'M5 15l7-7 7 7', x: 'M6 6l12 12M18 6 6 18' }, ik = (k) => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${IK[k]}"/></svg>`;
  let not = false, liste = false, kuc = !!st.kuc, isa = null;
  const d = document.createElement('div'); d.id = 'tt'; d.setAttribute('role', 'region'); d.setAttribute('aria-label', 'Deneme turu');
  const sakla = () => { st.kuc = kuc; yaz(AN, st); }, S = () => L[st.i], biten = () => L.filter((s) => st.c[s.id] || (s.s && ds.s[s.s])).length;
  const sorun = () => L.filter((s) => st.c[s.id] === 'h').length;
  const metin = () => { const y = (f) => L.filter(f).map((s) => `- ${s.b}: ${s.t}${st.n[s.id] ? ' → ' + st.n[s.id] : ''}`).join('\n') || '-';
    return `Deneme turu (${TEL ? 'telefon' : 'bilgisayar'}, ${innerWidth}×${innerHeight})\n${navigator.userAgent}\n\nSORUN VAR\n${y((s) => st.c[s.id] === 'h')}\n\nNOTLAR\n${y((s) => st.n[s.id] && st.c[s.id] !== 'h')}\n\nÇALIŞIYOR: ${L.filter((s) => st.c[s.id] === 'c').length}\n\nDENEMEDİM\n${y((s) => !s.s && !s.bos && !st.c[s.id])}${F && !TEL ? '\n\nESKİ / YENİ\n' + L.filter((s) => s.s).map((s) => `- ${s.t}: ${{ y: 'YENİ', e: 'ESKİ' }[ds.s[s.s]] || 'seçmedim'}`).join('\n') : ''}`; };
  function ciz() {
    d.className = !st.ac ? 'hap' : liste ? 'lis' : kuc ? 'kuc' : '';
    if (!st.ac) { d.innerHTML = `<button data-ac>Deneme turu <b>${biten()}/${son}</b></button>`; return; }
    if (liste) { let b = ''; d.innerHTML = `<div class="u"><b>Deneme turu <small>${biten()}/${son}${sorun() ? `, ${sorun()} sorun` : ''}</small></b><button data-liste aria-label="Listeyi kapat">${ik('x')}</button></div><ul>${L.map((s, i) => { const v = s.s ? ds.s[s.s] : st.c[s.id], h = s.b !== b ? `<li class="h">${b = s.b}</li>` : ''; return `${h}<li><button data-i="${i}"><i class="${v || ''}">${{ c: '✓', h: '!', y: '✓', e: '✓' }[v] || ''}</i><span>${s.t}${st.n[s.id] ? `<small>${kac(st.n[s.id])}</small>` : ''}</span></button></li>`; }).join('')}</ul><div class="k"><button class="pr" data-kopya>Sonuçları kopyala</button><p>Kopyaladıktan sonra Claude’a yapıştır. Cevapların bu cihazda durur, istediğin zaman devam edebilirsin.</p></div>`; return; }
    const s = S(), v = st.c[s.id], e = st.i + 1 === son;
    d.innerHTML = `<div class="u"><button data-i="${st.i - 1}" ${st.i ? '' : 'disabled'} aria-label="Önceki adım">${ik('sol')}</button><button class="sy" data-liste aria-label="Bütün adımlar, ${st.i + 1}. adım">${st.i + 1}/${son}<small>liste</small></button><button ${e ? 'data-liste' : `data-i="${st.i + 1}"`} aria-label="${e ? 'Sonuçlar' : 'Sonraki adım'}">${ik('sag')}</button><span>${kuc ? s.t : s.b}</span><button data-kuc aria-label="Paneli ${kuc ? 'büyüt' : 'küçült'}">${ik(kuc ? 'yuk' : 'asa')}</button><button data-kapa aria-label="Turu kapat">${ik('x')}</button></div>`
      + (kuc ? '' : `<h4>${s.t}${s.z ? '<em>gerçek cihazda dene</em>' : ''}</h4><p>${s.x}</p>`
      + (not ? `<textarea rows="3" maxlength="600" aria-label="Notun" placeholder="Ne oldu, nerede?">${kac(st.n[s.id] || '')}</textarea><button class="pr" data-tamam>Kaydet ve devam et</button>`
        : s.s ? `<div class="r">${[['e', 'Eski kalsın'], ['y', 'Yeni olsun']].map(([k, a]) => `<button data-sec="${k}" aria-pressed="${ds.s[s.s] === k}">${a}</button>`).join('')}<button data-goster>Göster</button></div>`
        : `<div class="r">${s.bos ? '' : `<button data-c="c" aria-pressed="${v === 'c'}">Çalışıyor</button><button data-c="h" aria-pressed="${v === 'h'}">Sorun var</button>`}${s.bos ? `<button data-not aria-pressed="${!!st.n[s.id]}">Not yaz</button><button data-liste>Sonuçları gör</button>` : '<button data-goster>Göster</button>'}</div>`));
  }
  const bul = (q) => q && [...document.querySelectorAll(q)].find((e) => e.getClientRects().length && !d.contains(e));
  const temiz = () => { isa?.classList.remove('ttis'); isa = null; };
  function isaret(n = 0) { temiz(); const s = S(), e = bul(s.h); if (!e) { if (s.h && n < 25) setTimeout(() => { if (S() === s && st.ac) isaret(n + 1); }, 120); return; }
    isa = e; e.classList.add('ttis'); if (getComputedStyle(e).position === 'fixed') return; const p = (document.querySelector('.brand')?.offsetHeight || 60) + 14, y = document.querySelector('.hfc'), r = e.getBoundingClientRect(); scrollBy({ top: r.top - p - (y && y.offsetParent && !y.contains(e) ? y.offsetHeight : 0), behavior: 'instant' }); }
  function goster(el) { const s = S(); if (s.dis) { temiz(); if (el) open(s.u, '_blank'); return; } document.querySelectorAll('dialog[open]').forEach((x) => x.close());
    if (s.s) { F.sec({ ...ds.s, [s.s]: 'y' }); if (!F.yerde(s.y)) F.git(s.y); return setTimeout(isaret, 60); }
    const u = new URL(s.u, location.origin); if (location.pathname !== u.pathname || (u.search && location.search !== u.search)) { st.git = 1; sakla(); location.href = u.href; return; }
    if (s.u === '/') window.FKF?.(s.f || 'all');
    const t = bul(s.k); t?.click(); setTimeout(isaret, t ? 350 : 80); }
  const git = (i) => { st.i = Math.max(0, Math.min(son - 1, i)); not = liste = false; sakla(); ciz(); goster(); };
  const ileri = () => { if (st.i + 1 < son) git(st.i + 1); else { liste = true; not = false; sakla(); ciz(); } };
  const notAl = () => { const t = d.querySelector('textarea'); if (!t) return; const v = t.value.trim(); if (v) st.n[S().id] = v; else delete st.n[S().id]; sakla(); };
  d.addEventListener('input', notAl);
  d.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; e.stopPropagation(); const v = b.dataset;
    if ('ac' in v) { st.ac = 1; kuc = false; git(st.i); }
    else if ('kapa' in v) { st.ac = 0; temiz(); sakla(); ciz(); }
    else if ('kuc' in v) { kuc = !kuc; not = false; sakla(); ciz(); }
    else if ('liste' in v) { liste = !liste; not = false; ciz(); }
    else if ('i' in v) git(+v.i);
    else if ('goster' in v) goster(1);
    else if ('not' in v) { not = true; ciz(); d.querySelector('textarea').focus(); }
    else if ('tamam' in v) { notAl(); ileri(); }
    else if ('sec' in v) { ds.s[S().s] = v.sec; yaz(D2, ds); F.sec({ ...ds.s }); ileri(); }
    else if ('c' in v) { st.c[S().id] = v.c; sakla(); if (v.c === 'h') { not = true; ciz(); d.querySelector('textarea').focus(); } else ileri(); }
    else if ('kopya' in v) { const m = metin(), ok = () => { b.textContent = 'Kopyalandı ✓'; }; (navigator.clipboard ? navigator.clipboard.writeText(m) : Promise.reject()).then(ok, () => { const t = document.createElement('textarea'); t.value = m; t.readOnly = true; t.rows = 8; b.replaceWith(t); t.focus(); t.select(); }); } });
  const css = document.createElement('style'); css.textContent = `
#tt{position:fixed;z-index:60;left:10px;right:10px;bottom:calc(env(safe-area-inset-bottom,0px) + 84px);box-sizing:border-box;padding:10px 12px 12px;border-radius:18px;border:1px solid #4a56a8;background:#141c5c;color:#fff;font:500 15px/1.4 Inter,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.45)}
#tt button{appearance:none;min-height:44px;min-width:44px;box-sizing:border-box;border:1px solid #4a56a8;border-radius:12px;background:#1e2872;color:#fff;font:600 14.5px/1.2 Inter,sans-serif;padding:0 10px;cursor:pointer;touch-action:manipulation}#tt button:disabled{opacity:.35}#tt button:focus-visible{outline:2px solid #fdb91e;outline-offset:2px}
#tt .u{display:flex;align-items:center;gap:4px;margin-bottom:6px}#tt .u button{border:0;background:none;padding:0;display:grid;place-items:center;flex:none}#tt .u .sy{display:block;padding:0 4px;line-height:1.15}#tt .u .sy small{display:block;font-size:12px;font-weight:500;color:#cfd6ff;text-decoration:underline}#tt .u span{flex:1;min-width:0;padding-left:6px;color:#cfd6ff;font-size:14px;line-height:1.2}#tt .u>b{flex:1;font-size:17px;padding-left:4px}#tt .u>b small{color:#fdb91e;font-size:14px;margin-left:4px}
#tt h4{margin:0 0 3px;font-size:17px;line-height:1.25}#tt h4 em{font-style:normal;font-size:12px;font-weight:700;color:#0a134e;background:#fdb91e;border-radius:6px;padding:2px 7px;margin-left:8px;vertical-align:2px;white-space:nowrap}#tt p{margin:0 0 11px;color:#dfe4ff;font-size:14.5px}
#tt .r{display:flex;gap:7px}#tt .r button{flex:1 1 auto;padding:0 8px}#tt [aria-pressed=true],#tt .pr{background:#fdb91e;border-color:#fdb91e;color:#0a134e;font-weight:700}#tt .pr{width:100%}#tt textarea{display:block;width:100%;box-sizing:border-box;margin:0 0 8px;padding:10px 12px;border-radius:12px;border:1px solid #6b76c4;background:#0b1248;color:#fff;font:500 16px/1.4 Inter,sans-serif;resize:none}
#tt.kuc{padding:4px 8px}#tt.kuc .u{margin:0}#tt.hap{left:auto;padding:0;border-radius:999px}#tt.hap button{border:0;background:none;border-radius:999px;padding:0 16px}#tt.hap b{color:#fdb91e;margin-left:4px}
#tt.lis{max-height:calc(100svh - 170px);overflow:auto;overscroll-behavior:contain;padding-top:0}#tt.lis .u{position:sticky;top:0;background:#141c5c;padding-top:6px;z-index:1}#tt ul{list-style:none;margin:0;padding:0}#tt li button{display:flex;align-items:center;gap:10px;width:100%;border:0;background:none;padding:4px 0;text-align:left;font-weight:500}#tt li span{min-width:0;overflow-wrap:anywhere}#tt li small{display:block;color:#cfd6ff;font-size:13px}#tt li.h{padding:12px 0 2px;color:#fdb91e;font-weight:700;font-size:14px}#tt li i{flex:none;width:24px;height:24px;box-sizing:border-box;border-radius:50%;border:1.5px solid #6b76c4;display:grid;place-items:center;font:700 13px/1 Inter,sans-serif}#tt li i:is(.c,.y,.e){background:#1b8a47;border-color:#1b8a47}#tt li i.h{background:#c93a34;border-color:#c93a34}#tt .k{position:sticky;bottom:-12px;background:#141c5c;padding:10px 0 12px}#tt .k p{margin:8px 0 0;font-size:13px}
.ttis{outline:3px solid #fdb91e!important;outline-offset:3px}
@media(max-width:760px){#tt:has(textarea){bottom:auto;top:calc(env(safe-area-inset-top,0px) + 66px)}}@media(min-width:761px){#tt{left:auto;right:20px;bottom:20px;width:420px}#tt.hap{width:auto}}body.kb #tt{bottom:calc(env(safe-area-inset-bottom,0px) + 150px)}@media(min-width:761px){body.kb #tt{bottom:90px}}@media(max-width:350px){#tt .r button{padding:0 5px;font-size:13.5px}}@media(max-height:480px){#tt{bottom:10px;max-height:calc(100svh - 20px);overflow:auto}}@media print{#tt{display:none}}`;
  document.head.append(css); ciz(); document.body.append(d);
  if (st.ac && st.git) { st.git = 0; sakla(); setTimeout(goster, 350, 0); }
})();
