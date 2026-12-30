/* Deneme turu (geçici). Yalnızca test sitesinde ve Türkçe sayfalarda yüklenir. Telefonda yalnızca değişen adımlar (d3: 1) sorulur, 3. tur. Cevaplar bu cihazda durur (telefon fk_tt3t, bilgisayar fk_tt2p); bilgisayardaki üç eski/yeni seçimi fk_den2'de. */
(() => {
  if (document.getElementById('tt')) return;
  const TEL = matchMedia('(max-width:760px)').matches, son1 = TEL ? 't' : 'p', AN = TEL ? 'fk_tt3t' : 'fk_tt2p', D2 = 'fk_den2', F = window.FKD;
  const oku = (k, v) => { try { return Object.assign(v, JSON.parse(localStorage.getItem(k) || '{}')); } catch (e) { return v; } }, yaz = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const st = oku(AN, { c: {}, n: {}, i: 0, ac: 0 }), ds = oku(D2, { s: {}, n: {}, i: 0 }), eski = TEL ? { c: {}, n: {} } : oku('fk_tt1p', { c: {}, n: {} });
  const nm = document.currentScript?.dataset.m, nx = nm ? `/mac/${nm}/` : '/', MAC = '/mac/359322/', OY = '/oyuncu/cengiz-saidoglu/';
  const D = TEL ? 'dokun' : 'tıkla', DN = TEL ? 'dokununca' : 'tıklayınca';
  /* Adım: t başlık, x ne yapılacak, h işaretlenecek yer, u sayfa (yoksa bölümün sayfası), f ana sayfa süzgeci, k önce basılacak düğme,
     g tasarım sorusu, z yalnızca gerçek cihazda, c yalnızca telefon (t) ya da bilgisayar (p), s eski/yeni seçimi, dis yeni sekme, bos yalnızca not */
  const B0 = [
    { b: 'Yeni kartlar', u: '/', L: [
      { g: 1, t: 'Sıradaki maç', h: '#s-bugun', x: `Saha çiziminde solda ev sahibi, ortada saat var. Maç başlayınca saatin yerine skor gelir. Sahaya ve alttaki üç maça ${D}, maç sayfası açılmalı.` },
      { g: 1, t: 'Haftanın özeti', h: '.hfkart', x: `Üç büyük sayı: maç, galibiyet, gol. Karta ${D}, haftanın sayfası açılmalı.` },
      { d3: 1, g: 1, t: 'Haftanın 11’i kartı', h: '#h11 .card', x: `Artık ayrı bir kart: sahada 11 boş forma. Sarı düğmeye ya da istediğin formaya ${D}, oyuncu seç. Seçim pazar akşamından çarşamba akşamına kadar açık.` },
      { g: 1, t: 'Takımlarımızın sırası', h: '.card:has(>.hfp)', x: `Sıra, puan ve maç küçük bir tabloda. Bir takıma ${D}, takım sayfası açılmalı.` },
      { g: 1, t: 'Takımlarım', h: '.tks,.tkb', x: `U19’dan U14’e takımlarını seç. Büyük sıra, son 5 maç ve sıradaki maç çıkmalı. Armalara ${DN} o maç açılmalı.` },
      { g: 1, t: 'Son sonuçlar', f: TEL ? 'son' : 'all', h: '#s-sonuc', x: 'Maçlar gün gün ayrıldı. Golcüler burada yazmaz, “Haftanın golcüleri”nde durur.' },
      { g: 1, t: 'Akademinin golcüleri', h: '#s-gol', x: `Gol sayısı bir kez, büyük yazıyor. Aynı golde olanlar yan yana. Bir oyuncuya ${D}, sayfası açılmalı.` },
      { d3: 1, g: 1, t: 'Akademiye yeni katılanlar', h: '#s-yeni', x: TEL ? '“Hepsini listele”ye dokun, sonra “Kartlara dön” ile kaydırılan kartlara geri gel.' : 'Bir satıra tıkla, oyuncu açılmalı. Geri dön, alttaki “oyuncunun hepsi” yazısına tıkla: liste uzamalı.' },
      { g: 1, t: 'Bir maçta en çok gol', h: '#s-rekor', x: `Üç gollüler ve iki gollüler ayrı. Bir satıra ${D}, o maç açılmalı.` },
      { d3: 1, g: 1, t: 'İç saha ve yol tarifi', h: '.vyer', x: `Dereağzı’nda önümüzdeki maçlar tarihe göre dizilir. “Yol tarifi”ne ${D}: harita doğru yeri göstermeli.` }] },
    { b: 'Ana sayfanın kalanı', u: '/', L: [
      { d3: 1, t: 'Takım düğmeleri', h: '.card.head', x: `U19, U17, U16, U15 ve U14’e sırayla ${D}. Kartın yüksekliği oynamamalı, U ile sayı aynı boyda olmalı.` },
      { d3: 1, t: 'Arama', h: '.brand .search', x: TEL ? 'Kutuda ne arayabileceğin yazmalı. “kaan” yaz, öneriler çıkmalı.' : 'Kutuda ne arayabileceğin yazmalı. Klavyede / tuşuna bas, “kaan” yaz. Ok tuşlarıyla in, Enter’la aç, geri dön.' },
      { d3: 1, t: 'Skor şeridi', h: '.ssr', x: `Sarı oka ${D}: gri zemin kartın üstünü tamamen kaplamalı. Tarih ile takım yazısı aynı hizada olmalı.` },
      { c: 't', t: 'Alt menü', h: '#alt', x: 'Beş simgeye sırayla dokun. Aşağı kaydırınca küçülmeli, yukarı kaydırınca geri gelmeli.' },
      { c: 'p', t: 'Filtre çubuğu', h: '.hfc', x: 'Tümü, Takip ettiklerim, Sonuçlar, Fikstür ve İstatistikler’e sırayla tıkla. Sayfa her birinde değişmeli.' },
      { t: 'Takip ettiklerim', f: 'tak', h: '.fcard,.tkb,.tks', x: 'Bu kart eskisi gibi kaldı. Bir oyuncuyu takip et, burada görünmeli. Takibi bırakınca gitmeli.' },
      { t: 'Gol krallığı yarışı', h: '#s-yaris', x: `Bu kart da eskisi gibi kaldı. “Oyuncu seç”e ${D}, birini ekle, birini çıkar. Çizgiler değişmeli.` },
      { c: 't', t: 'Sezon takvimi', h: '[data-szt]', x: '“Sezon takvimi”ne dokun. Her kare bir maç. Birini aç, sonra pencereyi kapat.' },
      { d3: 1, t: 'Fikstür', f: 'fik', h: '.fkl,[data-dnsz]', x: `Üstteki düğmelere ${D}. Seçilen düğme sarı olmalı, liste hemen değişmeli.` },
      { t: 'İstatistikler', f: 'ist', h: '#view .card', x: 'En alta kadar kaydır. Boş kart, taşan yazı ya da yanlış sayı var mı?' }] },
    { b: 'Takım sayfası', u: '/u17/', L: [
      { t: 'Genel', k: '#tabs [data-t=genel]', h: '.nxc', x: 'Sıradaki maç, son maçlar, sezonun ilk 11’i ve golcüler doğru mu?' },
      { t: 'Puan durumu', k: '#tabs [data-t=puan]', h: '#view .card', x: `Tablo TFF ile aynı mı? Başlıktaki bir kısaltmaya ${D}, açıklaması çıkmalı.${TEL ? ' Altındaki hafta hafta sıra çizgisine de bak.' : ''}` },
      { d3: 1, g: 1, t: 'Maçlar', k: '#tabs [data-t=maclar]', h: '.tmg', x: 'Sıradaki maç büyük, sonrakiler altında; oynanan maçlar ayrı kartta. Listenin ortasından bir maç aç, geri dön: aynı yerde kalmalısın.' },
      { d3: 1, t: 'Kadro', k: '#tabs [data-t=kadro]', h: '#view .card', x: 'Fotoğraflar her satırda görünmeli, adlar tam okunmalı. “Dk” ve “Gol” başlıkları sırayı değiştirmeli.' },
      { t: 'Oyuncu ve kaleci tabloları', k: '#tabs [data-t=oyuncu]', h: '#view .card', x: 'Goller, süreler ve kalecilerin gol yemediği maçlar doğru mu?' },
      { t: 'Takım istatistikleri', k: '#tabs [data-t=takim]', h: '#view .card', x: 'Sezon özeti ve gol dakikalarına bak. Yanlış duran sayı var mı?' }] },
    { b: 'Maç sayfası', u: MAC, L: [
      { t: 'Maç olayları', h: '.mpage', x: 'Goller, kartlar ve değişiklikler doğru sırada ve doğru takımın tarafında mı?' },
      { t: 'Sahadaki kadro', h: '.mpitch', x: `Kaleci üstte olmalı. Yerler doğru mu? Bir oyuncuya ${D}, sayfası açılmalı.` },
      { u: '/', t: 'Maçın oyuncusu', h: '#s-oy>*', x: 'Oylama maçtan sonra 24 saat açık kalır ve kartı burada çıkar. Açıksa giriş yapıp oy ver. Kart yoksa bu adımı atla, bir maçtan sonra dene.' },
      { d3: 1, g: 1, t: 'Maç bileti görseli', h: '.shrw', x: 'Paylaş simgesinden görseli seç. Bilette skor, golcüler ve saha doğru mu? Alttaki kalın çizgiler gollerin dakikası.' },
      { d3: 1, g: 1, u: nx, t: 'Oynanmamış maçın bileti', h: '.shrw', x: 'Bu maçın görselini de paylaş. Skor yerine başlama saati yazmalı.' },
      { u: nx, t: 'Oynanmamış maç', h: '.uck', x: `Maç öncesi bilgilere bak. “Takvime ekle” ve “Yol tarifi”ne ${D}. Saat ve saha doğru mu?` },
      { u: nx, z: 1, t: 'Canlı skor', h: '.mpage', x: 'Maç oynanırken dene. Skor ve dakika, sayfayı yenilemeden değişmeli. Ana sayfadaki sahada da aynı skor olmalı.' }] },
    { b: 'Oyuncu sayfası', u: OY, L: [
      { d3: 1, t: 'Üst bölüm', h: '.phd', x: `Numara büyük ve sarı yazmalı. “Takip et”, “Karşılaştır” ve “Paylaş”a ${D}. Fotoğraf, numara ve mevki doğru mu?` },
      { t: 'Sezon sayıları', h: '.dnsc,.ppn', x: `“Milli takım”a ${D}, sonra “Lig”e dön. Sayılar değişmeli.` },
      { t: 'Kariyer ve maçlar', h: '#kmk', x: 'Eski takımları ve kilometre taşları doğru mu? Aşağıdan bir maç aç, geri dön.' },
      { u: '/karsilastir/?o=cengiz-saidoglu,umut-kaya', t: 'Karşılaştırma', h: '#view .card', x: 'Bir oyuncu ekle, birini çıkar. Yüksek olan sayı belirgin olmalı.' }] },
    { b: 'Haftanın sayfası', u: '/hafta/', L: [
      { t: 'Haftanın özeti', h: '.hfb', x: 'Senin seçtiğin çizgi simgeler görünmeli. Önceki haftaya geç, geri gel.' },
      { d3: 1, g: 1, t: 'Hafta görseli', h: '.hfb', x: 'Haftanın görselini paylaş. Yeni zemin forma gibi çubuklu. Sonuçlar ve golcüler doğru mu?' },
      { t: 'Haftanın 11’i', h: '.h11', x: 'Açıksa 11’ini kur ve gönder. Kapalıysa üyelerin seçtiği 11 görünmeli.' },
      { g: 1, t: 'Sıra tablosu', h: '.card:has(>.hfp)', x: 'Ana sayfadaki yeni tablo burada da var. Bu sayfaya yakışmış mı?' }] },
    { b: 'Hesap ve bildirim', u: '/', L: [
      { z: 1, t: 'Google ile giriş', h: '#hbtn', x: `${TEL ? 'Sağ üstteki kişi simgesine dokun' : '“Giriş yap”a tıkla'} ve kendi hesabınla gir. Çıkış yapıp yeniden girmeyi de dene. Bunu ben deneyemedim.` },
      { z: 1, t: 'İki cihazda takip', f: 'tak', h: '.tkb,.tks,.fcard', x: `Girişliyken bir takım takip et. ${TEL ? 'Bilgisayarında' : 'Telefonunda'} da aynı takım görünmeli.` },
      { z: 1, u: '/sss/', t: 'Bildirimler', h: '[data-bilac]', x: `Düğmeye ${D}, izin ver, takım seç. Deneme bildirimi gönder: ${TEL ? 'telefonuna' : 'bilgisayarına'} düşmeli.${TEL ? ' iPhone’da önce siteyi ana ekrana ekle.' : ''}` }] },
    { b: 'Yardım ve dil', u: '/sss/', L: [
      { t: 'Sık sorulan sorular', h: '.sssh', x: 'Birkaç soruyu aç kapat. Cevaplar açık ve doğru mu?' },
      { u: OY, t: 'Düzeltme bildirme', h: '#view [data-rep]', x: `Kalem düğmesine ya da “bilgisini düzelt”e ${D}. Form açılmalı. Göndermeden kapat.` },
      { u: '/gizlilik/', dis: 1, t: 'Gizlilik sayfası', x: `“Yerini göster”e ${D}, sayfa yeni sekmede açılır. Yanlış ya da eksik bir şey var mı?` },
      { u: '/', t: 'İngilizce', h: '[data-dilac]', x: 'Sayfanın altından İngilizceye geç, yeni kartlara bak, Türkçeye dön. Bu panel İngilizcede gizlenir, dönünce kaldığın yerden sürer.' }] },
    { b: TEL ? 'Telefonun kendisi' : 'Bilgisayarın kendisi', u: '/', L: [
      { c: 't', z: 1, u: '/u17/', t: 'Yakınlaştırma', x: 'Düğmelere hızlı iki kez dokun, ekran büyümemeli. Arama kutusuna dokununca da büyümemeli.' },
      { c: 't', z: 1, t: 'Yan çevirme', x: 'Telefonu yan çevir, biraz gez, geri çevir. Düzen bozulmamalı.' },
      { c: 't', z: 1, u: '/sss/', t: 'Ana ekrana ekleme', h: '[data-a2hs]', x: 'Siteyi ana ekrana ekle, oradan aç. Kaydırırken üst başlık ve alt menü yerinde kalmalı.' },
      { c: 'p', t: 'Pencereyi daraltma', x: 'Pencereyi yavaşça daralt ve genişlet. Yazılar üst üste binmemeli.' },
      { c: 'p', u: '/u17/', t: 'Klavyeyle gezme', x: 'Tab tuşuyla ilerle, yerin sarı çerçeveyle belli olmalı. Enter açmalı, Esc pencereyi kapatmalı.' }] },
    ...(F && !TEL ? [{ b: 'Eski mi, yeni mi?', u: '/', L: [
      { s: 'sira', y: 'puan', t: 'Hafta hafta sıra', h: '#s-sira', x: 'Puan durumunun altındaki çizgi, takımımızın her hafta kaçıncı olduğunu gösterir. Bir takım adına tıkla.' },
      { s: 'takvim', y: 'ana', t: 'Sezon takvimi', h: '#s-sonuc', x: '“Son sonuçlar”ın yanındaki “Sezon takvimi”ne tıkla. Bütün sezon bir pencerede açılır.' },
      { s: 'hareket', y: 'ana', t: 'Ortak hareket ayarı', x: 'Düğmeler ve pencereler aynı hızda açılıp kapanır. Fark küçük: bir pencere açıp kapat.' }] }] : []),
    { b: 'Son söz', u: '/', L: [{ d3: 1, bos: 1, t: 'Genel izlenim', x: 'Hoşuna gitmeyen, eksik ya da yavaş bulduğun bir şey var mı?' }] },
  ];
  const B = B0.map((b) => ({ ...b, L: b.L.filter((s) => !TEL || s.d3) })).filter((b) => b.L.length);
  const L = B.flatMap((b) => b.L.filter((s) => !s.c || s.c === son1).map((s) => ({ u: b.u, ...s, b: b.b, id: b.b + '/' + s.t })));
  const son = L.length, kac = (t) => t.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const IK = { sol: 'm15 6-6 6 6 6', sag: 'm9 6 6 6-6 6', asa: 'm6 9 6 6 6-6', yuk: 'm6 15 6-6 6 6', x: 'M6 6l12 12M18 6 6 18' }, ik = (k) => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${IK[k]}"/></svg>`;
  let not = false, liste = false, kuc = !!st.kuc, isa = null; st.i = Math.max(0, Math.min(son - 1, st.i | 0));
  const d = document.createElement('div'); d.id = 'tt'; d.setAttribute('role', 'region'); d.setAttribute('aria-label', 'Deneme turu');
  const sakla = () => { st.kuc = kuc; yaz(AN, st); }, S = () => L[st.i], cev = (s) => (s.s ? ds.s[s.s] : st.c[s.id]) || (s.bos && st.n[s.id] ? 'c' : ''), biten = (Q = L) => Q.filter(cev).length;
  const metin = () => { const y = (f) => L.filter(f).map((s) => `- ${s.b}: ${s.t}${st.n[s.id] ? ' → ' + st.n[s.id] : ''}`).join('\n') || '-', v = (k) => (s) => st.c[s.id] === k;
    const bak = B.map((b) => { const Q = L.filter((s) => s.b === b.b && !s.s && !s.bos), E = Q.filter((s) => !cev(s)); return !E.length ? '' : `- ${b.b}: ${E.length === Q.length ? 'hiçbiri' : E.map((s) => s.t).join(', ')}`; }).filter(Boolean).join('\n') || '-';
    const e1 = [...new Set([...Object.keys(eski.n), ...Object.keys(eski.c).filter((k) => eski.c[k] === 'h')])].map((k) => `- ${k.replace('/', ': ')}${eski.n[k] ? ' → ' + eski.n[k] : ''}`).join('\n');
    return `Deneme turu ${TEL ? 3 : 2} (${TEL ? 'telefon' : 'bilgisayar'}, ${innerWidth}×${innerHeight})\n${navigator.userAgent}\n\nTASARIMI DEĞİŞSİN\n${y((s) => s.g && v('h')(s))}\n\nSORUN VAR\n${y((s) => !s.g && v('h')(s))}\n\nNOTLAR\n${y((s) => st.n[s.id] && st.c[s.id] !== 'h')}\n\nBEĞENDİM: ${L.filter((s) => s.g && v('c')(s)).map((s) => s.t).join(', ') || '-'}\nÇALIŞIYOR: ${L.filter((s) => !s.g && v('c')(s)).length}\n\nBAKMADIM\n${bak}${F && !TEL ? '\n\nESKİ / YENİ\n' + L.filter((s) => s.s).map((s) => `- ${s.t}: ${{ y: 'YENİ', e: 'ESKİ' }[ds.s[s.s]] || 'seçmedim'}`).join('\n') : ''}${e1 ? '\n\nÖNCEKİ TURDAN KALAN\n' + e1 : ''}`; };
  const dug = (v, a, k = '') => `<button ${v}${k}>${a}</button>`;
  function bolumler() {
    return `<div class="u"><b class="n">${biten()}<small>/${son}</small></b><span class="a"><strong>Deneme turu</strong><small>Bir bölüm aç, istediğin adımdan başla</small></span><button data-liste aria-label="Bölümleri kapat">${ik('x')}</button></div>`
      + B.map((b) => { const Q = L.filter((s) => s.b === b.b), h = Q.filter((s) => st.c[s.id] === 'h').length; return !Q.length ? '' : `<details${S().b === b.b ? ' open' : ''}><summary><strong>${b.b}</strong>${h ? `<em>${h} düzeltilecek</em>` : ''}<span>${biten(Q)}/${Q.length}</span>${ik('asa')}</summary>${Q.map((s) => { const v = cev(s); return `<button data-i="${L.indexOf(s)}"${s === S() ? ' aria-current="step"' : ''}><i class="${v}" aria-hidden="true">${v ? (v === 'h' ? '!' : '✓') : ''}</i><span>${s.t}${st.n[s.id] ? `<small>${kac(st.n[s.id])}</small>` : ''}</span></button>`; }).join('')}</details>`; }).join('')
      + `<div class="k"><button class="pr" data-kopya>Sonuçları kopyala</button><p>Sonra Claude’a yapıştır. Yarım bıraksan da cevapların bu cihazda durur.</p></div>`;
  }
  function ciz() {
    d.className = !st.ac ? 'hap' : liste ? 'lis' : kuc ? 'kuc' : '';
    if (!st.ac) { d.innerHTML = `<button data-ac>Deneme turu <b>${biten()}/${son}</b></button>`; return; }
    if (liste) { d.innerHTML = bolumler(); d.scrollTop = 0; return; }
    const s = S(), v = cev(s), e = st.i + 1 === son, bas = (k, x, a) => dug(`data-${k}="${x}" aria-pressed="${v === x}"`, a);
    const ok = (y, i, a) => `<button class="o" ${i < 0 ? 'data-i="0" disabled' : i < son ? `data-i="${i}"` : 'data-liste'} aria-label="${a}">${ik(y)}</button>`;
    d.innerHTML = `<div class="u"><b class="n" aria-label="${st.i + 1}. adım, toplam ${son}">${st.i + 1}<small>/${son}</small></b><span class="a"><small>${s.b}</small><strong>${s.t}</strong></span><button data-kuc aria-label="Paneli ${kuc ? 'büyüt' : 'küçült'}">${ik(kuc ? 'yuk' : 'asa')}</button><button data-kapa aria-label="Turu kapat">${ik('x')}</button></div>`
      + (kuc ? '' : `<p>${s.z ? '<em>Gerçek cihazda dene.</em> ' : ''}${s.x}</p>`
      + (not ? `<textarea rows="3" maxlength="600" aria-label="Notun" placeholder="${s.g ? 'Neresi değişsin?' : s.bos ? 'Yazabilirsin' : 'Ne oldu, nerede?'}">${kac(st.n[s.id] || '')}</textarea><button class="pr" data-tamam>Kaydet ve devam et</button>`
        : `<div class="r">${ok('sol', st.i - 1, 'Önceki adım')}${s.s ? bas('sec', 'e', 'Eski kalsın') + bas('sec', 'y', 'Yeni olsun') : s.bos ? dug(`data-not aria-pressed="${!!st.n[s.id]}"`, 'Not yaz') : bas('c', 'c', s.g ? 'Beğendim' : 'Çalışıyor') + bas('c', 'h', s.g ? 'Değişsin' : 'Sorun var')}${ok('sag', st.i + 1, e ? 'Bölümler ve sonuçlar' : 'Sonraki adım')}</div><div class="alt">${dug('data-liste', e ? 'Sonuçları gör' : 'Bütün bölümler')}${s.bos ? '' : dug('data-goster', 'Yerini göster')}${s.bos || v === 'h' || st.n[s.id] ? '' : dug('data-not', 'Not ekle')}${!s.bos && (v === 'h' || st.n[s.id]) ? dug('data-not', 'Notu aç') : ''}</div>`));
  }
  const bul = (q) => q && [...document.querySelectorAll(q)].find((e) => e.getClientRects().length && !d.contains(e));
  const temiz = () => { isa?.classList.remove('ttis'); isa = null; d.classList.remove('ust'); };
  function isaret(n = 0) { temiz(); const s = S(), e = bul(s.h); if (!e) { if (s.h && n < 25) setTimeout(() => { if (S() === s && st.ac) isaret(n + 1); }, 120); return; }
    isa = e; e.classList.add('ttis'); if (getComputedStyle(e).position === 'fixed') return; const p = (document.querySelector('.brand')?.offsetHeight || 60) + 14, y = document.querySelector('.hfc'), r = e.getBoundingClientRect(); scrollBy({ top: r.top - p - (y && y.offsetParent && !y.contains(e) ? y.offsetHeight : 0), behavior: 'instant' });
    const q = d.getBoundingClientRect(), z = e.getBoundingClientRect(); if (z.top > q.top - 40 && z.left < q.right && z.right > q.left) d.classList.add('ust'); /* sayfanın sonundaki yer panelin altında kalmasın */ }
  /* el: kullanıcı bastı; geldi: sayfa bu adım için yeni açıldı, bir daha yönlendirme */
  function goster(el, geldi) { const s = S(); if (s.dis) { temiz(); if (el) open(s.u, '_blank'); return; } document.querySelectorAll('dialog[open]').forEach((x) => x.close());
    if (s.s) { F.sec({ ...ds.s, [s.s]: 'y' }); if (!F.yerde(s.y)) F.git(s.y); return setTimeout(isaret, 60); }
    const u = new URL(s.u, location.origin); if (!geldi && (location.pathname !== u.pathname || (u.search && location.search !== u.search))) { st.git = 1; sakla(); location.href = u.href; return; }
    if (s.u === '/') window.FKF?.(s.f || 'all');
    const k = bul(s.k), t = k && !k.hasAttribute('aria-current') ? k : null; t?.click(); setTimeout(isaret, t ? 350 : 80); }
  const git = (i) => { st.i = Math.max(0, Math.min(son - 1, i)); not = liste = false; sakla(); ciz(); goster(); };
  const ileri = () => { if (st.i + 1 < son) git(st.i + 1); else { liste = true; not = false; sakla(); ciz(); } };
  const notAl = () => { const t = d.querySelector('textarea[maxlength]'); if (!t) return; const v = t.value.trim(); if (v) st.n[S().id] = v; else delete st.n[S().id]; sakla(); };
  const yazdir = () => { not = true; ciz(); d.querySelector('textarea').focus(); };
  const IS = {
    ac() { st.ac = 1; kuc = false; git(st.i); }, kapa() { st.ac = 0; liste = not = false; temiz(); sakla(); ciz(); }, kuc() { kuc = !kuc; not = false; sakla(); ciz(); },
    liste() { liste = !liste; not = false; ciz(); }, i: (v) => git(+v), goster: () => goster(1), not: yazdir, tamam() { notAl(); ileri(); },
    sec(v) { ds.s[S().s] = v; yaz(D2, ds); F.sec({ ...ds.s }); ileri(); }, c(v) { st.c[S().id] = v; sakla(); v === 'h' ? yazdir() : ileri(); },
    kopya(v, b) { const m = metin(); (navigator.clipboard ? navigator.clipboard.writeText(m) : Promise.reject()).then(() => { b.textContent = 'Kopyalandı ✓'; }, () => { const t = document.createElement('textarea'); t.value = m; t.readOnly = true; t.rows = 8; t.setAttribute('aria-label', 'Sonuçlar'); b.replaceWith(t); t.focus(); t.select(); }); } };
  d.addEventListener('input', notAl);
  d.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; e.stopPropagation(); const k = Object.keys(IS).find((x) => x in b.dataset); if (k) IS[k](b.dataset[k], b); });
  const css = document.createElement('style'); css.textContent = `
#tt{position:fixed;z-index:60;left:10px;right:10px;bottom:calc(env(safe-area-inset-bottom,0px) + 84px);box-sizing:border-box;padding:10px 14px 4px;border-radius:14px;border:1px solid rgba(255,255,255,.3);background:#0a1248;color:#fff;font:400 15px/1.45 Inter,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.5)}
#tt button{appearance:none;min-height:44px;min-width:44px;box-sizing:border-box;border:1px solid rgba(255,255,255,.28);border-radius:12px;background:none;color:#fff;font:600 15px/1.2 Inter,sans-serif;padding:0 8px;cursor:pointer;touch-action:manipulation}#tt button:disabled{opacity:.3}#tt :is(button,summary):focus-visible{outline:2px solid #fdb91e;outline-offset:2px}@media(hover:hover){#tt button:hover:not([aria-pressed=true],.pr){background:rgba(255,255,255,.07)}}
#tt .u{display:flex;align-items:center;gap:2px}#tt .u button{border:0;padding:0;display:grid;place-items:center;flex:none;color:#b9c4ff}#tt .n{font:900 44px/1 FKSayi,Inter,sans-serif;color:#fdb91e;white-space:nowrap}#tt .n small{font-size:20px;color:#c9c8e6}#tt .a{flex:1;min-width:0;padding-left:12px;line-height:1.25}#tt .a small{display:block;font-size:14px;color:#c9c8e6}#tt .a strong{display:block;font-size:17px;font-weight:700}
#tt p{margin:8px 0 12px;color:#e6e9ff}#tt p em{font-style:normal;font-weight:700;color:#fdb91e}
#tt .r{display:flex;gap:8px}#tt .r button{flex:1 1 0}#tt .r .o{flex:none;padding:0;display:grid;place-items:center;color:#b9c4ff}#tt [aria-pressed=true],#tt .pr{background:#fdb91e;border-color:#fdb91e;color:#0a1452;font-weight:700}#tt .pr{width:100%;margin-bottom:8px}
#tt .alt{display:flex;justify-content:space-between;margin-top:6px;border-top:1px solid rgba(255,255,255,.14)}#tt .alt button{border:0;padding:0;font-size:14px;font-weight:500;color:#c9d0ff;text-decoration:underline;text-underline-offset:4px;text-decoration-color:rgba(253,185,30,.7)}
#tt textarea{display:block;width:100%;box-sizing:border-box;margin:0 0 8px;padding:10px 12px;border-radius:12px;border:1px solid rgba(255,255,255,.4);background:#060c36;color:#fff;font:400 16px/1.4 Inter,sans-serif;resize:none}
#tt.kuc{padding:4px 14px}#tt.kuc .n{font-size:32px}#tt.kuc .a small{display:none}#tt.kuc .a strong{font-size:15px}#tt.hap{left:auto;padding:0;border-radius:999px}#tt.hap button{border:0;border-radius:999px;padding:0 16px}#tt.hap b{color:#fdb91e;margin-left:4px}
#tt.lis{max-height:calc(100svh - 170px);overflow:auto;overscroll-behavior:contain;padding-top:0}#tt.lis .u{position:sticky;top:0;background:#0a1248;padding:10px 0;z-index:1}#tt .u:has(+details) .a strong{font-size:17px}
#tt details{border-top:1px solid rgba(255,255,255,.14)}#tt summary{display:flex;align-items:center;gap:10px;min-height:48px;list-style:none;cursor:pointer}#tt summary::-webkit-details-marker{display:none}#tt summary strong{flex:1;font-size:16px;color:#fff}#tt summary em{font-style:normal;font-size:14px;color:#ff9c95}#tt summary span{font-weight:700;font-variant-numeric:tabular-nums;color:#c9c8e6}#tt summary svg{color:#b9c4ff}#tt [open]>summary svg{rotate:180deg}
#tt details button{display:flex;align-items:center;gap:12px;width:100%;border:0;border-radius:8px;padding:4px 0;text-align:left;font-weight:500}#tt details button[aria-current]{color:#fdb91e}#tt details button span{min-width:0;overflow-wrap:anywhere}#tt details small{display:block;color:#c9c8e6;font-size:14px;line-height:1.35;font-weight:400}#tt i{flex:none;width:24px;height:24px;box-sizing:border-box;border-radius:50%;border:1.5px solid #6b76c4;display:grid;place-items:center;font:700 13px/1 Inter,sans-serif;color:#fff}#tt i:is(.c,.y,.e){background:#1b8a47;border-color:#1b8a47}#tt i.h{background:#c93a34;border-color:#c93a34}
#tt .k{position:sticky;bottom:-4px;background:#0a1248;padding:12px 0 6px;border-top:1px solid rgba(255,255,255,.14)}#tt .k p{margin:0;font-size:14px;color:#c9c8e6}
.ttis{outline:3px solid #fdb91e!important;outline-offset:3px}
@media(max-width:760px){:root #tt:has(textarea[maxlength]){bottom:auto;top:calc(env(safe-area-inset-top,0px) + 66px)}}@media(min-width:761px){#tt{left:auto;right:20px;bottom:20px;width:420px}#tt.hap{width:auto}}:root #tt.ust{bottom:auto;top:calc(env(safe-area-inset-top,0px) + 76px)}body.kb #tt{bottom:calc(env(safe-area-inset-bottom,0px) + 150px)}@media(min-width:761px){body.kb #tt{bottom:90px}}@media(max-width:350px){#tt{padding-inline:12px}#tt .n{font-size:36px}#tt .a{padding-left:8px}#tt .a strong{font-size:16px}#tt .r{gap:6px}#tt .r button{font-size:14px;padding:0 4px}}@media(max-height:480px){#tt,body.kb #tt,body.kb #tt.lis{bottom:10px;max-height:calc(100svh - 20px);overflow:auto}#tt.lis :is(.u,.k){position:static}}body.kb #tt.lis{max-height:calc(100svh - 236px)}@media print{#tt{display:none}}`;
  document.head.append(css); ciz(); document.body.append(d);
  if (st.ac && st.git) { st.git = 0; sakla(); setTimeout(goster, 350, 0, 1); }
})();
