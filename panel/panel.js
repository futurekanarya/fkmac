'use strict';
/* FK Panel · canlı skor, ilk 11 ve maç bilgisi. Giriş yalnızca yetkili Google hesabıyla (/api/panel). */
const GCID = '1097890867763-78n1u5369ebec9u1b543g4pq75jptet4.apps.googleusercontent.com';
const TD0 = { U19: 'Mustafa Ertem', U17: 'Cengiz Aydın', U16: 'Tayfun Seven', U15: 'Oğuz Mataracı', U14: 'Hakan Tecimer' };
const DIZ = {
  '4-3-3': [[1], [4], [3], [3]], '4-2-3-1': [[1], [4], [2], [3], [1]], '4-4-2': [[1], [4], [4], [2]],
  '4-1-4-1': [[1], [4], [1], [4], [1]], '3-5-2': [[1], [3], [5], [2]], '3-4-3': [[1], [3], [4], [3]], '5-3-2': [[1], [5], [3], [2]],
};
const ETK = { 1: ['Orta'], 2: ['Sağ', 'Sol'], 3: ['Sağ', 'Orta', 'Sol'], 4: ['Sağ kanat', 'Sağ iç', 'Sol iç', 'Sol kanat'], 5: ['Sağ', 'Sağ iç', 'Orta', 'Sol iç', 'Sol'] };
const ETK_D = { 3: ['Sağ stoper', 'Orta stoper', 'Sol stoper'], 4: ['Sağ bek', 'Sağ stoper', 'Sol stoper', 'Sol bek'], 5: ['Sağ bek', 'Sağ stoper', 'Libero', 'Sol stoper', 'Sol bek'] };
const ETK_F = { 1: ['Santrafor'], 2: ['Sağ forvet', 'Sol forvet'], 3: ['Sağ kanat', 'Santrafor', 'Sol kanat'] };
const etiket = (dz, i, j) => { const n = dz[i].length; if (i === 0) return 'Kaleci'; if (i === 1) return (ETK_D[n] || ETK[n] || [])[j] || ''; if (i === dz.length - 1) return (ETK_F[n] || ETK[n] || [])[j] || ''; return (ETK[n] || [])[j] || ''; };
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ini = (n) => n.split(/\s+/).filter(Boolean).map((w) => w[0]).slice(0, 2).join('').toLocaleUpperCase('tr');
const FYER = {};
const FOTO = (n) => { if (n in FYER) return FYER[n]; const v = typeof PH !== 'undefined' && PH[n]; return v ? '/photos/' + (/\.\w+$/.test(v) ? v : v + '.webp') : ''; };
const kisa = (n) => { const p = n.split(/\s+/).filter(Boolean); return p.length < 2 ? n : p.slice(0, -1).map((w) => w[0].toLocaleUpperCase('tr') + '.').join('') + ' ' + p[p.length - 1]; };
const av = (n) => FOTO(n) ? `<span class="av"><img src="${FOTO(n)}" alt="" loading="lazy"></span>` : `<span class="av">${esc(ini(n))}</span>`;
const ist = (d, t) => { const [a, b, c] = d.split('.'); const [h, mi] = (t || '12:00').split(':'); return new Date(Date.UTC(+c, +b - 1, +a, +h - 3, +mi)); };
const GUN = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'];
const gunAd = (d) => { const [a, b, c] = d.split('.'); return GUN[new Date(Date.UTC(+c, +b - 1, +a)).getUTCDay()]; };
const POSN = { KL: 'Kaleci', DF: 'Defans', OS: 'Orta saha', FV: 'Forvet' };
const SIRA = { KL: 0, DF: 1, OS: 2, FV: 3 };

let TOK = '';
try { TOK = localStorage.getItem('fk_panel') || ''; } catch (e) {}
let BILGI = { dal: '', github: false };
let CANLI = {};          // id → canlı durum (sunucu)
let S = { ekran: 'liste', id: '', sekme: 'canli' };
const Y = {              // maç başına cihazda tutulan taslak (ilk 11, 2. yarı başlangıcı, geri alma)
  al(id) { try { return JSON.parse(localStorage.getItem('fkp_' + id) || '{}'); } catch (e) { return {}; } },
  yaz(id, v) { try { localStorage.setItem('fkp_' + id, JSON.stringify(v)); } catch (e) {} },
};

function tost(t, ms = 2200) { const d = $('#tost'); d.textContent = t; d.classList.add('on'); clearTimeout(tost.t); tost.t = setTimeout(() => d.classList.remove('on'), ms); }

async function api(yol, govde, yontem) {
  const r = await fetch('/api/panel/' + yol, {
    method: yontem || (govde ? 'POST' : 'GET'),
    headers: { authorization: 'Bearer ' + TOK, 'content-type': 'application/json' },
    body: govde ? JSON.stringify(govde) : undefined,
  });
  const j = await r.json().catch(() => ({ ok: false, hata: 'baglanti' }));
  if (r.status === 401 && yol !== 'giris') { cikisYap(true); throw new Error('oturum'); }
  return j;
}

// ---------- giriş ----------
function girisEkrani(ek) {
  $('#cikis').hidden = true;
  $('#ana').innerHTML = `<div class="giris"><h1>FK Panel</h1><p>Canlı skor, ilk 11 ve maç bilgilerini buradan gir.</p><div id="gbtn"></div>${ek || ''}</div>`;
  const s = document.createElement('script');
  s.src = 'https://accounts.google.com/gsi/client'; s.async = true;
  s.onload = () => {
    google.accounts.id.initialize({ client_id: GCID, callback: googleGeldi, auto_select: false, itp_support: true, use_fedcm_for_button: true });
    google.accounts.id.renderButton($('#gbtn'), { theme: 'filled_black', size: 'large', shape: 'pill', text: 'signin_with', locale: 'tr' });
  };
  document.head.appendChild(s);
}
async function googleGeldi(r) {
  const j = await api('giris', { credential: r.credential }).catch(() => ({ ok: false }));
  if (j.ok) {
    TOK = j.token; try { localStorage.setItem('fk_panel', TOK); } catch (e) {}
    BILGI = { dal: j.dal, github: j.github }; basla(); return;
  }
  if (j.hata === 'yetki-yok') {
    girisEkrani(`<div class="kart" style="text-align:left"><b>Bu hesap panele yetkili değil.</b><p class="not">Bu sen isen aşağıdaki kimliği Cloudflare'de <b>PANEL_GID</b> ayarına yaz.</p><code class="gid">${esc(j.gid)}</code><button class="ikinci" id="kopya">Kimliği kopyala</button></div>`);
    $('#kopya').onclick = () => navigator.clipboard.writeText(j.gid).then(() => tost('Kopyalandı'));
    return;
  }
  tost('Giriş yapılamadı');
}
function cikisYap(sessiz) {
  if (!sessiz && TOK) api('cikis', {}).catch(() => {});
  TOK = ''; try { localStorage.removeItem('fk_panel'); } catch (e) {}
  girisEkrani(sessiz ? '<p class="not">Oturumun bitti, tekrar giriş yap.</p>' : '');
}

// ---------- veri ----------
const UPL = () => (typeof UP !== 'undefined' ? UP : []).filter((u) => u.id);
const macBul = (id) => UPL().find((u) => u.id === id);
function canliAl(id) {
  const v = CANLI[id] || (typeof CN !== 'undefined' && CN[id]) || null;
  return v ? JSON.parse(JSON.stringify(v)) : { s: [0, 0], g: [] };
}
async function canliYukle() {
  try { const r = await fetch('/api/canli', { cache: 'no-store' }); if (r.ok) CANLI = await r.json(); } catch (e) {}
}
function kadro(c) {
  const ms = new Set(DATA.M.filter((m) => m.c === c).map((m) => m.id));
  const say = {};
  for (const a of DATA.A) if (ms.has(a[0]) && (a[7] || a[3])) say[a[1]] = (say[a[1]] || 0) + 1;
  for (const m of DATA.M) if (m.c === c && m.dz) for (const n of m.dz.flat()) say[n] = say[n] || 1;
  return Object.keys(say).filter((n) => POS[n] !== 'AY')
    .sort((a, b) => (SIRA[POS[a]] ?? 4) - (SIRA[POS[b]] ?? 4) || say[b] - say[a] || a.localeCompare(b, 'tr'))
    .map((n) => ({ n, s: say[n] }));
}
let TUM = null;
function tumOyuncular() {
  if (!TUM) { const s = new Set(); for (const a of DATA.A) s.add(a[1]); for (const k in POS) s.add(k); TUM = [...s].filter((n) => POS[n] !== 'AY').sort((a, b) => a.localeCompare(b, 'tr')); }
  return TUM;
}
function ilk11Al(id) { const y = Y.al(id); if (y.ik) return y.ik; const k = typeof IK !== 'undefined' && IK[id]; return k ? { dz: k.dz, yd: k.yd ? k.yd.split(/\s*,\s*/).filter(Boolean) : [] } : null; }

