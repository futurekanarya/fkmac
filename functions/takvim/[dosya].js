// FK Maç Merkezi · takvim aboneliği (.ics)
// /takvim/u16.ics → U16 maçları · /takvim/takip.ics?t=U16,U17 → seçilen takımlar · /takvim/hepsi.ics → bütün akademi
// Veri: aynı sitedeki data.js (UP: gelecek maçlar, DATA.M: oynananlar) ve uyl.js (UEFA gelecek maçları).
const CATS = ["U19", "U17", "U16", "U15", "U14"];
const LIG = { U19: "U19 PAF Ligi", U17: "U17 Gelişim Ligi", U16: "U16 Gelişim Ligi", U15: "U15 Gelişim Ligi", U14: "U14 Gelişim Ligi" };

const pick = (src, name) => {
  const m = src.match(new RegExp("const " + name + "=([\\s\\S]*?);\\nconst ")) || src.match(new RegExp("const " + name + "=([\\s\\S]*?);\\s*$"));
  return m ? m[1] : null;
};
const ist = (d, t) => { const [a, b, c] = d.split("."); const [h, mi] = (t || "12:00").split(":"); return new Date(Date.UTC(+c, +b - 1, +a, +h - 3, +mi)); };
const T = (x) => x.toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "");
const G = (u, n) => new Date(ist(u.d, "12:00").getTime() + n * 864e5).toISOString().slice(0, 10).replace(/-/g, "");
const E = (s) => String(s).replace(/([,;\\])/g, "\\$1");

// Haritanın TFF adıyla bulamadığı sahalar: elle doğrulanan yer (app.js YER ile aynı)
const YER = [{ b: "Ekrem Karaberbero", ad: "Ekrem Karaberberoğlu Altyapı Tesisleri, Serdivan, Sakarya" }];

function ev(u, now) {
  const s = ist(u.d, u.t), e = new Date(s.getTime() + ((u.c === "U14" || u.c === "U15") && !u.uyl ? 100 : 110) * 60000);
  const h = u.h ? "Fenerbahçe" : u.o, a = u.h ? u.o : "Fenerbahçe";
  const tv = u.v || "", v = YER.find((y) => tv.startsWith(y.b))?.ad || tv; // yalnızca TFF'den okunan saha; tahmin yok
  const sc = u.fb != null ? ` (${u.h ? u.fb + "-" + u.op : u.op + "-" + u.fb})` : "";
  return [
    "BEGIN:VEVENT",
    `UID:${String(u.id || u.c + u.d + u.o).replace(/[^\w]/g, "")}@fkmac.com`,
    `DTSTAMP:${T(now)}`, ...(u.t ? [`DTSTART:${T(s)}`, `DTEND:${T(e)}`] : [`DTSTART;VALUE=DATE:${G(u, 0)}`, `DTEND;VALUE=DATE:${G(u, 1)}`]), // saat belli değilse bütün gün
    `SUMMARY:${E(u.c + " · " + h + " – " + a + sc)}`,
    v ? `LOCATION:${E(v)}` : "",
    `DESCRIPTION:${E((u.uyl ? "UEFA Gençlik Ligi" : LIG[u.c]) + " · FK Maç Merkezi · fkmac.com")}`,
    u.fb == null && u.t ? "BEGIN:VALARM\r\nTRIGGER:-PT2H\r\nACTION:DISPLAY\r\nDESCRIPTION:Maç 2 saat sonra\r\nEND:VALARM" : "",
    "END:VEVENT",
  ].filter(Boolean).join("\r\n");
}

export async function onRequestGet({ request, params }) {
  const url = new URL(request.url);
  const name = String(params.dosya || "").toLowerCase().replace(/\.ics$/, "");
  let cats;
  if (name === "takip") cats = (url.searchParams.get("t") || "").toUpperCase().split(",").filter((c) => CATS.includes(c));
  else if (name === "hepsi") cats = CATS;
  else cats = CATS.includes(name.toUpperCase()) ? [name.toUpperCase()] : [];
  if (!cats.length) return new Response("Takvim bulunamadı", { status: 404 });

  const [dRes, uRes] = await Promise.all([fetch(new URL("/data.js", url)), fetch(new URL("/uyl.js", url))]);
  const dsrc = await dRes.text();
  let UP = [], MM = [];
  try { UP = JSON.parse(pick(dsrc, "UP") || "[]"); } catch {}
  try { MM = (JSON.parse(pick(dsrc, "DATA") || "{}").M || []); } catch {}
  let UYLUP = [];
  if (cats.includes("U19")) {
    try { const us = await uRes.text(); const m = us.match(/UP:(\[[\s\S]*?\])\s*,\s*ST:/); if (m) UYLUP = JSON.parse(m[1]).map((u) => ({ ...u, c: "U19", uyl: 1 })); } catch {}
  }
  const cut = Date.now() - 45 * 864e5; // son 45 günün sonuçları da görünsün
  const L = [
    ...MM.filter((m) => cats.includes(m.c) && ist(m.d, m.t).getTime() > cut),
    ...UP.filter((u) => cats.includes(u.c) && !u.uz), // uz: tarihi değişebilecek uzak maç, aboneliğe girmez
    ...UYLUP,
  ];
  const now = new Date();
  const body = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//FK Mac Merkezi//TR", "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
    `X-WR-CALNAME:${E("FK Maç Merkezi · " + cats.join(", "))}`, "X-WR-TIMEZONE:Europe/Istanbul", "REFRESH-INTERVAL;VALUE=DURATION:PT6H",
    ...L.map((u) => ev(u, now)), "END:VCALENDAR"].join("\r\n");
  return new Response(body, { headers: { "content-type": "text/calendar; charset=utf-8", "cache-control": "public, max-age=3600", "content-disposition": `inline; filename="fkmac-${name}.ics"` } });
}
