// FK Maç Merkezi · canlı skor (herkese açık, yalnızca okuma). Panel D1'deki "canli" tablosuna yazar.
// Yan iş: maça yaklaşık 1 saat kala bildirim göndericisini bir kez uyandırır (GitHub'ın zamanlayıcısı gecikebildiği için).
import { tetikle } from "../../_tetik.js";

const ana = (env) => env.PANEL_DAL === "main";

let UPV = null, UPT = 0, SON = 0;
async function yaklasan(req, env) {
  if (!UPV || Date.now() - UPT > 5 * 60e3) {
    const s = await (await env.ASSETS.fetch(new URL("/data.js", req.url))).text();
    const m = s.match(/const UP=([\s\S]*?);\nconst /);
    UPV = (m ? JSON.parse(m[1]) : []).filter((u) => u.id && u.d && u.t).map((u) => {
      const [g, a, y] = u.d.split("."), [sa, d] = u.t.split(":");
      return { id: String(u.id), z: Date.UTC(+y, +a - 1, +g, +sa - 3, +d) };
    });
    UPT = Date.now();
  }
  return UPV;
}
async function hatirlat(req, env) {
  if (!env.PANEL_GITHUB || Date.now() - SON < 60e3) return;
  SON = Date.now();
  const L = (await yaklasan(req, env)).filter((u) => { const k = (u.z - Date.now()) / 60e3; return k >= 15 && k <= 62; });
  if (!L.length) return;
  const T = ana(env) ? "tetik_ana" : "tetik";
  await env.DB.prepare(`CREATE TABLE IF NOT EXISTS ${T} (k TEXT PRIMARY KEY, z INTEGER NOT NULL)`).run();
  for (const u of L) {
    const r = await env.DB.prepare(`INSERT OR IGNORE INTO ${T} (k, z) VALUES (?, ?)`).bind(`saat-${u.id}-${u.z}`, Math.floor(Date.now() / 1000)).run();
    if (!r.meta || !r.meta.changes) continue;
    // GitHub cevap vermezse işaret silinir: bir sonraki ziyarette yeniden denenir
    if (!(await tetikle(env, "saat-" + u.id).catch(() => false))) await env.DB.prepare(`DELETE FROM ${T} WHERE k=?`).bind(`saat-${u.id}-${u.z}`).run();
  }
}

export async function onRequest({ request, env, waitUntil }) {
  if (request.method !== "GET") return new Response("method", { status: 405 });
  const h = { "content-type": "application/json; charset=utf-8", "cache-control": "public, max-age=10" };
  if (!env.DB) return new Response("{}", { headers: h });
  if (waitUntil) waitUntil(hatirlat(request, env).catch(() => {}));
  try {
    const r = await env.DB.prepare(`SELECT id,veri FROM ${ana(env) ? "canli_ana" : "canli"} WHERE z>?`).bind(Math.floor(Date.now() / 1000) - 36 * 3600).all();
    const o = {};
    for (const x of r.results || []) { try { o[x.id] = JSON.parse(x.veri); } catch (e) {} }
    return new Response(JSON.stringify(o), { headers: h });
  } catch (e) {
    return new Response("{}", { headers: h });
  }
}