// ---------- liste ----------
function liste() {
  const n = Date.now();
  const L = UPL().filter((u) => ist(u.d, u.t).getTime() > n - 8 * 3600e3).slice(0, 30);
  const satir = (u) => {
    const v = CANLI[u.id] || (typeof CN !== 'undefined' && CN[u.id]);
    const sk = v ? `<span class="sk lv">${v.s[0]}-${v.s[1]}</span>` : `<span class="sk" style="font-size:14px">${esc(u.t || '')}</span>`;
    return `<button class="mac" data-mac="${esc(u.id)}"><span class="kt">${esc(u.c)}</span><span class="bi"><b>${u.h ? '' : '@ '}${esc(u.o)}</b><small>${gunAd(u.d)} ${esc(u.d.slice(0, 5))}${typeof IK !== 'undefined' && IK[u.id] ? ' · ilk 11 var' : ''}</small></span>${sk}</button>`;
  };
  const geriL = (typeof DATA !== 'undefined' ? DATA.M : []).filter((m) => /oyuncumuzdan/.test(m.st || '') && ist(m.d, m.t).getTime() > n - 14 * 86400e3).slice(-8).reverse();
  const geriH = geriL.length ? `<h2>Kaydedilen sonuçlar</h2>${geriL.map((m) => `<button class="mac" data-gerial="${esc(m.id)}"><span class="kt">${esc(m.c)}</span><span class="bi"><b>${m.h ? '' : '@ '}${esc(m.o)}</b><small>${gunAd(m.d)} ${esc(m.d.slice(0, 5))} · geri almak için dokun</small></span><span class="sk">${m.h ? m.fb + '-' + m.op : m.op + '-' + m.fb}</span></button>`).join('')}` : '';
  $('#ana').innerHTML = `${ustMenu('liste')}${L.length ? L.map(satir).join('') : '<p class="not">Yakında maç yok.</p>'}${geriH}<div id="bek"></div>`;
  durumGoster();
}

// ---------- maç ----------
function macEkrani() {
  const u = macBul(S.id);
  if (!u) { $('#ana').innerHTML = '<button class="geri" data-git="liste">← Maçlar</button><p class="not">Bu maç artık fikstürde değil (sonucu girilmiş olabilir).</p>'; return; }
  const sek = [['canli', 'Canlı'], ['ilk11', 'İlk 11'], ['detay', 'Detay']];
  $('#ana').innerHTML = `<button class="geri" data-git="liste">← Maçlar</button><div class="bas"><span class="mac" style="all:unset"><span class="kt" style="font:800 12px Inter;background:var(--yel);color:#0b0a19;border-radius:7px;padding:3px 7px">${esc(u.c)}</span></span><h1>${u.h ? 'Fenerbahçe – ' + esc(u.o) : esc(u.o) + ' – Fenerbahçe'}</h1></div><p class="not" style="margin-top:-6px">${gunAd(u.d)} ${esc(u.d)} · ${esc(u.t || 'saat yok')}</p>
  <nav class="sekme">${sek.map(([k, l]) => `<button data-sekme="${k}"${S.sekme === k ? ' class="on"' : ''}>${l}</button>`).join('')}</nav><div id="ic"></div>`;
  ({ canli: canliSekme, ilk11: ilk11Sekme, detay: detaySekme })[S.sekme](u);
}

const ustMenu = (k) => `<nav class="sekme ust2"><button data-git="liste"${k === 'liste' ? ' class="on"' : ''}>Maçlar</button><button data-git="oyuncular"${k === 'oyuncular' ? ' class="on"' : ''}>Oyuncular</button><button data-git="oylar"${k === 'oylar' ? ' class="on"' : ''}>Oylar</button></nav>`;

// ---------- oyuncular ----------
const KATS = ['U19', 'U17', 'U16', 'U15', 'U14'];
let OK = '', OARA = '';
function oyuncuKat(n) { const ms = new Set(); for (const a of DATA.A) if (a[1] === n) { const m = DATA.M.find((x) => x.id === a[0]); if (m) ms.add(m.c); } return KATS.filter((c) => ms.has(c)); }
function oyuncular() {
  $('#ana').innerHTML = `${ustMenu('oyuncular')}<input class="gr" id="oara" placeholder="Oyuncu ara" value="${esc(OARA)}" autocomplete="off"><div class="diz" style="margin-top:10px">${['', ...KATS].map((c) => `<button data-okat="${c}"${OK === c ? ' class="on"' : ''}>${c || 'Tümü'}</button>`).join('')}</div><div id="olist"></div>`;
  oListe();
  $('#oara').oninput = (e) => { OARA = e.target.value; oListe(); };
}
function oListe() {
  const q = OARA.trim().toLocaleLowerCase('tr');
  let L = OK ? kadro(OK).map((x) => x.n) : (() => { const s = new Set(); for (const a of DATA.A) s.add(a[1]); for (const k in POS) s.add(k); return [...s].sort((a, b) => a.localeCompare(b, 'tr')); })();
  if (q) L = L.filter((n) => n.toLocaleLowerCase('tr').includes(q));
  $('#olist').innerHTML = L.slice(0, 150).map((n) => `<button class="oy" data-oyuncu="${esc(n)}">${av(n)}<span>${esc(n)}<small>${POS[n] === 'AY' ? 'Takımdan ayrıldı' : (POSN[POS[n]] || 'Mevki yok') + (POS2[n] ? ' / ' + (POSN[POS2[n]] || '') : '')}${FOTO(n) ? '' : ' · <b style="color:var(--yel)">foto yok</b>'}</small></span></button>`).join('') || '<p class="not">Oyuncu bulunamadı.</p>';
}
const MEV = [['KL', 'Kaleci'], ['DF', 'Defans'], ['OS', 'Orta saha'], ['FV', 'Forvet']];
let OSEC = null;
function oyuncuEkrani(n) {
  if (!OSEC || OSEC.n !== n) OSEC = { n, pos: POS[n] || '', pos2: POS2[n] || '' };
  const k = oyuncuKat(n);
  $('#ana').innerHTML = `<button class="geri" data-git="oyuncular">← Oyuncular</button>
  <div class="kart" style="text-align:center"><div class="obuyuk">${av(n)}</div><h1 style="font-size:20px;margin:10px 0 2px">${esc(n)}</h1><p class="not" style="margin:0">${k.join(' · ') || 'Maça çıkmadı'}</p>
  <label class="ikinci dosya">Fotoğraf yükle<input type="file" accept="image/*" id="fdosya" hidden></label>${FOTO(n) ? '<button class="ikinci sil" data-fsil>Fotoğrafı kaldır</button>' : ''}</div>
  <div class="kart"><label class="al" style="margin-top:0">Ana mevki</label><div class="diz kn">${MEV.map(([c, t]) => `<button data-pos="${c}"${OSEC.pos === c ? ' class="on"' : ''}>${t}</button>`).join('')}</div>
  <label class="al">İkinci mevki</label><div class="diz kn">${[['', 'Yok'], ...MEV].map(([c, t]) => `<button data-pos2="${c}"${OSEC.pos2 === c ? ' class="on"' : ''}>${t}</button>`).join('')}</div>
  <label class="al">Durum</label><div class="diz kn"><button data-pos="AY"${OSEC.pos === 'AY' ? ' class="on"' : ''}>Takımdan ayrıldı</button></div>
  <button class="ana-btn" data-mkay${OSEC.pos === (POS[n] || '') && OSEC.pos2 === (POS2[n] || '') ? ' disabled' : ''}>Mevkiyi kaydet</button></div><div id="bek"></div>`;
  $('#fdosya').onchange = (e) => { const f = e.target.files[0]; if (f) kirp(n, f); e.target.value = ''; };
  durumGoster();
}
function kirp(n, dosya) {
  const img = new Image(), fr = new FileReader();
  img.onload = () => {
    const B = 300, C = 360;
    let z = 1, x = 0, y = 0;
    const tem = Math.max(B / img.width, B / img.height);
    alt(`<div class="ab"><h3>Fotoğrafı ayarla</h3><button data-kapat>✕</button></div><p class="not">Sürükleyerek yüzü ortala, büyütmek için kaydır.</p><canvas id="kc" width="${C}" height="${C}" class="kc"></canvas><input type="range" id="kz" min="1" max="4" step="0.01" value="1" class="kz"><button class="ana-btn" id="kkay">Kaydet</button>`);
    const cv = $('#kc'), cx = cv.getContext('2d');
    const sinir = () => { const w = img.width * tem * z, h = img.height * tem * z; x = Math.min(0, Math.max(B - w, x)); y = Math.min(0, Math.max(B - h, y)); };
    const ciz2 = () => { sinir(); const k = C / B; cx.fillStyle = '#000'; cx.fillRect(0, 0, C, C); cx.drawImage(img, x * k, y * k, img.width * tem * z * k, img.height * tem * z * k); };
    x = (B - img.width * tem) / 2; y = Math.min(0, (B - img.height * tem) / 2 + (img.height > img.width ? (img.height * tem - B) * 0.25 : 0)); ciz2();
    let sur = null;
    cv.onpointerdown = (e) => { sur = [e.clientX, e.clientY, x, y]; cv.setPointerCapture(e.pointerId); };
    cv.onpointermove = (e) => { if (!sur) return; const k = B / cv.getBoundingClientRect().width; x = sur[2] + (e.clientX - sur[0]) * k; y = sur[3] + (e.clientY - sur[1]) * k; ciz2(); };
    cv.onpointerup = cv.onpointercancel = () => { sur = null; };
    $('#kz').oninput = (e) => { const yz = +e.target.value, o = B / 2; x = o - (o - x) * (yz / z); y = o - (o - y) * (yz / z); z = yz; ciz2(); };
    $('#kkay').onclick = async () => {
      const veri = cv.toDataURL('image/jpeg', 0.9);
      const b = $('#kkay'); b.disabled = true; b.textContent = 'Gönderiliyor…';
      const j = await api('istek', { tur: 'oyuncu', ad: n, foto: veri.split(',')[1] }).catch(() => ({ ok: false }));
      if (j.ok) { FYER[n] = veri; altKapat(); tost('Fotoğraf kaydedildi · 2-3 dakikada sitede', 3500); bekleyenIzle(); oyuncuEkrani(n); }
      else { b.disabled = false; b.textContent = 'Kaydet'; tost('Gönderilemedi: ' + (j.hata || 'bağlantı')); }
    };
  };
  img.onerror = () => tost('Bu dosya açılamadı');
  if (dosya.size > 25e6) return tost('Dosya çok büyük');
  fr.onload = () => { img.src = fr.result; };
  fr.onerror = () => tost('Bu dosya açılamadı');
  fr.readAsDataURL(dosya);
}
async function oyuncuGonder(n, q, mesaj) {
  const j = await api('istek', { tur: 'oyuncu', ad: n, ...q }).catch(() => ({ ok: false }));
  if (j.ok) { tost(mesaj + ' · 2-3 dakikada sitede', 3500); bekleyenIzle(); return true; }
  tost('Gönderilemedi: ' + (j.hata || 'bağlantı')); return false;
}

