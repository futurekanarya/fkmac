// FK Maç Merkezi · haftanın 11'i (Cloudflare Pages Functions + D1)
// Hafta pazartesi–pazar. Seçim pazar 20.00'de açılır, çarşamba 21.00'de (Türkiye) kapanır. Üye başına 1 on bir, açıkken değiştirilebilir.
// Kapanınca her bölgede en çok seçilenlerden tek bir 11 çıkar. Kimin kimi seçtiğini yalnızca yönetici, panelden görür (/api/panel/oylar).
import { json, hata, simdi, kimOturum, ayniKaynak, veri } from "../../_ortak.js";

const SAYI = { KL: 1, DF: 4, OS: 3, FV: 3 };
const ILK = "2026-12-14";   // ilk seçim haftası; öncekiler için kayıt açılmaz
const ayar = (env) => env.PANEL_DAL === "main" ? { t: "h11_ana", s: "h11s_ana", az: 5 } : { t: "h11", s: "h11s", az: 1 };

let semaHazir = false;
async function sema(db, a) {
  if (semaHazir) return;
  await db.batch([
    db.prepare(`CREATE TABLE IF NOT EXISTS ${a.t} (h TEXT NOT NULL, uid INTEGER NOT NULL, v TEXT NOT NULL, z INTEGER NOT NULL, PRIMARY KEY (h, uid))`),
    db.prepare(`CREATE TABLE IF NOT EXISTS ${a.s} (h TEXT PRIMARY KEY, v TEXT NOT NULL, n INTEGER NOT NULL)`),
  ]);
  semaHazir = true;
}
const PZT = (h) => { const [y, a, g] = h.split("-").map(Number); return Date.UTC(y, a - 1, g) / 1000; };
const gecerli = (h) => /^\d{4}-\d\d-\d\d$/.test(h) && new Date(PZT(h) * 1000).getUTCDay() === 1;

// O hafta süre alan oyuncularımız ve dakikaları
function adaylar(V, h) {
  const a = PZT(h) - 3 * 3600, b = a + 7 * 86400, o = {};
  for (const m of Object.values(V)) if (m.bas >= a && m.bas < b) for (const [n, d] of Object.entries(m.dk)) o[n] = (o[n] || 0) + d;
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
  return R;
}

export async function onRequest({ request: req, env, params }) {
  if (!env.DB) return hata("veritabani-yok", 503);
  const db = env.DB, a = ayar(env), h = [].concat(params.yol || []).filter(Boolean)[0] || "";
  if (!gecerli(h)) return hata("hafta", 404);
  try {
    await sema(db, a);
    const t = simdi(), acilis = PZT(h) + 6 * 86400 + 17 * 3600, bitis = PZT(h) + 9 * 86400 + 18 * 3600;
    if (h < ILK || t < acilis) return req.method === "GET" ? json({ ok: true, h, acik: false, acilis, bitis, benim: null, sonuc: null }) : hata("kapali", 409);
    const A = t < bitis ? adaylar(await veri(req, env), h) : null, acik = !!A && Object.keys(A).length >= 22;
    const ben = await kimOturum(req, db);
    if (req.method === "GET") {
      const r = ben ? await db.prepare(`SELECT v FROM ${a.t} WHERE h=? AND uid=?`).bind(h, ben.id).first() : null;
      let sonuc = null;
      if (t >= bitis) {
        const x = await db.prepare(`SELECT v FROM ${a.s} WHERE h=?`).bind(h).first();
        if (x) sonuc = JSON.parse(x.v);
        else {
          const L = ((await db.prepare(`SELECT v FROM ${a.t} WHERE h=?`).bind(h).all()).results || []).map((y) => JSON.parse(y.v));
          sonuc = L.length >= a.az ? onbir(L, adaylar(await veri(req, env), h)) : {};
          await db.prepare(`INSERT OR IGNORE INTO ${a.s} (h, v, n) VALUES (?,?,?)`).bind(h, JSON.stringify(sonuc), L.length).run();
        }
        if (!sonuc.KL) sonuc = null;
      }
      return json({ ok: true, h, acik, acilis, bitis, giris: !!ben, adVar: !!(ben && ben.ad), benim: r ? JSON.parse(r.v) : null, sonuc, aday: acik ? A : null });
    }
    if (req.method === "POST") {
      if (!ayniKaynak(req)) return hata("kaynak", 403);
      if (!ben) return hata("giris", 401);
      if (!ben.ad) return hata("ad", 403);
      if (!acik) return hata("kapali", 409);
      const b = await req.json().catch(() => null), v = {}, var_ = new Set();
      for (const k in SAYI) {
        const L = b && Array.isArray(b[k]) ? b[k] : [];
        if (L.length !== SAYI[k] || !L.every((n) => typeof n === "string" && Object.hasOwn(A, n) && !var_.has(n) && var_.add(n))) return hata("secim");
        v[k] = L;
      }
      await db.prepare(`INSERT INTO ${a.t} (h, uid, v, z) VALUES (?1,?2,?3,?4) ON CONFLICT(h, uid) DO UPDATE SET v=?3, z=?4`).bind(h, ben.id, JSON.stringify(v), t).run();
      return json({ ok: true, benim: v });
    }
    return hata("yok", 404);
  } catch (e) {
    console.error("h11", String((e && e.stack) || e));
    return hata("sunucu", 500);
  }
}
