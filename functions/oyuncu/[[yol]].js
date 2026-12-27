// FK Maç Merkezi · /oyuncu/<…>/ paylaşım önizlemesi
// Sayfanın kendisi aynı (/oyuncu/index.html, uygulama tarayıcıda çizer). Bu fonksiyon yalnızca başlığı, açıklamayı ve
// önizleme görselini (og:*) o oyuncuya göre değiştirir: WhatsApp, Instagram, X ve Google doğru kartı görür.
// Veri: otomasyon/sayfalar.py'nin ürettiği /paylas.json. Bilinmeyen adres 404 döner (sayfa yine "bulunamadı" der).
const SITE = "https://fkmac.com";
export async function onRequest({ request, env, params }) {
  if (request.method !== "GET" && request.method !== "HEAD") return env.ASSETS.fetch(request);
  const seg = [].concat(params.yol || []).filter(Boolean);
  const url = new URL(request.url);
  if (!seg.length) return Response.redirect(url.origin + "/" + url.search, 301); // boş adres ana sayfanın kopyası olmasın
  if (seg.length > 1) return Response.redirect(url.origin + "/oyuncu/" + seg[0] + "/", 301);
  const key = seg[0].toLowerCase();
  const page = await env.ASSETS.fetch(new URL("/oyuncu/", url));
  if (!page.ok) return page;
  const gecerli = /^[a-z0-9-]{1,80}$/.test(key) && /^[a-z0-9-]+$/.test(key);
  let meta = null;
  if (gecerli) try {
    const r = await env.ASSETS.fetch(new URL("/paylas.json", url));
    if (r.ok) meta = ((await r.json()).p || {})[key] || null;
  } catch (e) { meta = null; }
  const canon = SITE + "/oyuncu/" + key + "/";
  const set = (v) => ({ element(e) { e.setAttribute("content", v); } });
  const res = new HTMLRewriter()
    .on("link[rel=canonical]", { element(e) { e.setAttribute("href", canon); } })
    .on('meta[property="og:url"]', set(canon));
  if (meta) {
    res.on("title", { element(e) { e.setInnerContent(meta.t); } })
      .on('meta[name="description"]', set(meta.d))
      .on('meta[property="og:title"]', set(meta.t.replace(/ \| FK Maç Merkezi$/, "")))
      .on('meta[property="og:description"]', set(meta.d))
      .on('meta[property="og:image"]', set(SITE + meta.i));
    if (meta.j) res.on("script[type=\"application/ld+json\"]", { element(e) { e.after('<script type="application/ld+json">' + JSON.stringify(meta.j).replace(/</g, "\\u003c") + "</script>", { html: true }); } });
  }
  const out = res.transform(page);
  const h = new Headers(out.headers);
  h.set("cache-control", "public, max-age=0, must-revalidate");
  h.delete("etag");
  if (!meta) h.set("x-robots-tag", "noindex");
  return new Response(out.body, { status: meta ? 200 : 404, headers: h });
}
