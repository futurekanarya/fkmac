/* Hareket denemesi (27 Aralık, geçici): yalnızca test sitesinde yüklenir. Sekiz değişikliği gezdirir, her birini bu telefonda eski hâline alır.
   Seçimler kesinleşince bu dosya, app.js'teki HE() ve takip.css'teki .heN kuralları kalkar. */
(() => {
  const H = document.documentElement, KEY = 'fk_har', $ = (s) => document.querySelector(s);
  const eski = (n) => H.classList.contains('he' + n);
  const yaz = (n, e) => { H.classList.toggle('he' + n, e); try { localStorage.setItem(KEY, A.map((_, i) => i + 1).filter(eski).join(',')); } catch (_) {} };
  const bekle = (ms) => new Promise((r) => setTimeout(r, ms));
  const bul = async (s) => { for (let i = 0; i < 30; i++) { const e = [...document.querySelectorAll(s)].find((x) => x.offsetParent); if (e) return e; await bekle(100); } return null; };
  const ana = async () => { if (document.querySelector('dialog[open]')) $('dialog[open]').close(); if (location.pathname !== '/') { $('a.bl')?.click(); await bekle(250); } };
  const git = async (s, yer) => { const e = await bul(s); if (e) { const r = e.getBoundingClientRect(); scrollTo({ top: scrollY + r.top - (yer || 90), behavior: 'instant' }); } return e; };
  const oyuncu = async (ad) => { await ana(); let e = ad && [...document.querySelectorAll('[data-p]')].find((x) => x.dataset.p === ad && x.closest('#view')); e = e || await bul('#view .hs.bm') && document.querySelector('#view .hs[data-p]') || await bul('#view [data-p]'); scrollTo({ top: 0, behavior: 'instant' }); await bekle(350); e?.click(); };
  const A = [
    { t: 'Hızlı dokunuş', x: 'Yukarıdan <b>U17</b>’ye, beklemeden <b>U15</b>’e dokun. Yenide U15 açılır, eskide U17’de kalabilir.', once: async () => { await ana(); scrollTo({ top: 0, behavior: 'instant' }); } },
    { t: 'Arka plan', x: 'Arkadaki büyük yazılar yine yavaşça kaymalı. Görüntü aynı kalır, yenisi telefonu daha az yorar.', once: async () => { await ana(); scrollTo({ top: 0, behavior: 'instant' }); } },
    { t: 'Sayılar', x: '<b>Göster</b>’e dokun, oyuncunun rakamlarına bak. Yenide hemen doğru yazar, eskide 0’dan sayar.', g: async () => { await oyuncu(); await git('.big', 110); } },
    { t: 'Sayfa açılışı', x: '<b>Göster</b>’e dokun. Yenide sayfa boş görünmeden ve daha kısa sürede gelir.', g: () => oyuncu() },
    { t: 'Karta basınca', x: 'Golcülerden birine <b>basılı tut</b>, kartın ne kadar küçüldüğüne bak. Açılmasın diye parmağını kenara kaydırıp bırak.', once: async () => { await ana(); await git('#view .hs.bm', 120); } },
    { t: 'Pencere kapanışı', x: '<b>Göster</b>’e dokun, sonra pencereyi ✕ ile kapat. Yenide daha çabuk kapanır.', g: async () => { $('[data-hakac]')?.click(); } },
    { t: 'Skor şeridi ve Paylaş', x: 'Skorlar şeridini ok ile açıp <b>kapat</b>. Paylaş menüsü için <b>Göster</b>’e dokun.', once: async () => { await ana(); await git('.ssr', 90); }, g: async () => { if (!document.querySelector('[data-shr]')?.offsetParent) await oyuncu(); const e = await git('[data-shr]', 200); await bekle(450); e?.click(); } },
    { t: 'Sarı işaret', x: '<b>Lig</b> ile <b>Milli takım</b> arasında geç. Yenide de aynı biçimde kaymalı, takılmamalı.', once: async () => { await ana(); const ad = psegli(); if (ad) { sayfa(ad); await git('.pseg', 140); } } },
  ];
  const psegli = () => { const M = typeof MIL === 'undefined' ? {} : MIL; for (const n of Object.keys(M)) if (M[n].length && DATA.A.some((a) => a[1] === n && a[7])) return n; return null; };
  const sayfa = (n) => { const b = document.createElement('button'); b.dataset.p = n; b.hidden = true; $('#view').append(b); b.click(); b.remove(); };
  let S = -1;
  const css = document.createElement('style');
  css.textContent = `#hdt{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(var(--altb,10px) + 66px);z-index:58;width:min(440px,calc(100vw - 20px));box-sizing:border-box;padding:12px 14px;border-radius:18px;background:#141c5c;border:1px solid #fdb91e;color:#fff;box-shadow:0 14px 36px rgba(2,4,32,.6);font:500 14px/1.4 Inter,sans-serif}
#hdt.uz{max-height:calc(100svh - 190px);overflow:auto}#hdt h4{margin:0 44px 4px 0;font-size:16px;font-weight:800}#hdt h4 small{color:#fdb91e;font-size:13px;margin-right:6px}#hdt p{margin:0 0 10px;color:#cfd6ff}#hdt p b{color:#fff}
#hdt button{font:700 14px Inter,sans-serif;min-height:44px;border-radius:12px;border:1px solid #424874;background:#222a68;color:#fff;padding:0 14px;cursor:pointer}#hdt button.s{background:#fdb91e;border-color:#fdb91e;color:#0a134e}
#hdt .k{position:absolute;right:6px;top:4px;width:44px;padding:0;border:0;background:none;font-size:18px}#hdt .r{display:flex;gap:8px}#hdt .r+.r{margin-top:8px}#hdt .r>*{flex:1}#hdt .r .i{flex:none;min-width:64px}
#hdt ul{list-style:none;margin:0 0 10px;padding:0}#hdt li{display:flex;align-items:center;gap:8px;padding:4px 0;border-top:1px solid #2c3576}#hdt li span{flex:1}#hdt li button{min-width:58px;padding:0 10px}@media(min-width:761px){#hdt{left:auto;right:20px;bottom:20px;transform:none}}
@media(max-width:350px){#hdt button{padding:0 9px;font-size:13px}#hdt p{font-size:13px}}`;
  const sec = (n) => `<button data-e="${n}"${eski(n) ? ' class="s"' : ''} aria-pressed="${eski(n)}">Eski</button><button data-y="${n}"${eski(n) ? '' : ' class="s"'} aria-pressed="${!eski(n)}">Yeni</button>`;
  function ciz() {
    let d = $('#hdt'); if (!d) { d = document.createElement('div'); d.id = 'hdt'; d.setAttribute('role', 'region'); d.setAttribute('aria-label', 'Hareket denemesi'); document.body.append(d); d.addEventListener('click', bas); }
    const son = S >= A.length, a = A[S]; d.classList.toggle('uz', son);
    d.innerHTML = son
      ? `<button class="k" data-k aria-label="Kapat">✕</button><h4>Seçimlerin</h4><p>Beğenmediğini <b>Eski</b> yap. Yalnızca bu telefonda değişir; kopyalayıp bana gönderirsen herkes için kalıcı yaparım.</p><ul>${A.map((x, i) => `<li><span>${i + 1}. ${x.t}</span>${sec(i + 1)}</li>`).join('')}</ul><div class="r"><button data-g="-1">Geri</button><button class="s" data-c>Seçimimi kopyala</button></div>`
      : `<button class="k" data-k aria-label="Kapat">✕</button><h4><small>${S + 1}/${A.length}</small>${a.t}</h4><p>${a.x}</p><div class="r">${sec(S + 1)}${a.g ? '<button data-s>Göster</button>' : ''}</div><div class="r">${S ? '<button data-g="-1">Geri</button>' : ''}<button data-g="1">İleri</button></div>`;
  }
  function adim(n) { S = Math.max(0, Math.min(A.length, n)); ciz(); if (S < A.length) A[S].once?.(); }
  async function bas(e) {
    e.stopPropagation(); const b = e.target.closest('button'); if (!b) return; const v = b.dataset;
    if ('k' in v) { $('#hdt').remove(); S = -1; } else if (v.g) adim(S + +v.g); else if (v.e) { yaz(+v.e, true); yer(); } else if (v.y) { yaz(+v.y, false); yer(); } else if ('s' in v) A[S].g();
    else if ('c' in v) { const L = A.map((x, i) => [i + 1, x.t]).filter((x) => eski(x[0])); const m = 'Hareket denemesi. ' + (L.length ? 'Eski kalsın: ' + L.map((x) => x[0] + ' ' + x[1]).join(', ') : 'Hepsi yeni kalsın.'); try { await navigator.clipboard.writeText(m); b.textContent = 'Kopyalandı ✓'; } catch (_) { b.closest('.r').insertAdjacentHTML('beforebegin', `<p style="user-select:text;-webkit-user-select:text"><b>${m}</b></p>`); } }
  }
  const yer = () => { const y = $('#hdt').scrollTop; ciz(); $('#hdt').scrollTop = y; };
  document.head.append(css);
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-hdt]')) { $('dialog[open]')?.close(); return adim(0); }
    if (e.target.closest('[data-hakac]')) setTimeout(() => { const c = $('#panel .hak'); if (c && !c.querySelector('[data-hdt]')) c.insertAdjacentHTML('beforeend', '<button class="btn pri wide" data-hdt style="margin-top:14px">Hareketleri dene</button>'); });
  });
})();
