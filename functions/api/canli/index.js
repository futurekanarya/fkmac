// FK Maç Merkezi · canlı skor (herkese açık, yalnızca okuma). Panel D1'deki "canli" tablosuna yazar.
export async function onRequest({ request, env }) {
  if (request.method !== "GET") return new Response("method", { status: 405 });
  const h = { "content-type": "application/json; charset=utf-8", "cache-control": "public, max-age=10" };
  if (!env.DB) return new Response("{}", { headers: h });
  try {
    const r = await env.DB.prepare(`SELECT id,veri FROM ${env.PANEL_DAL === "main" ? "canli_ana" : "canli"} WHERE z>?`).bind(Math.floor(Date.now() / 1000) - 36 * 3600).all();
    const o = {};
    for (const x of r.results || []) { try { o[x.id] = JSON.parse(x.veri); } catch (e) {} }
    return new Response(JSON.stringify(o), { headers: h });
  } catch (e) {
    return new Response("{}", { headers: h });
  }
}
