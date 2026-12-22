// Ortak yardımcılar (rota değildir): cevap, oturum, data.js okuma. api/oy ve api/h11 kullanır.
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
    L[x.id] = { gun: y + ay + g, bas: Date.UTC(+y, +ay - 1, +g, +s - 3, +d) / 1000, aday: [...new Set(oy[x.id].map((z) => z[0]))], dk: Object.fromEntries(oy[x.id]) };
  }
  VERI = L; VERI_T = Date.now();
  return L;
}
