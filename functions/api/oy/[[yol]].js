// FK Maç Merkezi · maçın oyuncusu oylaması (Cloudflare Pages Functions + D1)
// Oy yalnızca profil açmış kullanıcılardan (hesap oturumu) alınır; maç başına profil başına 1 oy, oylama açıkken değiştirilebilir.
// Açık oylamalar ve adaylar /oylama.json'dan okunur (otomasyon/oylama.py üretir).
// Ziyaretçiye oylama kapanınca yalnızca kazanan gösterilir. Kimin kime oy verdiği yalnızca yönetici anahtarıyla görülür.

const json = (o, s = 200) => new Response(JSON.stringify(o), {
  status: s,
  headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
});
const hata = (kod, s = 400) => json({ ok: false, hata: kod }, s);
const enc = new TextEncoder();
const sha = async (s) => [...new Uint8Array(await crypto.subtle.digest("SHA-256", enc.encode(s)))].map((b) => b.toString(16).padStart(2, "0")).join("");
const simdi = () => Math.floor(Date.now() / 1000);
// Yönetici anahtarının SHA-256 özeti (anahtarın kendisi yalnızca site sahibinde).
const YONETICI_OZET = "6722a66507f96a86fa069f6830831485736f2836e4d9d4e4a1796fc4156d6391";

let semaHazir = false;
async function sema(db) {
  if (semaHazir) return;
  await db.prepare(`CREATE TABLE IF NOT EXISTS oy (mid TEXT NOT NULL, uid INTEGER NOT NULL, oyuncu TEXT NOT NULL, zaman INTEGER NOT NULL, PRIMARY KEY (mid, uid))`).run();
  semaHazir = true;
}
async function kimOturum(req, db) {
  const h = req.headers.get("authorization") || "";
  const t = h.startsWith("Bearer ") ? h.slice(7).trim() : "";
  if (!/^[a-f0-9]{64}$/.test(t)) return null;
  return (await db.prepare(`SELECT u.id, u.ad FROM oturum o JOIN uye u ON u.id=o.uid WHERE o.th=? AND o.bitis>?`).bind(await sha(t), simdi()).first()) || null;
}
async function oylama(req, env) {
  try {
    const r = await env.ASSETS.fetch(new URL("/oylama.json", req.url));
    if (!r.ok) return {};
    return (await r.json()).m || {};
  } catch { return {}; }
}
async function kazanan(db, mid) {
  const r = await db.prepare("SELECT oyuncu, COUNT(*) n FROM oy WHERE mid=? GROUP BY oyuncu ORDER BY n DESC").bind(mid).all();
  const L = r.results || [];
  if (!L.length) return [];
  return L.filter((x) => x.n === L[0].n).map((x) => x.oyuncu);
}

export async function onRequest({ request: req, env, params }) {
  if (!env.DB) return hata("veritabani-yok", 503);
  const db = env.DB;
  await sema(db);
  const yol = params.yol || [];
  const m = req.method;

  // Yönetici: bütün oylar, kullanıcı adıyla
  if (yol[0] === "yonetim" && m === "GET") {
    const a = req.headers.get("x-anahtar") || "";
    if (a.length < 16 || (await sha(a)) !== YONETICI_OZET) return hata("yetki", 403);
    const r = await db.prepare(`SELECT o.mid, o.oyuncu, o.zaman, o.uid, u.ad FROM oy o LEFT JOIN uye u ON u.id=o.uid WHERE o.zaman > ? ORDER BY o.zaman DESC LIMIT 2000`).bind(simdi() - 90 * 86400).all();
    const acik = await oylama(req, env);
    return json({ ok: true, acik: Object.fromEntries(Object.entries(acik).map(([k, v]) => [k, v.b])), oylar: (r.results || []).map((x) => ({ mid: x.mid, oyuncu: x.oyuncu, zaman: x.zaman, ad: x.ad || `Profil #${x.uid}` })) });
  }

  const mid = yol[0];
  if (!mid || !/^[a-z0-9-]{1,20}$/i.test(mid) || yol.length > 1) return hata("yok", 404);
  const L = await oylama(req, env), o = L[mid], acik = !!o && o.b > simdi();
  const ben = await kimOturum(req, db);

  if (m === "GET") {
    const benim = ben ? (await db.prepare("SELECT oyuncu FROM oy WHERE mid=? AND uid=?").bind(mid, ben.id).first())?.oyuncu || null : null;
    return json({ ok: true, acik, bitis: o ? o.b : null, aday: acik ? o.a : [], benim, giris: !!ben, kazanan: acik ? [] : await kazanan(db, mid) });
  }
  if (m === "POST") {
    const k = req.headers.get("origin");
    try { if (!k || new URL(k).host !== new URL(req.url).host) return hata("kaynak", 403); } catch { return hata("kaynak", 403); }
    if (!ben) return hata("giris", 401);
    if (!acik) return hata("kapali", 409);
    const b = await req.json().catch(() => ({}));
    const oyuncu = typeof b.oyuncu === "string" ? b.oyuncu : "";
    if (!o.a.includes(oyuncu)) return hata("aday");
    await db.prepare("INSERT INTO oy (mid, uid, oyuncu, zaman) VALUES (?1, ?2, ?3, ?4) ON CONFLICT(mid, uid) DO UPDATE SET oyuncu=?3, zaman=?4").bind(mid, ben.id, oyuncu, simdi()).run();
    return json({ ok: true, benim: oyuncu });
  }
  return hata("yok", 404);
}
