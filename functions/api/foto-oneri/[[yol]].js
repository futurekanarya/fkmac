// FK Maç Merkezi · oyuncu fotoğrafı önerisi
// POST /api/foto-oneri {oyuncu, foto: "data:image/jpeg;base64,...", izin:true} → D1'e kaydedilir, yayınlanmaz.
// GET  /api/foto-oneri?anahtar=YONETICI_ANAHTAR            → bekleyen öneriler (liste)
// GET  /api/foto-oneri/ID?anahtar=YONETICI_ANAHTAR         → fotoğrafın kendisi
// Onaylanan fotoğrafı siteye FutureKanarya (Claude ile) elle ekler; bu uç hiçbir şeyi otomatik yayınlamaz.
const MAX = 600 * 1024;
const GUNLUK = 25; // bütün oyuncular için günlük üst sınır: form veritabanını dolduramasın
const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });
const sema = (db) => db.prepare(`CREATE TABLE IF NOT EXISTS foto_oneri (id INTEGER PRIMARY KEY AUTOINCREMENT, oyuncu TEXT NOT NULL, tip TEXT NOT NULL, veri BLOB NOT NULL, zaman INTEGER NOT NULL, durum TEXT NOT NULL DEFAULT 'bekliyor')`).run();

// Ad sitedeki bir oyuncunun adı mı? (paylas.json: oyuncu sayfası olan herkes)
async function oyuncumuz(req, env, ad) {
  const r = await env.ASSETS.fetch(new URL("/paylas.json", req.url));
  const p = (await r.json()).p || {};
  return Object.values(p).some((x) => x.j?.[0]?.mainEntity?.name === ad);
}

export async function onRequest({ request, env, params }) {
  const db = env.DB;
  if (!db) return json({ ok: false, hata: "veritabani-yok" }, 503);
  await sema(db);
  const url = new URL(request.url);
  const yol = (params.yol || []).join("/");
  if (request.method === "POST" && !yol) {
    const o = request.headers.get("Origin");
    if (o && new URL(o).host !== url.host) return json({ ok: false, hata: "koken" }, 403);
    if ((+request.headers.get("content-length") || 0) > MAX * 1.4) return json({ ok: false, hata: "buyuk" }, 413);
    let d; try { d = await request.json(); } catch { return json({ ok: false, hata: "json" }, 400); }
    const oyuncu = String(d.oyuncu || "").trim().slice(0, 80);
    const m = String(d.foto || "").match(/^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/);
    if (!oyuncu || !m || d.izin !== true) return json({ ok: false, hata: "eksik" }, 400);
    const bin = Uint8Array.from(atob(m[2]), (c) => c.charCodeAt(0));
    if (bin.length > MAX) return json({ ok: false, hata: "buyuk" }, 413);
    if (!(await oyuncumuz(request, env, oyuncu))) return json({ ok: false, hata: "oyuncu" }, 400);
    // günde aynı oyuncu için en çok 5, toplam en çok GUNLUK öneri
    // sayma ve yazma tek komutta: aynı anda gelen istekler sınırı aşamaz
    const z = Date.now(), dun = z - 864e5;
    const r = await db.prepare(`INSERT INTO foto_oneri (oyuncu,tip,veri,zaman) SELECT ?,?,?,? WHERE (SELECT COUNT(*) FROM foto_oneri WHERE zaman>?)<? AND (SELECT COUNT(*) FROM foto_oneri WHERE zaman>? AND oyuncu=?)<5`)
      .bind(oyuncu, m[1], bin, z, dun, GUNLUK, dun, oyuncu).run();
    if (!r.meta.changes) return json({ ok: false, hata: "cok" }, 429);
    return json({ ok: true, id: r.meta.last_row_id });
  }
  if (request.method === "GET") {
    if (!env.YONETICI_ANAHTAR || url.searchParams.get("anahtar") !== env.YONETICI_ANAHTAR) return json({ ok: false, hata: "yetki" }, 401);
    if (!yol) {
      const L = await db.prepare(`SELECT id,oyuncu,zaman,durum FROM foto_oneri ORDER BY id DESC LIMIT 100`).all();
      return json({ ok: true, oneriler: L.results });
    }
    const f = await db.prepare(`SELECT tip,veri FROM foto_oneri WHERE id=?`).bind(+yol).first();
    if (!f) return json({ ok: false, hata: "yok" }, 404);
    return new Response(f.veri, { headers: { "content-type": f.tip, "cache-control": "no-store" } });
  }
  return json({ ok: false, hata: "yontem" }, 405);
}
