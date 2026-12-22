// FK Maç Merkezi · maçın oyuncusu oylaması (Cloudflare Pages Functions + D1)
// Oy yalnızca hesabı ve kullanıcı adı olanlardan alınır; maç başına hesap başına 1 oy, oylama açıkken değiştirilebilir.
// Oylama, maçın sonucu ve kadrosu siteye (data.js) düşünce kendiliğinden açılır ve 24 saat açık kalır.
// Ziyaretçi oy sayısını görmez; oylama kapanınca yalnızca kazanan görünür. Kimin kime oy verdiğini yalnızca yönetici, panelden görür (/api/panel/oylar).

import { tetikle } from "../../_tetik.js";
import { json, hata, simdi, kimOturum, ayniKaynak, veri } from "../../_ortak.js";

const SURE = 24 * 3600;      // oylama süresi
const TAZE = 4 * 86400;      // bu kadar eski maça yeni oylama açılmaz
// Ana site ile test sitesi aynı veritabanını kullanır; oylar ayrı tablolarda durur.
const ayar = (env) => env.PANEL_DAL === "main"
  ? { oy: "oy_ana", ol: "oylama_ana", az: 5, ilk: "20261222" }   // az: kazanan ilanı için en az oy · ilk: bu tarihten önceki maçlara açılmaz
  : { oy: "oy", ol: "oylama", az: 1, ilk: "20261218" };

let semaHazir = false;
async function sema(db, a) {
  if (semaHazir) return;
  await db.batch([
    db.prepare(`CREATE TABLE IF NOT EXISTS ${a.oy} (mid TEXT NOT NULL, uid INTEGER NOT NULL, oyuncu TEXT NOT NULL, zaman INTEGER NOT NULL, PRIMARY KEY (mid, uid))`),
    db.prepare(`CREATE TABLE IF NOT EXISTS ${a.ol} (mid TEXT PRIMARY KEY, acilis INTEGER NOT NULL, kapanis INTEGER NOT NULL, sonuc TEXT, n INTEGER)`),
  ]);
  semaHazir = true;
}

// Açılması gereken oylamaları açar, süresi dolanların kazananını bir kez hesaplayıp yazar; bütün oylamaları döndürür.
async function oylamalar(req, env, db, a, waitUntil) {
  const V = await veri(req, env), t = simdi();
  let S = (await db.prepare(`SELECT mid, acilis, kapanis, sonuc, n FROM ${a.ol}`).all()).results || [];
  const var_ = new Set(S.map((x) => x.mid));
  const yeni = Object.keys(V).filter((id) => !var_.has(id) && V[id].gun >= a.ilk && V[id].aday.length >= 11 && t > V[id].bas + 80 * 60 && t - V[id].bas < TAZE);
  const bitti = S.filter((x) => x.kapanis <= t && x.sonuc == null);
  if (yeni.length || bitti.length) {
    const is = yeni.map((id) => db.prepare(`INSERT OR IGNORE INTO ${a.ol} (mid, acilis, kapanis) VALUES (?,?,?)`).bind(id, t, t + SURE));
    for (const x of bitti) {
      const r = (await db.prepare(`SELECT oyuncu, COUNT(*) c FROM ${a.oy} WHERE mid=? GROUP BY oyuncu ORDER BY c DESC`).bind(x.mid).all()).results || [];
      const n = r.reduce((s, y) => s + y.c, 0);
      is.push(db.prepare(`UPDATE ${a.ol} SET sonuc=?, n=? WHERE mid=?`).bind(JSON.stringify(n >= a.az ? r.filter((y) => y.c === r[0].c).map((y) => y.oyuncu) : []), n, x.mid));
    }
    await db.batch(is);
    if (waitUntil) waitUntil(tetikle(env, "oylama").catch(() => {})); // "oylama açıldı" / "kazanan belli oldu" bildirimi
    S = (await db.prepare(`SELECT mid, acilis, kapanis, sonuc, n FROM ${a.ol}`).all()).results || [];
  }
  return { S, V, t };
}

export async function onRequest({ request: req, env, params, waitUntil }) {
  if (!env.DB) return hata("veritabani-yok", 503);
  const db = env.DB, a = ayar(env), yol = [].concat(params.yol || []).filter(Boolean), m = req.method;
  try {
    await sema(db, a);
    const { S, V, t } = await oylamalar(req, env, db, a, waitUntil);
    const ben = await kimOturum(req, db);

    // Liste: açık oylamalar + biten oylamaların kazananları
    if (!yol.length && m === "GET") {
      const acik = S.filter((x) => x.kapanis > t && V[x.mid]).map((x) => ({ mid: x.mid, bitis: x.kapanis }));
      const K = {};
      for (const x of S) { if (x.sonuc) { const k = JSON.parse(x.sonuc); if (k.length) K[x.mid] = k; } }
      if (ben && acik.length) {
        const r = (await db.prepare(`SELECT mid, oyuncu FROM ${a.oy} WHERE uid=? AND mid IN (${acik.map(() => "?").join(",")})`).bind(ben.id, ...acik.map((x) => x.mid)).all()).results || [];
        for (const x of r) { const y = acik.find((z) => z.mid === x.mid); if (y) y.benim = x.oyuncu; }
      }
      // haftanın 11'leri (api/h11 yazar; tablo daha yoksa boş)
      const onbir = Object.fromEntries(((await db.prepare(`SELECT h, v FROM ${env.PANEL_DAL === "main" ? "h11s_ana" : "h11s"} WHERE n>0`).all().catch(() => ({}))).results || []).map((x) => [x.h, Object.values(JSON.parse(x.v)).flat()]).filter((x) => x[1].length));
      return json({ ok: true, giris: !!ben, adVar: !!(ben && ben.ad), acik, kazanan: K, onbir });
    }

    const mid = yol[0];
    if (!mid || !/^[a-z0-9-]{1,20}$/i.test(mid) || yol.length > 1) return hata("yok", 404);
    const o = S.find((x) => x.mid === mid), acik = !!o && o.kapanis > t && !!V[mid];

    if (m === "GET") {
      const benim = ben ? (await db.prepare(`SELECT oyuncu FROM ${a.oy} WHERE mid=? AND uid=?`).bind(mid, ben.id).first())?.oyuncu || null : null;
      return json({ ok: true, acik, bitis: o ? o.kapanis : null, aday: acik ? V[mid].aday : [], benim, giris: !!ben, adVar: !!(ben && ben.ad), kazanan: o && o.sonuc ? JSON.parse(o.sonuc) : [], bitti: !!o && !acik });
    }
    if (m === "POST") {
      if (!ayniKaynak(req)) return hata("kaynak", 403);
      if (!ben) return hata("giris", 401);
      if (!ben.ad) return hata("ad", 403);
      if (!acik) return hata("kapali", 409);
      const b = await req.json().catch(() => ({}));
      const oyuncu = typeof b.oyuncu === "string" ? b.oyuncu : "";
      if (!V[mid].aday.includes(oyuncu)) return hata("aday");
      await db.prepare(`INSERT INTO ${a.oy} (mid, uid, oyuncu, zaman) VALUES (?1, ?2, ?3, ?4) ON CONFLICT(mid, uid) DO UPDATE SET oyuncu=?3, zaman=?4`).bind(mid, ben.id, oyuncu, t).run();
      return json({ ok: true, benim: oyuncu });
    }
    return hata("yok", 404);
  } catch (e) {
    console.error("oy", String((e && e.stack) || e));
    return hata("sunucu", 500);
  }
}
