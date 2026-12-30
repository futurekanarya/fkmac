// Ortak yardımcılar (rota değildir): cevap, oturum, data.js okuma, oylama sonucu. api/oy, api/h11 ve api/panel kullanır.
export const json = (o, s = 200) => new Response(JSON.stringify(o), {
  status: s,
  headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
});
export const hata = (kod, s = 400) => json({ ok: false, hata: kod }, s);
export const simdi = () => Math.floor(Date.now() / 1000);
const enc = new TextEncoder();
const sha = async (s) => [...new Uint8Array(await crypto.subtle.digest("SHA-256", enc.encode(s)))].map((b) => b.toString(16).padStart(2, "0")).join("");

// Giriş yapmış üye ({id, ad}) ya da null
export async function kimOturum(req, db) {
  const h = req.headers.get("authorization") || "";
  const t = h.startsWith("Bearer ") ? h.slice(7).trim() : "";
  if (!/^[a-f0-9]{64}$/.test(t)) return null;
  try { return (await db.prepare(`SELECT u.id, u.ad FROM oturum o JOIN uye u ON u.id=o.uid WHERE o.th=? AND o.bitis>?`).bind(await sha(t), simdi()).first()) || null; }
  catch { return null; }
}
export function ayniKaynak(req) {
  const k = req.headers.get("origin");
  try { return !!k && new URL(k).host === new URL(req.url).host; } catch { return false; }
}

// data.js: oynanmış maçlar ve maçta süre alan oyuncularımız (1 dakika önbellek)
let VERI = null, VERI_T = 0;
export async function veri(req, env) {
  if (VERI && Date.now() - VERI_T < 60e3) return VERI;
  const r = await env.ASSETS.fetch(new URL("/data.js", req.url));
  const m = (await r.text()).match(/const DATA=([\s\S]*?);\nconst /);
  const D = m ? JSON.parse(m[1]) : { M: [], A: [] };
  const oy = {};
  for (const a of D.A || []) if (a[7]) (oy[a[0]] = oy[a[0]] || []).push([a[1], +a[6] || 0]);
  const L = {};
  for (const x of D.M || []) {
    if (x.fb == null || !oy[x.id]) continue;
    const [g, ay, y] = x.d.split("."), [s, d] = (x.t || "12:00").split(":");
    L[x.id] = { gun: y + ay + g, bas: Date.UTC(+y, +ay - 1, +g, +s - 3, +d) / 1000, c: x.c, w: +x.w || 0, aday: [...new Set(oy[x.id].map((z) => z[0]))], dk: Object.fromEntries(oy[x.id]) };
  }
  VERI = L; VERI_T = Date.now();
  return L;
}

// Ana site ile test sitesi aynı veritabanını kullanır; oylar ayrı tablolarda durur. az: sonuç için en az oy
export const site = (env) => {
  const ana = env.PANEL_DAL === "main", e = ana ? "_ana" : "";
  return { oy: "oy" + e, ol: "oylama" + e, h11: "h11" + e, h11s: "h11s" + e, ip: "oyiptal" + e, az: ana ? 5 : 1 };
};
// Yöneticinin panelden geçersiz saydığı oylar. tur 'm': maçın oyuncusu (k = maç), 'h': haftanın 11'i (k = haftanın pazartesisi)
export const iptalTablo = (db, a) => db.prepare(`CREATE TABLE IF NOT EXISTS ${a.ip} (tur TEXT NOT NULL, k TEXT NOT NULL, uid INTEGER NOT NULL, z INTEGER NOT NULL, PRIMARY KEY (tur, k, uid))`);

// Maçın oyuncusu: geçerli oylardan kazanan(lar)
export async function macSonuc(db, a, mid) {
  const r = (await db.prepare(`SELECT oyuncu, COUNT(*) c FROM ${a.oy} WHERE mid=?1 AND uid NOT IN (SELECT uid FROM ${a.ip} WHERE tur='m' AND k=?1) GROUP BY oyuncu ORDER BY c DESC`).bind(mid).all()).results || [];
  const n = r.reduce((s, y) => s + y.c, 0);
  return { n, k: n && n >= a.az ? r.filter((y) => y.c === r[0].c).map((y) => y.oyuncu) : [] };
}

