// FK Maç Merkezi · haftanın 11'i (Cloudflare Pages Functions + D1)
// Hafta pazartesi–pazar. Seçim pazar 20.00'de açılır, çarşamba 21.00'de (Türkiye) kapanır. Üye başına 1 on bir, açıkken değiştirilebilir.
// İlk yarının 11'i de buradan yürür (h = YARI.k); o sürerken haftalık seçim açılmaz.
// Kapanınca her bölgede en çok seçilenlerden tek bir 11 çıkar. Kimin kimi seçtiğini yalnızca yönetici, panelden görür (/api/panel/oylar).
import { json, hata, simdi, kimOturum, ayniKaynak, veri, site, iptalTablo, SAYI, PZT, YARI, haftaAra, haftaBitis, haftaAday, haftaSonuc } from "../../_ortak.js";

const ILK = "2026-12-14";   // ilk seçim haftası; öncekiler için kayıt açılmaz

let semaHazir = false;
async function sema(db, a) {
  if (semaHazir) return;
  await db.batch([
    db.prepare(`CREATE TABLE IF NOT EXISTS ${a.h11} (h TEXT NOT NULL, uid INTEGER NOT NULL, v TEXT NOT NULL, z INTEGER NOT NULL, PRIMARY KEY (h, uid))`),
    db.prepare(`CREATE TABLE IF NOT EXISTS ${a.h11s} (h TEXT PRIMARY KEY, v TEXT NOT NULL, n INTEGER NOT NULL)`),
    iptalTablo(db, a),
  ]);
  semaHazir = true;
}
const gecerli = (h) => h === YARI.k || /^\d{4}-\d\d-\d\d$/.test(h) && new Date(PZT(h) * 1000).getUTCDay() === 1;

export async function onRequest({ request: req, env, params }) {
  if (!env.DB) return hata("veritabani-yok", 503);
  const db = env.DB, a = site(env), h = [].concat(params.yol || []).filter(Boolean)[0] || "";
  if (!gecerli(h)) return hata("hafta", 404);
  try {
    await sema(db, a);
    const t = simdi(), acilis = h === YARI.k ? YARI.acilis : PZT(h) + 6 * 86400 + 17 * 3600, bitis = haftaBitis(h);
    if (h < ILK || haftaAra(h) || t < acilis) return req.method === "GET" ? json({ ok: true, h, acik: false, acilis, bitis, benim: null, sonuc: null }) : hata("kapali", 409);
    const A = t < bitis ? haftaAday(await veri(req, env), h) : null, acik = !!A && Object.keys(A).length >= 22;
    const ben = await kimOturum(req, db);
    if (req.method === "GET") {
      const r = ben ? await db.prepare(`SELECT v FROM ${a.h11} WHERE h=? AND uid=?`).bind(h, ben.id).first() : null;
      let sonuc = null;
      if (t >= bitis) {
        const x = await db.prepare(`SELECT v FROM ${a.h11s} WHERE h=?`).bind(h).first();
        sonuc = x ? JSON.parse(x.v) : await haftaSonuc(req, env, db, a, h);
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
      await db.prepare(`INSERT INTO ${a.h11} (h, uid, v, z) VALUES (?1,?2,?3,?4) ON CONFLICT(h, uid) DO UPDATE SET v=?3, z=?4`).bind(h, ben.id, JSON.stringify(v), t).run();
      return json({ ok: true, benim: v });
    }
    return hata("yok", 404);
  } catch (e) {
    console.error("h11", String((e && e.stack) || e));
    return hata("sunucu", 500);
  }
}