// ---------- maçın oyuncusu oyları (yalnızca yönetici görür) ----------
let OYV = null, OYAC = new Set();
async function oylar() {
  if (!OYV) $('#ana').innerHTML = `${ustMenu('oylar')}<p class="not">Yükleniyor…</p>`; else oylarCiz();
  const j = await api('oylar').catch(() => null);
  if (S.ekran !== 'oylar') return;
  if (!j || !j.ok) { $('#ana').innerHTML = `${ustMenu('oylar')}<p class="durum hata">Oylar alınamadı</p><button class="ikinci" data-oyyenile>Tekrar dene</button>`; return; }
  OYV = j; oylarCiz();
}
function oylarCiz() {
  const j = OYV, G = {}, t = Date.now() / 1000;
  for (const o of j.oylar) (G[o.mid] = G[o.mid] || []).push(o);
  const O = [...j.oylama.map((o) => ({ ...o, L: G[o.mid] || [] })), ...Object.keys(G).filter((id) => !j.oylama.some((o) => o.mid === id)).map((id) => ({ mid: id, kapanis: 0, L: G[id] }))];
  const sa = (z) => new Date(z * 1000).toLocaleString('tr-TR', { timeZone: 'Europe/Istanbul', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
  const kal = (z) => { const s = z - t; return s < 3600 ? Math.max(1, Math.round(s / 60)) + ' dk' : Math.round(s / 3600) + ' saat'; };
  $('#ana').innerHTML = `${ustMenu('oylar')}<p class="not">Kimin kime oy verdiğini yalnızca sen görürsün. Ziyaretçiler oylama kapanınca yalnızca sonucu görür.</p>${O.map((o) => {
    const m = DATA.M.find((x) => x.id === o.mid), acik = o.kapanis > t, say = {};
    const gc = o.L.filter((x) => x.gec).length;
    o.L.forEach((x) => { if (!x.gec) say[x.o] = (say[x.o] || 0) + 1; });
    const K = Object.entries(say).sort((a, b) => b[1] - a[1]), en = K.length ? K[0][1] : 1, kz = o.sonuc ? JSON.parse(o.sonuc) : [];
    return `<div class="kart oyk"><div class="oybas"><span class="kt">${esc(m ? m.c : '')}</span><b>${m ? (m.h ? `Fenerbahçe ${m.fb}-${m.op} ${esc(m.o)}` : `${esc(m.o)} ${m.op}-${m.fb} Fenerbahçe`) : esc(o.mid)}</b></div>
      <p class="not" style="margin:2px 0 8px">${m ? esc(m.d.slice(0, 5)) + ' · ' : ''}${acik ? `<b class="acik">Açık</b> · ${kal(o.kapanis)} kaldı` : 'Kapandı'} · ${o.L.length - gc} oy${gc ? ` · <b class="gecs">${gc} geçersiz</b>` : ''}${!acik && kz.length ? ` · Kazanan: <b>${kz.map(esc).join(', ')}</b>` : !acik && o.L.length && o.kapanis && o.sonuc != null ? ' · yeterli oy çıkmadı' : ''}</p>
      ${K.map(([n, c]) => `<div class="oysat">${av(n)}<span><b>${esc(n)}</b><i style="width:${Math.round(c / en * 100)}%"></i></span><em>${c}</em></div>`).join('')}
      ${o.L.length ? `<button class="ikinci" data-oykim="${esc(o.mid)}">${OYAC.has(o.mid) ? 'Gizle' : 'Kim kime oy verdi?'}</button>${OYAC.has(o.mid) ? `<div class="oykim">${o.L.map((x) => oySatir('m', o.mid, x, `<span>${esc(x.o)}</span>`)).join('')}</div>` : ''}` : ''}</div>`;
  }).join('') || '<div class="kart"><p class="not">Henüz oylama yok. Maçın sonucu ve kadrosu siteye gelince kendiliğinden açılır.</p></div>'}${onbirler(j.h11 || [], sa)}`;
}
// bir oy: kim, kime, ne zaman, hesabı ne zaman açılmış + geçersiz say düğmesi
const ztam = (z) => new Date(z * 1000).toLocaleString('tr-TR', { timeZone: 'Europe/Istanbul', day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
function oySatir(tur, k, x, sag, alt) {
  const f = x.olus ? x.z - x.olus : -1, yeni = f >= 0 && f < 86400;
  const once = f < 3600 ? Math.max(1, Math.round(f / 60)) + ' dk' : Math.round(f / 3600) + ' saat';
  return `<div class="oy1${x.gec ? ' gec' : ''}"><div class="oy1b"><b>${x.ad ? esc(x.ad) : 'Silinmiş hesap'}</b>${x.gec ? '<em>Geçersiz</em>' : ''}${sag || ''}</div>${alt || ''}
    <div class="oy1a"><small>Oy: ${ztam(x.z)}${x.olus ? `<br><i${yeni ? ' class="yeni"' : ''}>Hesap açılışı: ${ztam(x.olus)}${yeni ? `<br>Oydan ${once} önce açılmış` : ''}</i>` : ''}</small><button data-oygec="${tur}|${esc(k)}|${x.uid}">${x.gec ? 'Oyu geçerli say' : 'Oyu geçersiz say'}</button></div></div>`;
}
async function oyGecersiz(tur, k, uid) {
  const x = (tur === 'm' ? OYV.oylar : OYV.h11).find((y) => (tur === 'm' ? y.mid : y.h) === k && y.uid === uid); if (!x) return;
  const yeni = x.gec ? 0 : 1, t = Date.now() / 1000, bit = tur === 'm' ? (OYV.oylama.find((o) => o.mid === k) || {}).kapanis : h11Bitis(k);
  if (bit && bit <= t && !confirm(`Oylama kapandı. Bu oyu ${yeni ? 'geçersiz' : 'geçerli'} sayınca sitedeki sonuç değişebilir. Devam edilsin mi?`)) return;
  x.gec = yeni; oylarCiz();
  const j = await api('oy-gecersiz', { tur, k, uid, gec: !!yeni }).catch(() => null);
  if (j && j.ok) tost(yeni ? 'Oy geçersiz sayıldı' : 'Oy yeniden geçerli'); else { x.gec = yeni ? 0 : 1; tost('Kaydedilemedi, tekrar dene'); }
  oylar();
}
// haftanın 11'i: hafta hafta en çok seçilenler ve kimin kimi seçtiği
const h11Yari = 'ilkyari-2026', h11Bitis = (h) => h === h11Yari ? Date.UTC(2027, 0, 17, 17) / 1000 : Date.parse(h + 'T00:00:00Z') / 1000 + 9 * 86400 + 18 * 3600;
const H11AD = { KL: 'Kaleci', DF: 'Defans', OS: 'Orta saha', FV: 'Forvet' };
function onbirler(L, sa) {
  const G = {}; for (const x of L) (G[x.h] = G[x.h] || []).push(x);
  const hf = (h) => { const [y, a, g] = h.split('-').map(Number), f = (n) => new Date(Date.UTC(y, a - 1, g + n)).toLocaleDateString('tr-TR', { timeZone: 'UTC', day: 'numeric', month: 'long' }); return f(0) + ' – ' + f(6); };
  return Object.keys(G).sort().reverse().map((h) => {
    const X = G[h], gc = X.filter((x) => x.gec).length, b = h11Bitis(h), acik = Date.now() / 1000 < b, k = 'h' + h;
    return `<div class="kart oyk"><div class="oybas"><span class="kt">11</span><b>${h === h11Yari ? "İlk yarının en iyi 11'i · 2026-27" : "Haftanın 11'i · " + hf(h)}</b></div><p class="not" style="margin:2px 0 8px">${acik ? '<b class="acik">Açık</b> · ' + sa(b) + "'e kadar" : 'Kapandı'} · ${X.length - gc} üye seçti${gc ? ` · <b class="gecs">${gc} geçersiz</b>` : ''}</p>
      ${Object.keys(H11AD).map((z) => { const say = {}; X.filter((x) => !x.gec).forEach((x) => (x.v[z] || []).forEach((n) => { say[n] = (say[n] || 0) + 1; })); const S = Object.entries(say).sort((p, q) => q[1] - p[1] || p[0].localeCompare(q[0], 'tr')); return `<p class="h11z"><b>${H11AD[z]}</b> ${S.slice(0, 8).map(([n, c]) => `${esc(n)} <em>${c}</em>`).join(', ')}${S.length > 8 ? ` <span>+${S.length - 8} oyuncu</span>` : ''}</p>`; }).join('')}
      <button class="ikinci" data-oykim="${k}">${OYAC.has(k) ? 'Gizle' : 'Kim kimi seçti?'}</button>${OYAC.has(k) ? `<div class="oykim">${X.map((x) => oySatir('h', h, x, '', `<p class="oy11">${Object.keys(H11AD).map((z) => `<span>${(x.v[z] || []).map(esc).join(', ')}</span>`).join('')}</p>`)).join('')}</div>` : ''}</div>`;
  }).join('');
}

// --- canlı ---
const devreUz = (c) => (c === 'U14' || c === 'U15' ? 40 : 45);
function saat(u, v) {
  // maç saati: başlangıç (bas) ve 2. yarı başlangıcı (b2) zamanlarından
  const hl = devreUz(u.c), n = Date.now();
  if (v.ms) return { yazi: 'Maç bitti', dk: '' };
  if (v.b2) { const m = hl + Math.floor((n - v.b2) / 60000) + 1; const dk = m > hl * 2 ? `${hl * 2}+${Math.min(m - hl * 2, 15)}` : String(m); return { yazi: dk + "'", dk, alt: '2. yarı' }; }
  if (v.iy) return { yazi: 'Devre arası', dk: String(hl) };
  if (v.bas) { const m = Math.floor((n - v.bas) / 60000) + 1; const dk = m > hl ? `${hl}+${Math.min(m - hl, 15)}` : String(m); return { yazi: dk + "'", dk, alt: '1. yarı' }; }
  return null;
}
function dakikaTahmin(u, v) {
  const sa = saat(u, v); if (sa && sa.dk) return sa.dk;
  const y = Y.al(u.id), hl = devreUz(u.c), n = Date.now(), t0 = ist(u.d, u.t).getTime();
  if (v.y2) {
    const dk = hl + Math.max(1, Math.ceil((n - (y.y2t || t0 + (hl + 15) * 60000)) / 60000));
    return dk > hl * 2 ? `${hl * 2}+${Math.min(dk - hl * 2, 15)}` : String(dk);
  }
  if (v.iy) return String(hl);
  const dk = Math.max(1, Math.ceil((n - t0) / 60000));
  return dk > hl ? `${hl}+${Math.min(dk - hl, 15)}` : String(dk);
}
function canliSekme(u) {
  const v = canliAl(u.id);
  const H = u.h, sol = H ? 0 : 1, sag = H ? 1 : 0;
  const ad = (i) => (i === 0 ? 'Fenerbahçe' : u.o);
  const sira = (x) => parseInt(x) || 999;
  const ol = [...(v.g || []).map((g, i) => {
    const kim = g[1] === 'rakip' ? esc(u.o) + ' golü' : g[1] === 'kk' ? esc(u.o) + ' (kendi kalesine)' : esc(g[1]);
    return [sira(g[0]), `<div class="olay"><span class="dk">${g[0] ? esc(g[0]) + "'" : '—'}</span><span class="ad"><i class="pt-top">⚽</i> ${kim}${g[2] ? `<small>Asist: ${esc(g[2])}</small>` : ''}</span><button data-gduz="${i}">Düzenle</button></div>`];
  }), ...(v.k || []).map((k, i) => {
    const kim = k[1] === 'rakip' ? esc(u.o) + ' oyuncusu' : esc(k[1]);
    return [sira(k[0]), `<div class="olay"><span class="dk">${k[0] ? esc(k[0]) + "'" : '—'}</span><span class="ad"><i class="kt-${k[2] === 'sarı' ? 's' : 'k'}"></i> ${kim}<small>${k[2] === 'çift sarı' ? 'İkinci sarıdan kırmızı' : k[2] === 'kırmızı' ? 'Kırmızı kart' : 'Sarı kart'}</small></span><button data-kduz="${i}">Düzenle</button></div>`];
  }), ...(v.d || []).map((d, i) => [sira(d[0]), `<div class="olay"><span class="dk">${d[0] ? esc(d[0]) + "'" : '—'}</span><span class="ad"><i class="pt-top">⇄</i> ${esc(d[2])}<small>Çıkan: ${esc(d[1])}</small></span><button data-dduz="${i}">Düzenle</button></div>`])].sort((a, b) => a[0] - b[0]).map((x) => x[1]).join('');
  const blok = (i) => `<div class="tk"><b>${esc(ad(i))}</b><div class="no">${v.s[i]}</div><button class="gol${i ? ' rk' : ''}" data-golekle="${i}">+ Gol</button></div>`;
  const y = Y.al(u.id);
  const sa = saat(u, v);
  const saatHtml = sa ? `<div class="saat"><b id="saatyz">${esc(sa.yazi)}</b>${sa.alt ? `<small>${sa.alt} · ${devreUz(u.c) * 2} dk maç</small>` : ''}${!v.ms && !(v.iy && !v.y2) ? '<button data-saatduz>Dakikayı düzelt</button>' : ''}</div>` : `<button class="ana-btn bas" data-dur="bas">▶ Maç başladı</button>`;
  $('#ic').innerHTML = `<div class="kart">${saatHtml}<div class="skor">${blok(sol)}<span class="ay">–</span>${blok(sag)}</div>
    <div class="dur"><button data-dur="iy"${v.iy ? ' class="on"' : ''}>${v.iy ? 'Devre ✓ ' + v.iy[0] + '-' + v.iy[1] : 'Devre arası'}</button><button data-dur="y2"${v.y2 ? ' class="on"' : ''}>${v.y2 ? '2. yarı ✓' : '2. yarı başladı'}</button><button data-dur="ms"${v.ms ? ' class="on"' : ''}>${v.ms ? 'Bitti ✓' : 'Maç bitti'}</button></div>
    <div class="dur kartlar"><button data-kart="sarı"><i class="kt-s"></i>Sarı kart</button><button data-kart="kırmızı"><i class="kt-k"></i>Kırmızı kart</button><button data-degis style="flex-basis:100%">⇄ Oyuncu değişikliği</button></div>
    <p class="durum" id="cdurum">${CANLI[u.id] ? 'Sitede canlı görünüyor' : 'Henüz canlı skor yok · ilk golde ya da devrede açılır'}</p></div>
    ${ol ? `<div class="kart">${ol}</div>` : ''}
    ${(y.gecmis || []).length ? '<button class="ikinci" data-geri>↶ Son işlemi geri al</button>' : ''}
    ${v.ms ? `<button class="ana-btn" data-bitir>Siteye kaydet (maç sonucu)</button><p class="not" style="text-align:center">Sonuç, golcüler, kartlar${ilk11Al(u.id) ? ' ve ilk 11' : ''} kalıcı olarak işlenir.</p>` : ''}
    <button class="ikinci" data-sifirla style="margin-top:22px;opacity:.7">Canlı skoru kaldır</button><div id="bek"></div>`;
  durumGoster();
}
async function canliGonder(u, v, not) {
  const y = Y.al(u.id); y.gecmis = [...(y.gecmis || []), canliAl(u.id)].slice(-30); Y.yaz(u.id, y);
  CANLI[u.id] = v; canliSekme(u);
  const el = $('#cdurum'); if (el) { el.className = 'durum'; el.textContent = 'Gönderiliyor…'; }
  try {
    const j = await api('canli', { id: u.id, veri: v });
    const e = $('#cdurum');
    if (j.ok) { if (e) { e.className = 'durum ok'; e.textContent = 'Sitede ✓ ' + (not || ''); } }
    else if (e) { e.className = 'durum hata'; e.textContent = 'Gönderilemedi: ' + (j.hata || ''); }
  } catch (err) { const e = $('#cdurum'); if (e) { e.className = 'durum hata'; e.textContent = 'Bağlantı yok, tekrar dene'; } }
}
function oyuncuListesi(u, opt) {
  // opt: {baslik, ilk:[adlar önce], secili:Set, coklu, bitti(ad|null)}
  const ik = ilk11Al(u.id);
  const sahada = ik ? [...ik.dz.flat(), ...(ik.yd || [])] : [];
  const kd = kadro(u.c).map((x) => x.n);
  let L = [...new Set([...(opt.ilk || sahada), ...kd])];
  const ciz = (q) => {
    const qq = q.trim().toLocaleLowerCase('tr');
    let liste = qq ? [...new Set([...L, ...tumOyuncular()])].filter((n) => n.toLocaleLowerCase('tr').includes(qq)).slice(0, 40) : L;
    const ust = (opt.ozel || []).map(([k, t]) => `<button class="oy" data-oy="${esc(k)}"><span class="av">★</span><span class="ozel">${esc(t)}</span></button>`).join('');
    const yeni = qq && !liste.some((n) => n.toLocaleLowerCase('tr') === qq) && q.trim().split(/\s+/).length >= 2
      ? `<button class="oy" data-oy="${esc(q.trim())}"><span class="av">+</span><span>“${esc(q.trim())}” olarak ekle<small>Listede olmayan oyuncu</small></span></button>` : '';
    $('#oyl').innerHTML = ust + liste.map((n) => `<button class="oy${opt.secili && opt.secili.has(n) ? ' sec' : ''}${opt.pas && opt.pas.has(n) ? ' pas' : ''}" data-oy="${esc(n)}">${av(n)}<span>${esc(n)}<small>${POSN[POS[n]] || ''}${sahada.includes(n) ? ' · kadroda' : ''}</small></span></button>`).join('') + yeni;
  };
  alt(`<div class="ab"><h3>${esc(opt.baslik)}</h3><button data-kapat aria-label="Kapat">✕</button></div>${opt.ust || ''}<div class="ara"><input class="gr" id="ara" placeholder="Oyuncu ara" autocomplete="off"></div><div id="oyl"></div>${opt.alt || ''}`);
  ciz('');
  $('#ara').oninput = (e) => ciz(e.target.value);
  $('#oyl').onclick = (e) => { const b = e.target.closest('[data-oy]'); if (b) opt.bitti(b.dataset.oy, b); };
}
function golAkisi(u, taraf, duz) {
  const v = canliAl(u.id);
  const eski = duz != null ? v.g[duz] : null;
  const fb = taraf === 0;
  const dkVar = eski ? eski[0] : dakikaTahmin(u, v);
  const dkAlan = `<label class="al">Dakika (boş bırakabilirsin)</label><input class="gr" id="dk" inputmode="text" value="${esc(dkVar)}" placeholder="örn. 23 ya da 45+2">`;
  const kaydet = (golcu, asist) => {
    const dk = ($('#dk') ? $('#dk').value : dkVar).trim().replace(/[^\d+]/g, '');
    const g = [dk, golcu, asist || ''];
    const n = canliAl(u.id);
    n.g = n.g || [];
    if (eski) n.g[duz] = g; else { n.g.push(g); n.s[golcu === 'rakip' ? 1 : 0]++; }
    n.g.sort((a, b) => (parseInt(a[0]) || 999) - (parseInt(b[0]) || 999));
    altKapat(); canliGonder(u, n, golcu === 'rakip' ? u.o + ' golü' : 'Gol: ' + (golcu === 'kk' ? 'kendi kalesine' : golcu));
  };
  if (!fb) {
    alt(`<div class="ab"><h3>${esc(u.o)} golü</h3><button data-kapat>✕</button></div>${dkAlan}<button class="ana-btn" id="tm">Kaydet</button>${eski ? '<button class="ikinci" id="sil">Golü sil</button>' : ''}`);
    $('#tm').onclick = () => kaydet('rakip', '');
    if (eski) $('#sil').onclick = () => golSil(u, duz);
    return;
  }
  const ik = ilk11Al(u.id), ters = (a) => [...a].reverse();
  const hucum = ik ? [...ters(ik.dz.slice(1)).flatMap((r) => r), ...(ik.yd || []), ...ik.dz[0]]
    : kadro(u.c).map((x) => x.n).sort((a, b) => (SIRA[POS[b]] ?? -1) - (SIRA[POS[a]] ?? -1));
  oyuncuListesi(u, {
    ilk: hucum,
    baslik: eski ? 'Golü düzenle' : 'Golü kim attı?',
    ust: dkAlan,
    ozel: [['kk', u.o + ' kendi kalesine']],
    secili: eski ? new Set([eski[1]]) : null,
    alt: eski ? '<button class="ikinci" id="sil">Golü sil</button>' : '',
    bitti: (golcu) => {
      const dk = $('#dk').value;
      if (golcu === 'kk') { $('#dk').value = dk; kaydet('kk', ''); return; }
      oyuncuListesi(u, {
        baslik: 'Asist (varsa)',
        ozel: [['', 'Asist yok / bilmiyorum']], ilk: hucum,
        secili: eski && eski[2] ? new Set([eski[2]]) : null, pas: new Set([golcu]),
        ust: `<input type="hidden" id="dk" value="${esc(dk)}">`,
        bitti: (asist) => { if (asist === golcu) return; kaydet(golcu, asist); },
      });
    },
  });
  if (eski) setTimeout(() => { const s = $('#sil'); if (s) s.onclick = () => golSil(u, duz); }, 0);
}
function kartAkisi(u, tur, duz) {
  const v = canliAl(u.id), eski = duz != null ? (v.k || [])[duz] : null;
  if (eski) tur = eski[2] === 'sarı' ? 'sarı' : 'kırmızı';
  const dkVar = eski ? eski[0] : dakikaTahmin(u, v);
  const ik = ilk11Al(u.id);
  const ilk = ik ? [...ik.dz.flatMap((r) => r), ...(ik.yd || [])] : null;
  oyuncuListesi(u, {
    baslik: eski ? 'Kartı düzenle' : (tur === 'sarı' ? 'Sarı kart kime?' : 'Kırmızı kart kime?'),
    ust: `<label class="al">Dakika (boş bırakabilirsin)</label><input class="gr" id="dk" value="${esc(dkVar)}" placeholder="örn. 23 ya da 45+2">`,
    ozel: [['rakip', u.o + ' oyuncusu']],
    ilk: ilk || undefined,
    secili: eski ? new Set([eski[1]]) : null,
    alt: eski ? '<button class="ikinci sil" id="ksil">Kartı sil</button>' : '',
    bitti: (p) => {
      const dk = $('#dk').value.trim().replace(/[^\d+]/g, '');
      const n = canliAl(u.id); n.k = n.k || [];
      let cesit = tur;
      if (tur === 'sarı' && p !== 'rakip' && n.k.some((x, j) => j !== duz && x[1] === p && x[2] === 'sarı')) cesit = 'çift sarı';
      const kart = [dk, p, cesit];
      if (eski) n.k[duz] = kart; else n.k.push(kart);
      n.k.sort((a, b) => (parseInt(a[0]) || 999) - (parseInt(b[0]) || 999));
      altKapat(); canliGonder(u, n, (cesit === 'sarı' ? 'Sarı kart: ' : 'Kırmızı kart: ') + (p === 'rakip' ? u.o : p));
    },
  });
  if (eski) $('#ksil').onclick = () => { const n = canliAl(u.id); n.k.splice(duz, 1); altKapat(); canliGonder(u, n, 'Kart silindi'); };
}
function saatDuzelt(u) {
  const v = canliAl(u.id), sa = saat(u, v), hl = devreUz(u.c);
  alt(`<div class="ab"><h3>Dakikayı düzelt</h3><button data-kapat>✕</button></div><p class="not">Yayında şu an kaçıncı dakika? ${v.b2 ? `(2. yarı: ${hl + 1}–${hl * 2})` : `(1. yarı: 1–${hl})`}</p><input class="gr" id="sdk" type="number" inputmode="numeric" min="1" max="130" value="${parseInt(sa && sa.dk) || ''}"><button class="ana-btn" id="skay">Kaydet</button>`);
  setTimeout(() => $('#sdk').select(), 50);
  $('#skay').onclick = () => {
    const x = parseInt($('#sdk').value); if (!x || x < 1 || x > 130) return tost('Geçerli bir dakika yaz');
    const n = canliAl(u.id), simdi = Date.now() - 20000;
    if (n.b2) n.b2 = simdi - Math.max(0, x - hl - 1) * 60000; else n.bas = simdi - (x - 1) * 60000;
    altKapat(); canliGonder(u, n, 'Dakika ' + x + "'");
  };
}
function degisAkisi(u, duz) {
  const v = canliAl(u.id), eski = duz != null ? (v.d || [])[duz] : null;
  const ik = ilk11Al(u.id), dkVar = eski ? eski[0] : dakikaTahmin(u, v);
  const d = (v.d || []).filter((x, j) => j !== duz);
  const sahada = ik ? [...ik.dz.flat().filter((n) => !d.some((x) => x[1] === n)), ...d.map((x) => x[2])].filter((n) => !d.some((x) => x[1] === n)) : [];
  const kullanildi = new Set([...d.map((x) => x[2]), ...d.map((x) => x[1])]);
  const yedek = ik ? (ik.yd || []).filter((n) => !kullanildi.has(n)) : [];
  const dkAlan = (val) => `<label class="al">Dakika (boş bırakabilirsin)</label><input class="gr" id="dk" value="${esc(val)}" placeholder="örn. 60">`;
  oyuncuListesi(u, {
    baslik: 'Kim çıktı?', ust: dkAlan(dkVar), ilk: sahada.length ? sahada : undefined,
    secili: eski ? new Set([eski[1]]) : null,
    alt: eski ? '<button class="ikinci sil" id="dsil">Değişikliği sil</button>' : '',
    bitti: (cikan) => {
      if (!cikan) return;
      const dk = $('#dk').value;
      oyuncuListesi(u, {
        baslik: 'Kim girdi?', ust: `<p class="not" style="margin-top:0">Çıkan: <b>${esc(cikan)}</b></p><input type="hidden" id="dk" value="${esc(dk)}">`,
        ilk: yedek.length ? yedek : undefined, pas: new Set([cikan, ...sahada]),
        secili: eski ? new Set([eski[2]]) : null,
        bitti: (giren) => {
          if (!giren || giren === cikan || sahada.includes(giren)) return;
          const n = canliAl(u.id); n.d = n.d || [];
          const x = [$('#dk').value.trim().replace(/[^\d+]/g, ''), cikan, giren];
          if (eski) n.d[duz] = x; else n.d.push(x);
          n.d.sort((a, b) => (parseInt(a[0]) || 999) - (parseInt(b[0]) || 999));
          altKapat(); canliGonder(u, n, 'Değişiklik: ' + giren);
        },
      });
    },
  });
  if (eski) $('#dsil').onclick = () => { const n = canliAl(u.id); n.d.splice(duz, 1); altKapat(); canliGonder(u, n, 'Değişiklik silindi'); };
}
function golSil(u, i) {
  const n = canliAl(u.id), g = n.g[i];
  if (!g) return;
  n.g.splice(i, 1); n.s[g[1] === 'rakip' ? 1 : 0] = Math.max(0, n.s[g[1] === 'rakip' ? 1 : 0] - 1);
  altKapat(); canliGonder(u, n, 'Gol silindi');
}
function durDegis(u, k) {
  const n = canliAl(u.id);
  if (k === 'bas') { n.bas = Date.now(); delete n.iy; delete n.y2; delete n.b2; delete n.ms; return canliGonder(u, n, 'Maç başladı'); }
  if (k === 'iy') { if (n.iy) delete n.iy; else n.iy = [n.s[0], n.s[1]]; }
  if (k === 'y2') { if (n.y2) { delete n.y2; delete n.b2; } else { n.y2 = 1; n.b2 = Date.now(); if (!n.iy) n.iy = [n.s[0], n.s[1]]; } }
  if (k === 'ms') { if (n.ms) delete n.ms; else n.ms = 1; }
  canliGonder(u, n, k === 'ms' ? (n.ms ? 'Maç bitti' : '') : '');
}
function bitirAkisi(u) {
  const v = canliAl(u.id), ik = ilk11Al(u.id);
  const fbg = (v.g || []).filter((g) => g[1] !== 'rakip').length;
  const uyari = fbg && fbg !== v.s[0] ? `<p class="durum hata">Fenerbahçe ${v.s[0]} gol attı ama ${fbg} golcü girili. Önce düzelt.</p>` : (!fbg && v.s[0] ? `<p class="not">Golcü girilmedi; sadece skor kaydedilecek.</p>` : '');
  alt(`<div class="ab"><h3>Siteye kaydet</h3><button data-kapat>✕</button></div>
    <div class="kart"><b>${u.h ? 'Fenerbahçe ' + v.s[0] + '-' + v.s[1] + ' ' + esc(u.o) : esc(u.o) + ' ' + v.s[1] + '-' + v.s[0] + ' Fenerbahçe'}</b>${v.iy ? `<p class="not">Devre: ${v.iy[0]}-${v.iy[1]} (Fenerbahçe önce)</p>` : ''}
    <p class="not">${(v.g || []).filter((g) => g[1] !== 'rakip').map((g) => (g[0] ? g[0] + "' " : '') + (g[1] === 'kk' ? 'kendi kalesine' : g[1]) + (g[2] ? ' (asist ' + g[2] + ')' : '')).map(esc).join(' · ') || 'Golcü yok'}</p>
    ${(v.k || []).filter((k) => k[1] !== 'rakip').length ? `<p class="not">Kartlar: ${(v.k || []).filter((k) => k[1] !== 'rakip').map((k) => (k[0] ? k[0] + "' " : '') + k[1] + (k[2] === 'sarı' ? ' (sarı)' : ' (kırmızı)')).map(esc).join(' · ')}</p>` : ''}
    <p class="not">${ik ? 'İlk 11: ' + ik.dz.flat().length + ' oyuncu' : 'İlk 11 girilmedi (TFF kadrosu gelince eklenir)'}</p></div>${uyari}
    <label class="al">Teknik sorumlu</label><input class="gr" id="td" value="${esc(TD0[u.c] || '')}">
    <button class="ana-btn" id="kay"${fbg && fbg !== v.s[0] ? ' disabled' : ''}>Kaydet</button>`);
  $('#kay').onclick = async () => {
    $('#kay').disabled = true; $('#kay').textContent = 'Gönderiliyor…';
    const c = { s: v.s }; for (const k of ['iy', 'g', 'd', 'k']) if (v[k] && (!Array.isArray(v[k]) || v[k].length)) c[k] = v[k];
    const j = await api('istek', { tur: 'bitir', id: u.id, canli: c, td: $('#td').value.trim() }).catch(() => ({ ok: false }));
    if (j.ok) { altKapat(); tost('Kaydedildi · 2-3 dakikada sitede', 3500); bekleyenIzle(); }
    else { $('#kay').disabled = false; $('#kay').textContent = 'Kaydet'; tost('Gönderilemedi: ' + (j.hata || 'bağlantı')); }
  };
}

// --- ilk 11 ---
let TASLAK = null;
function ilk11Sekme(u) {
  if (!TASLAK || TASLAK.id !== u.id) {
    const k = ilk11Al(u.id);
    const ad = k && Object.keys(DIZ).find((d) => DIZ[d].map((r) => r[0]).join() === k.dz.map((r) => r.length).join());
    TASLAK = { id: u.id, diz: ad || (k ? 'özel' : '4-3-3'), dz: k ? k.dz.map((r) => [...r]) : DIZ['4-3-3'].map((r) => Array(r[0]).fill('')), yd: k ? [...(k.yd || [])] : [] };
  }
  const T = TASLAK;
  const sec = new Set(T.dz.flat().filter(Boolean));
  const satir = (r, i) => `<div class="sira">${r.map((n, j) => {
    const et = etiket(T.dz, i, j);
    return `<button class="slot${n ? ' dolu' : ''}" data-slot="${i}.${j}">${n ? av(n) : '<span class="av">+</span>'}<b>${n ? esc(kisa(n)) : '&nbsp;'}</b><small>${esc(et)}</small></button>`;
  }).join('')}</div>`;
  const tam = T.dz.flat().filter(Boolean).length;
  $('#ic').innerHTML = `<div class="diz">${Object.keys(DIZ).map((d) => `<button data-diz="${d}"${T.diz === d ? ' class="on"' : ''}>${d}</button>`).join('')}</div>
    <div class="saha">${T.dz.map(satir).join('')}</div>
    <p class="not">Kaleci üstte. Her sırada soldaki kutu takımın <b>sağ</b> tarafı (sağ bek, sağ kanat).</p>
    <div class="kart"><b>Yedekler</b>${T.yd.length ? `<div class="ydk">${T.yd.map((n) => `<button class="slot dolu" data-yedek>${av(n)}<b>${esc(kisa(n))}</b></button>`).join('')}</div>` : '<p class="not">Yedek seçilmedi</p>'}<button class="ikinci" data-yedek>Yedek seç</button></div>
    <button class="ana-btn" data-ik-kaydet${tam < 11 ? ' disabled' : ''}>${tam < 11 ? `İlk 11'i tamamla (${tam}/11)` : "İlk 11'i siteye kaydet"}</button>${tam ? '<button class="ikinci" data-ik-bosalt>Sahayı boşalt</button>' : ''}${(typeof IK !== 'undefined' && IK[u.id]) || Y.al(u.id).ik ? '<button class="ikinci sil" data-ik-sil>İlk 11\'i siteden sil</button>' : ''}<div id="bek"></div>`;
  durumGoster(); sigdir();
}
function slotSec(u, i, j) {
  const T = TASLAK, mevcut = T.dz[i][j];
  const dolu = new Set(T.dz.flat().filter(Boolean));
  const gk = kadro(u.c).filter((x) => POS[x.n] === 'KL').map((x) => x.n);
  oyuncuListesi(u, {
    baslik: etiket(T.dz, i, j) || 'Oyuncu',
    ilk: i === 0 ? gk : kadro(u.c).filter((x) => POS[x.n] !== 'KL').map((x) => x.n),
    secili: dolu,
    ozel: mevcut ? [['', 'Kutuyu boşalt']] : [],
    bitti: (n) => {
      for (const r of T.dz) for (let k = 0; k < r.length; k++) if (n && r[k] === n) r[k] = '';
      T.yd = T.yd.filter((x) => x !== n);
      T.dz[i][j] = n; altKapat(); ilk11Sekme(u);
    },
  });
}
function yedekSec(u) {
  const T = TASLAK, sec = new Set(T.yd), ilk = new Set(T.dz.flat().filter(Boolean));
  oyuncuListesi(u, {
    baslik: 'Yedekler', secili: sec, pas: ilk,
    alt: '<button class="ana-btn" data-kapat>Tamam</button>',
    bitti: (n, b) => {
      if (!n || ilk.has(n)) return;
      if (sec.has(n)) sec.delete(n); else if (sec.size < 15) sec.add(n);
      b.classList.toggle('sec', sec.has(n)); T.yd = [...sec];
    },
  });
  $('#alt').addEventListener('close', () => ilk11Sekme(u), { once: true });
}
async function ilk11Kaydet(u) {
  const T = TASLAK, dz = T.dz.map((r) => r.filter(Boolean)).filter((r) => r.length);
  const b = $('[data-ik-kaydet]'); b.disabled = true; b.textContent = 'Gönderiliyor…';
  const j = await api('istek', { tur: 'ilk11', id: u.id, dz, yd: T.yd }).catch(() => ({ ok: false }));
  if (j.ok) { const y = Y.al(u.id); y.ik = { dz, yd: T.yd }; Y.yaz(u.id, y); tost("İlk 11 kaydedildi · 2-3 dakikada sitede", 3500); bekleyenIzle(); ilk11Sekme(u); }
  else { b.disabled = false; b.textContent = "İlk 11'i siteye kaydet"; tost('Gönderilemedi: ' + (j.hata || 'bağlantı')); }
}

async function ilk11Sil(u) {
  if (!confirm("İlk 11 siteden silinsin mi?")) return;
  const b = $('[data-ik-sil]'); b.disabled = true; b.textContent = 'Gönderiliyor…';
  const j = await api('istek', { tur: 'ilk11sil', id: u.id }).catch(() => ({ ok: false }));
  if (j.ok) { const y = Y.al(u.id); delete y.ik; Y.yaz(u.id, y); if (typeof IK !== 'undefined') delete IK[u.id]; TASLAK = null; tost('İlk 11 silindi · 2-3 dakikada sitede', 3500); bekleyenIzle(); ilk11Sekme(u); }
  else { b.disabled = false; b.textContent = "İlk 11'i siteden sil"; tost('Gönderilemedi: ' + (j.hata || 'bağlantı')); }
}

async function geriAl(id) {
  const m = DATA.M.find((x) => x.id === id); if (!m) return;
  const sk = m.h ? `Fenerbahçe ${m.fb}-${m.op} ${m.o}` : `${m.o} ${m.op}-${m.fb} Fenerbahçe`;
  alt(`<div class="ab"><h3>Kaydı geri al</h3><button data-kapat>✕</button></div><div class="kart"><b>${esc(m.c)} · ${esc(sk)}</b><p class="not">${esc(m.d)}</p></div><p class="not">Sonuç, goller, kartlar ve kadro siteden kaldırılır; maç yeniden fikstüre döner. Sonra panelden tekrar girip kaydedebilirsin.</p><button class="ana-btn" id="gkay" style="background:#e5484d;color:#fff">Kaydı geri al</button>`);
  $('#gkay').onclick = async () => {
    const b = $('#gkay'); b.disabled = true; b.textContent = 'Gönderiliyor…';
    const j = await api('istek', { tur: 'geri', id }).catch(() => ({ ok: false }));
    if (j.ok) { altKapat(); tost('Geri alınıyor · 2-3 dakikada sitede', 3500); bekleyenIzle(); }
    else { b.disabled = false; b.textContent = 'Kaydı geri al'; tost('Gönderilemedi: ' + (j.hata || 'bağlantı')); }
  };
}

// --- detay ---
function detaySekme(u) {
  const y = typeof YAY !== 'undefined' && YAY[u.d + ' ' + u.o];
  const [g, a, yl] = u.d.split('.');
  const KANAL = ['FB TV', 'YouTube', 'beIN', 'TFF TV'];
  const secK = y && y[0] ? y[0].split(/\s*·\s*/).filter(Boolean) : [];
  $('#ic').innerHTML = `<div class="kart"><div class="gr2"><div><label class="al">Tarih</label><input class="gr" type="date" id="dt" value="${yl}-${a}-${g}"></div><div><label class="al">Saat</label><input class="gr" type="time" id="sa" value="${esc(u.t || '')}"></div></div>${u.el ? `<p class="not">Elle değiştirdin, TFF güncellemesi dokunmaz. TFF'de: ${esc([u.el.d, u.el.t].filter(Boolean).join(' ') || 'boş')}</p>` : ''}
    <label class="al">Yayın (birden çok seçebilirsin)</label><div class="diz" id="kn" style="flex-wrap:wrap">${[...new Set([...KANAL, ...secK])].map((k) => `<button type="button" data-kn="${esc(k)}"${secK.includes(k) ? ' class="on"' : ''}>${esc(k)}</button>`).join('')}</div>
    <input class="gr" id="kn2" placeholder="Başka kanal (isteğe bağlı)">
    <label class="al">Yayın linki (varsa)</label><input class="gr" id="ln" inputmode="url" placeholder="https://…" value="${esc(y && y[1] || '')}">
    <button class="ana-btn" id="dkay">Kaydet</button></div><p class="not">Hoca, maç sonunda "Siteye kaydet" ekranında sorulur.</p><div id="bek"></div>`;
  $('#kn').onclick = (e) => { const b = e.target.closest('[data-kn]'); if (b) b.classList.toggle('on'); };
  $('#dkay').onclick = async () => {
    const [Y4, M2, D2] = ($('#dt').value || '').split('-');
    const ks = [...document.querySelectorAll('#kn .on')].map((b) => b.dataset.kn), ek = $('#kn2').value.trim();
    if (ek) ks.push(ek);
    const kanal = ks.join(' · ');
    if (kanal.length > 40) return tost('Kanal adları çok uzun');
    const link = $('#ln').value.trim();
    if (link && !/^https:\/\/\S+$/.test(link)) return tost('Link https:// ile başlamalı');
    const q = { tur: 'detay', id: u.id, kanal, link };
    // yalnızca değişen alan gider: gönderilen gün/saat 'elle girildi' sayılır, TFF güncellemesi onu ezmez
    if (D2 && `${D2}.${M2}.${Y4}` !== u.d) q.d = `${D2}.${M2}.${Y4}`;
    if ($('#sa').value !== (u.t || '')) q.t = $('#sa').value;
    const b = $('#dkay'); b.disabled = true; b.textContent = 'Gönderiliyor…';
    const j = await api('istek', q).catch(() => ({ ok: false }));
    b.disabled = false; b.textContent = 'Kaydet';
    if (j.ok) { tost('Kaydedildi · 2-3 dakikada sitede', 3500); bekleyenIzle(); } else tost('Gönderilemedi: ' + (j.hata || 'bağlantı'));
  };
}

// ---------- bekleyen işlemler ----------
let BEK = null, BEKT = 0;
async function durumGoster() {
  const el = $('#bek'); if (!el) return;
  if (BEK == null && !BEKT) return;
  el.innerHTML = BEK ? `<p class="durum">⏳ ${BEK} değişiklik işleniyor…</p>` : BEK === 0 ? '<p class="durum ok">✓ Değişiklikler işlendi, site 1 dakika içinde güncellenir</p>' : '';
  if (BEK && BEK.hata) el.innerHTML += '<p class="durum hata">Bir istek işlenemedi</p>';
}
function bekleyenIzle() {
  BEKT = Date.now(); BEK = 1; durumGoster();
  clearInterval(bekleyenIzle.t);
  bekleyenIzle.t = setInterval(async () => {
    try { const j = await api('durum'); if (j.ok && j.bekleyen != null) { BEK = j.bekleyen; durumGoster(); if (!j.bekleyen) clearInterval(bekleyenIzle.t); } } catch (e) {}
    if (Date.now() - BEKT > 12 * 60000) clearInterval(bekleyenIzle.t);
  }, 15000);
}

// ---------- alt pencere ----------
function sigdir() { const tas = (b) => { const r = document.createRange(); r.selectNodeContents(b); return r.getBoundingClientRect().width > b.clientWidth - 0.5; }; document.querySelectorAll('.slot b').forEach((b) => { let f = 11; b.style.fontSize = ''; b.style.whiteSpace = ''; b.style.overflow = ''; while (tas(b) && f > 9) { f -= 0.5; b.style.fontSize = f + 'px'; } if (tas(b)) { b.style.whiteSpace = 'normal'; b.style.overflow = 'visible'; while (b.scrollWidth > b.clientWidth + 1 && f > 8) { f -= 0.5; b.style.fontSize = f + 'px'; } } }); }
if (document.fonts) document.fonts.ready.then(() => sigdir());
function alt(h) { $('#altic').innerHTML = h; const d = $('#alt'); if (!d.open) d.showModal(); $('#altic').scrollTop = 0; }
function altKapat() { const d = $('#alt'); if (d.open) d.close(); }

// ---------- yönlendirme ----------
function ciz() {
  if (S.ekran === 'mac') macEkrani(); else if (S.ekran === 'oyuncular') oyuncular(); else if (S.ekran === 'oyuncu') oyuncuEkrani(S.id); else if (S.ekran === 'oylar') oylar(); else liste();
  scrollTo(0, 0);
}
function git(ekran, id, sekme) {
  S = { ekran, id: id || '', sekme: sekme || 'canli' };
  const h = ekran === 'mac' ? `#m/${S.id}/${S.sekme}` : ekran === 'oyuncular' ? '#o' : ekran === 'oyuncu' ? '#o/' + encodeURIComponent(S.id) : ekran === 'oylar' ? '#oylar' : '#';
  if (location.hash !== h) history.pushState(null, '', h || location.pathname);
  ciz();
}
function hashOku() {
  if (location.hash === '#oylar') { S = { ekran: 'oylar', id: '', sekme: '' }; return; }
  const m = location.hash.match(/^#m\/(\d+)\/(\w+)/), o = location.hash.match(/^#o(?:\/(.+))?$/);
  if (o) { S = o[1] ? { ekran: 'oyuncu', id: decodeURIComponent(o[1]), sekme: '' } : { ekran: 'oyuncular', id: '', sekme: '' }; return; }
  S = m ? { ekran: 'mac', id: m[1], sekme: ['canli', 'ilk11', 'detay'].includes(m[2]) ? m[2] : 'canli' } : { ekran: 'liste', id: '', sekme: 'canli' };
}
addEventListener('popstate', () => { altKapat(); hashOku(); ciz(); });

document.addEventListener('click', (e) => {
  const t = e.target;
  if (t.closest('[data-kapat]')) return altKapat();
  if (t === $('#alt')) return altKapat();
  const mc = t.closest('[data-mac]'); if (mc) return git('mac', mc.dataset.mac);
  const ga = t.closest('[data-gerial]'); if (ga) return geriAl(ga.dataset.gerial);
  if (t.closest('[data-git="liste"]')) return git('liste');
  if (t.closest('[data-git="oyuncular"]')) return git('oyuncular');
  if (t.closest('[data-git="oylar"]')) return git('oylar');
  if (t.closest('[data-oyyenile]')) return oylar();
  const og = t.closest('[data-oygec]'); if (og) { const [a, b, c] = og.dataset.oygec.split('|'); return oyGecersiz(a, b, +c); }
  const okm = t.closest('[data-oykim]'); if (okm) { const k = okm.dataset.oykim; if (OYAC.has(k)) OYAC.delete(k); else OYAC.add(k); return oylarCiz(); }
  const oy = t.closest('[data-oyuncu]'); if (oy) return git('oyuncu', oy.dataset.oyuncu);
  const okt = t.closest('[data-okat]'); if (okt) { OK = okt.dataset.okat; return oyuncular(); }
  if (S.ekran === 'oyuncu') {
    const n = S.id;
    const ps = t.closest('[data-pos]'); if (ps) { OSEC.pos = ps.dataset.pos; if (OSEC.pos === 'AY') OSEC.pos2 = ''; return oyuncuEkrani(n); }
    const p2 = t.closest('[data-pos2]'); if (p2) { OSEC.pos2 = p2.dataset.pos2 === OSEC.pos ? '' : p2.dataset.pos2; return oyuncuEkrani(n); }
    if (t.closest('[data-mkay]')) { const q = { pos: OSEC.pos, pos2: OSEC.pos2 }; oyuncuGonder(n, q, 'Mevki kaydedildi').then((ok) => { if (ok) { if (q.pos) POS[n] = q.pos; else delete POS[n]; if (q.pos2) POS2[n] = q.pos2; else delete POS2[n]; TUM = null; oyuncuEkrani(n); } }); return; }
    if (t.closest('[data-fsil]')) { if (!confirm('Fotoğraf kaldırılsın mı?')) return; oyuncuGonder(n, { fotoSil: true }, 'Fotoğraf kaldırıldı').then((ok) => { if (ok) { FYER[n] = ''; oyuncuEkrani(n); } }); return; }
    return;
  }
  const sk = t.closest('[data-sekme]'); if (sk) { S.sekme = sk.dataset.sekme; history.replaceState(null, '', `#m/${S.id}/${S.sekme}`); return macEkrani(); }
  const u = S.ekran === 'mac' && macBul(S.id); if (!u) return;
  const ge = t.closest('[data-golekle]'); if (ge) return golAkisi(u, +ge.dataset.golekle === 0 ? 0 : 1);
  const gd = t.closest('[data-gduz]'); if (gd) { const g = canliAl(u.id).g[+gd.dataset.gduz]; return golAkisi(u, g[1] === 'rakip' ? 1 : 0, +gd.dataset.gduz); }
  const du = t.closest('[data-dur]'); if (du) return durDegis(u, du.dataset.dur);
  if (t.closest('[data-saatduz]')) return saatDuzelt(u);
  const ka = t.closest('[data-kart]'); if (ka) return kartAkisi(u, ka.dataset.kart);
  if (t.closest('[data-degis]')) return degisAkisi(u);
  const dd = t.closest('[data-dduz]'); if (dd) return degisAkisi(u, +dd.dataset.dduz);
  const kd = t.closest('[data-kduz]'); if (kd) return kartAkisi(u, null, +kd.dataset.kduz);
  if (t.closest('[data-geri]')) { const y = Y.al(u.id), o = (y.gecmis || []).pop(); if (!o) return; Y.yaz(u.id, y); CANLI[u.id] = o; api('canli', { id: u.id, veri: o }).then((j) => tost(j.ok ? 'Geri alındı' : 'Geri alınamadı')); return canliSekme(u); }
  if (t.closest('[data-bitir]')) return bitirAkisi(u);
  if (t.closest('[data-sifirla]')) { if (!confirm('Canlı skor siteden kaldırılsın mı?')) return; delete CANLI[u.id]; api('canli', { id: u.id, veri: null }).then((j) => tost(j.ok ? 'Kaldırıldı' : 'Kaldırılamadı')); return canliSekme(u); }
  const dz = t.closest('[data-diz]'); if (dz) { const T = TASLAK, eski = T.dz.flat().filter(Boolean); T.diz = dz.dataset.diz; T.dz = DIZ[T.diz].map((r) => Array(r[0]).fill('')); let k = 0; for (const r of T.dz) for (let j = 0; j < r.length; j++) r[j] = eski[k++] || ''; return ilk11Sekme(u); }
  const sl = t.closest('[data-slot]'); if (sl) { const [i, j] = sl.dataset.slot.split('.').map(Number); return slotSec(u, i, j); }
  if (t.closest('[data-yedek]')) return yedekSec(u);
  if (t.closest('[data-ik-kaydet]')) return ilk11Kaydet(u);
  if (t.closest('[data-ik-bosalt]')) { TASLAK.dz = TASLAK.dz.map((r) => r.map(() => '')); TASLAK.yd = []; return ilk11Sekme(u); }
  if (t.closest('[data-ik-sil]')) return ilk11Sil(u);
});
$('#cikis').onclick = () => cikisYap(false);

async function basla() {
  $('#cikis').hidden = false;
  const d = $('#dal'); d.textContent = BILGI.dal === 'main' ? 'CANLI SİTE' : BILGI.dal ? 'TEST' : 'AYARSIZ'; d.className = BILGI.dal === 'main' ? 'canli' : '';
  await canliYukle();
  hashOku(); ciz();
  if (!BILGI.github) tost('GitHub anahtarı eklenmemiş: canlı skor çalışır, kayıtlar çalışmaz', 5000);
}
(async () => {
  if (typeof DATA === 'undefined') { $('#ana').innerHTML = '<p class="not">Veriler yüklenemedi.</p>'; return; }
  if (!TOK) return girisEkrani();
  const j = await api('ben').catch(() => null);
  if (!j || !j.ok) return;
  BILGI = { dal: j.dal, github: j.github };
  basla();
})();
setInterval(() => { if (S.ekran === 'oylar' && TOK && !document.hidden) oylar(); }, 60000);
setInterval(() => { if (S.ekran === 'liste' && TOK) canliYukle().then(() => { if (S.ekran === 'liste') liste(); }); }, 60000);
setInterval(() => { const e = $('#saatyz'); if (!e || S.ekran !== 'mac' || S.sekme !== 'canli') return; const u = macBul(S.id); const sa = u && saat(u, canliAl(u.id)); if (sa) e.textContent = sa.yazi; }, 10000);