// ---- haftanın 11'i ----
export const SAYI = { KL: 1, DF: 4, OS: 3, FV: 3 };
export const PZT = (h) => { const [y, a, g] = h.split("-").map(Number); return Date.UTC(y, a - 1, g) / 1000; };
// İlk yarının 11'i: haftanın 11'i ile aynı tabloda, hafta yerine bu anahtarla durur. Aynı değerler app.js ve panel.js içinde.
export const YARI = { k: "ilkyari-2026", acilis: Date.UTC(2026, 11, 30) / 1000, bitis: Date.UTC(2027, 0, 17, 17) / 1000 };
export const yariMac = (m) => m.w > 0 && m.w <= (m.c === "U19" ? 17 : 15) && m.bas < YARI.bitis;
// İlk yarının 11'i sürerken haftanın 11'i açılmaz
export const haftaAra = (h) => h >= "2026-12-28" && h <= "2027-01-11";
export const haftaBitis = (h) => h === YARI.k ? YARI.bitis : PZT(h) + 9 * 86400 + 18 * 3600;   // çarşamba 21.00 (Türkiye)
// O hafta süre alan oyuncularımız ve dakikaları
export function haftaAday(V, h) {
  const a = PZT(h) - 3 * 3600, b = a + 7 * 86400, o = {};
  for (const m of Object.values(V)) if (h === YARI.k ? yariMac(m) : m.bas >= a && m.bas < b) for (const [n, d] of Object.entries(m.dk)) o[n] = (o[n] || 0) + d;
  return o;
}
function onbir(L, dk) {
  const say = {};
  for (const v of L) for (const k in SAYI) for (const n of v[k] || []) { const x = k + "|" + n; say[x] = (say[x] || 0) + 1; }
  const S = Object.entries(say).map(([x, c]) => { const i = x.indexOf("|"); return { k: x.slice(0, i), n: x.slice(i + 1), c }; })
    .sort((a, b) => b.c - a.c || (dk[b.n] || 0) - (dk[a.n] || 0) || a.n.localeCompare(b.n, "tr"));
  const R = { KL: [], DF: [], OS: [], FV: [] }, var_ = new Set();
  for (const x of S) if (R[x.k].length < SAYI[x.k] && !var_.has(x.n)) { R[x.k].push(x.n); var_.add(x.n); }
  // Bir oyuncu iki ayrı bölgede seçildiyse bir bölge eksik kalabilir: en çok seçilen boştakilerle tamamla
  for (const k in SAYI) for (const x of S) if (R[k].length < SAYI[k] && !var_.has(x.n)) { R[k].push(x.n); var_.add(x.n); }
  // Sahadaki yeri: bölgesi içinde en çok hangi yere konduysa (sağ bek, stoper, sol bek gibi). En çok 4 kişi, bütün sıralar denenir
  const sira = (A) => (A.length < 2 ? [A] : A.flatMap((x, i) => sira([...A.slice(0, i), ...A.slice(i + 1)]).map((y) => [x, ...y])));
  for (const k in SAYI) { let en = -1, sec = R[k];
    for (const A of sira(R[k])) { const p = A.reduce((t, n, i) => t + L.filter((v) => (v[k] || [])[i] === n).length, 0); if (p > en) { en = p; sec = A; } }
    R[k] = sec; }
  return R;
}
// Geçerli seçimlerden haftanın 11'ini hesaplayıp yazar (yeterli seçim yoksa {})
export async function haftaSonuc(req, env, db, a, h) {
  const L = ((await db.prepare(`SELECT v FROM ${a.h11} WHERE h=?1 AND uid NOT IN (SELECT uid FROM ${a.ip} WHERE tur='h' AND k=?1)`).bind(h).all()).results || []).map((y) => JSON.parse(y.v));
  const v = L.length && L.length >= a.az ? onbir(L, haftaAday(await veri(req, env), h)) : {};
  await db.prepare(`INSERT INTO ${a.h11s} (h, v, n) VALUES (?1,?2,?3) ON CONFLICT(h) DO UPDATE SET v=?2, n=?3`).bind(h, JSON.stringify(v), L.length).run();
  return v;
}
