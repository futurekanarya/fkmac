// FK Maç Merkezi · bildirim aboneliği (Cloudflare Pages Functions + D1)
// Saklanan: tarayıcının bildirim adresi (endpoint + şifreleme anahtarları) ve seçimler
// (takımlar, bildirim türleri, sessiz saatler). Ad, e-posta, hesap bağlantısı YOK.
// Bağlama: D1 "DB". Otomasyonun liste/silme istekleri x-anahtar başlığıyla (özeti aşağıda).

const json = (o, s = 200) => new Response(JSON.stringify(o), {
  status: s,
  headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
});
const hata = (kod, s = 400) => json({ ok: false, hata: kod }, s);
const enc = new TextEncoder();
const sha = async (s) => [...new Uint8Array(await crypto.subtle.digest("SHA-256", enc.encode(s)))].map((b) => b.toString(16).padStart(2, "0")).join("");
const simdi = () => Math.floor(Date.now() / 1000);

const TAKIM = ["U19", "U17", "U16", "U15", "U14", "UYL"];
const TUR = ["sonuc", "gun", "ilk11", "gol", "kart", "basla", "devre", "degis"];
const PUSH_HOST = /^(fcm\.googleapis\.com|updates\.push\.services\.mozilla\.com|push\.services\.mozilla\.com|web\.push\.apple\.com|[a-z0-9-]+\.notify\.windows\.com|push\.api\.chrome\.google\.com)$/;

let semaHazir = false;
async function sema(db) {
  if (semaHazir) return;
  await db.prepare(`CREATE TABLE IF NOT EXISTS bildirim (id TEXT PRIMARY KEY, sub TEXT NOT NULL, prefs TEXT NOT NULL, olus INTEGER NOT NULL, son INTEGER NOT NULL)`).run();
  semaHazir = true;
}

function abonelik(s) {
  if (!s || typeof s !== "object") return null;
  const { endpoint, keys } = s;
  if (typeof endpoint !== "string" || endpoint.length > 1000) return null;
  let u; try { u = new URL(endpoint); } catch { return null; }
  if (u.protocol !== "https:" || !PUSH_HOST.test(u.hostname)) return null;
  if (!keys || typeof keys.p256dh !== "string" || typeof keys.auth !== "string" || keys.p256dh.length > 200 || keys.auth.length > 100) return null;
  return { endpoint, keys: { p256dh: keys.p256dh, auth: keys.auth } };
}
function tercih(p) {
  if (!p || typeof p !== "object") return null;
  const t = Array.isArray(p.t) ? [...new Set(p.t.filter((x) => TAKIM.includes(x)))] : [];
  const k = Array.isArray(p.k) ? [...new Set(p.k.filter((x) => TUR.includes(x)))] : [];
  let s = null;
  if (Array.isArray(p.s) && p.s.length === 2 && p.s.every((h) => Number.isInteger(h) && h >= 0 && h <= 23) && p.s[0] !== p.s[1]) s = p.s;
  if (!t.length || !k.length) return null;
  return { t, k, s };
}
const ayniKaynak = (req) => {
  const o = req.headers.get("origin");
  if (!o) return false;
  try { return new URL(o).host === new URL(req.url).host; } catch { return false; }
};
// Otomasyon anahtarının SHA-256 özeti (anahtarın kendisi yalnızca GitHub'ın gizli değerlerinde durur).
const ANAHTAR_OZET = "130dff65c54c0f0aca3b7346ceafdf08d82aa8e15cf74b6964327b455c108703";
const anahtarOk = async (req, env) => {
  const a = req.headers.get("x-anahtar") || "";
  if (a.length < 20) return false;
  return (env.BILDIRIM_ANAHTAR && a === env.BILDIRIM_ANAHTAR) || (await sha(a)) === ANAHTAR_OZET;
};

export async function onRequest({ request: req, env, params }) {
  if (!env.DB) return hata("veritabani-yok", 503);
  const db = env.DB;
  await sema(db);
  const yol = (params.yol || []).join("/");
  const m = req.method;

  // Otomasyon: aboneleri listele / geçersizleri sil
  if (yol === "liste" && m === "GET") {
    if (!(await anahtarOk(req, env))) return hata("yetki", 403);
    const r = await db.prepare("SELECT id, sub, prefs FROM bildirim").all();
    return json({ ok: true, aboneler: (r.results || []).map((x) => ({ id: x.id, sub: JSON.parse(x.sub), p: JSON.parse(x.prefs) })) });
  }
  if (yol === "sil" && m === "POST") {
    if (!(await anahtarOk(req, env))) return hata("yetki", 403);
    const b = await req.json().catch(() => ({}));
    const ids = Array.isArray(b.ids) ? b.ids.filter((x) => typeof x === "string").slice(0, 500) : [];
    if (ids.length) await db.batch(ids.map((id) => db.prepare("DELETE FROM bildirim WHERE id=?").bind(id)));
    return json({ ok: true, silinen: ids.length });
  }

  // Ziyaretçi: abone ol / seçimleri güncelle / kapat
  if (yol === "") {
    if (!ayniKaynak(req)) return hata("kaynak", 403);
    const b = await req.json().catch(() => null);
    if (!b) return hata("istek");
    if (m === "POST") {
      const s = abonelik(b.sub), p = tercih(b.p);
      if (!s) return hata("abonelik");
      if (!p) return hata("secim");
      const id = await sha(s.endpoint), t = simdi();
      await db.prepare("INSERT INTO bildirim (id, sub, prefs, olus, son) VALUES (?1, ?2, ?3, ?4, ?4) ON CONFLICT(id) DO UPDATE SET sub=?2, prefs=?3, son=?4")
        .bind(id, JSON.stringify(s), JSON.stringify(p), t).run();
      return json({ ok: true });
    }
    if (m === "DELETE") {
      if (typeof b.endpoint !== "string") return hata("istek");
      await db.prepare("DELETE FROM bildirim WHERE id=?").bind(await sha(b.endpoint)).run();
      return json({ ok: true });
    }
  }
  return hata("yok", 404);
}
