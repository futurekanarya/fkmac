// FK Maç Merkezi · hesap API'si (Cloudflare Pages Functions + D1)
// Giriş yalnızca Google ile. Google'dan gelen e-posta, ad ve fotoğraf SAKLANMAZ:
// veritabanında sadece Google kimliğinin özeti (SHA-256), kullanıcının seçtiği ad, takip listesi
// ve kullanıcı kendisi yüklerse küçültülmüş profil fotoğrafı (en çok 48 KB, WebP/JPEG) durur.
// Bağlama: D1 veritabanı "DB" adıyla (Pages → Ayarlar → Bağlamalar).
// Değişken: GOOGLE_CLIENT_ID (Pages → Ayarlar → Değişkenler) ya da aşağıdaki sabit.

const GOOGLE_CLIENT_ID_SABIT = "1097890867763-78n1u5369ebec9u1b543g4pq75jptet4.apps.googleusercontent.com";
const OTURUM_GUN = 180;

const json = (o, s = 200) => new Response(JSON.stringify(o), {
  status: s,
  headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
});
const hata = (kod, s = 400) => json({ ok: false, hata: kod }, s);
const enc = new TextEncoder();
const b64u = (s) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((s.length + 3) % 4)), (c) => c.charCodeAt(0));
const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
const sha = async (s) => hex(await crypto.subtle.digest("SHA-256", enc.encode(s)));
const simdi = () => Math.floor(Date.now() / 1000);

let semaHazir = false;
async function sema(db) {
  if (semaHazir) return;
  await db.batch([
    db.prepare(`CREATE TABLE IF NOT EXISTS uye (id INTEGER PRIMARY KEY AUTOINCREMENT, gid TEXT UNIQUE NOT NULL, ad TEXT UNIQUE COLLATE NOCASE, takip TEXT NOT NULL DEFAULT '{"p":[],"t":[],"l":[]}', olus INTEGER NOT NULL, son INTEGER NOT NULL)`),
    db.prepare(`CREATE TABLE IF NOT EXISTS oturum (th TEXT PRIMARY KEY, uid INTEGER NOT NULL, bitis INTEGER NOT NULL)`),
    db.prepare(`CREATE INDEX IF NOT EXISTS oturum_uid ON oturum(uid)`),
    db.prepare(`CREATE TABLE IF NOT EXISTS foto (uid INTEGER PRIMARY KEY, tip TEXT NOT NULL, veri BLOB NOT NULL, zaman INTEGER NOT NULL)`),
  ]);
  semaHazir = true;
}

// Google anahtarları (önbellekli)
let JWKS = null, JWKS_T = 0;
async function anahtarlar() {
  if (JWKS && Date.now() - JWKS_T < 3600e3) return JWKS;
  const r = await fetch("https://www.googleapis.com/oauth2/v3/certs", { cf: { cacheTtl: 3600 } });
  if (!r.ok) throw new Error("jwks");
  JWKS = (await r.json()).keys; JWKS_T = Date.now();
  return JWKS;
}
async function googleDogrula(token, clientId) {
  const p = String(token || "").split(".");
  if (p.length !== 3) throw new Error("bicim");
  const bas = JSON.parse(new TextDecoder().decode(b64u(p[0])));
  const yuk = JSON.parse(new TextDecoder().decode(b64u(p[1])));
  if (bas.alg !== "RS256") throw new Error("alg");
  const k = (await anahtarlar()).find((x) => x.kid === bas.kid);
  if (!k) throw new Error("kid");
  const key = await crypto.subtle.importKey("jwk", k, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
  const ok = await crypto.subtle.verify("RSASSA-PKCS1-v1_5", key, b64u(p[2]), enc.encode(p[0] + "." + p[1]));
  if (!ok) throw new Error("imza");
  if (yuk.aud !== clientId) throw new Error("aud");
  if (yuk.iss !== "accounts.google.com" && yuk.iss !== "https://accounts.google.com") throw new Error("iss");
  if (!(yuk.exp > simdi())) throw new Error("exp");
  if (!yuk.sub) throw new Error("sub");
  return yuk.sub; // sadece kimlik numarası kullanılır
}

async function kimOturum(req, db) {
  const h = req.headers.get("authorization") || "";
  const t = h.startsWith("Bearer ") ? h.slice(7).trim() : "";
  if (!/^[a-f0-9]{64}$/.test(t)) return null;
  const r = await db.prepare(`SELECT u.id,u.ad,u.takip,o.th FROM oturum o JOIN uye u ON u.id=o.uid WHERE o.th=? AND o.bitis>?`).bind(await sha(t), simdi()).first();
  return r || null;
}
const temizTakip = (v) => {
  const o = { p: [], t: [], l: [] };
  const CATS = ["U19", "U17", "U16", "U15", "U14"];
  if (v && typeof v === "object") {
    o.p = [...new Set((Array.isArray(v.p) ? v.p : []).map((x) => String(x).slice(0, 60)))].slice(0, 100);
    o.t = [...new Set((Array.isArray(v.t) ? v.t : []).filter((x) => CATS.includes(x)))];
    o.l = [...new Set((Array.isArray(v.l) ? v.l : []).filter((x) => CATS.includes(x) || x === "UYL"))];
  }
  return o;
};
const FOTO_MAX = 48 * 1024;
function fotoTipi(b) {
  if (b.length > 12 && b[0] === 0x52 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x46 && b[8] === 0x57 && b[9] === 0x45 && b[10] === 0x42 && b[11] === 0x50) return "image/webp";
  if (b.length > 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "image/jpeg";
  return null;
}
function b64(buf) {
  const b = new Uint8Array(buf); let s = "";
  for (let i = 0; i < b.length; i += 0x8000) s += String.fromCharCode.apply(null, b.subarray(i, i + 0x8000));
  return btoa(s);
}
async function fotoAl(db, uid) {
  const f = await db.prepare(`SELECT tip,veri FROM foto WHERE uid=?`).bind(uid).first();
  return f ? `data:${f.tip};base64,${b64(f.veri)}` : null;
}
const uyeCikti = (u, foto = null) => ({ ad: u.ad || null, takip: JSON.parse(u.takip || "{}"), foto });
const adGecerli = (a) => /^[\p{L}\p{N}_.\-]{3,20}$/u.test(a);

export async function onRequest({ request, env, params }) {
  const db = env.DB;
  if (!db) return hata("veritabani-yok", 503);
  const yol = (params.yol || []).join("/");
  const m = request.method;
  // Aynı kökenden gelmeyen tarayıcı isteklerini reddet
  const og = request.headers.get("origin");
  if (og && og !== new URL(request.url).origin) return hata("koken", 403);
  try {
    await sema(db);
    if (yol === "giris" && m === "POST") {
      const clientId = env.GOOGLE_CLIENT_ID || GOOGLE_CLIENT_ID_SABIT;
      if (!clientId) return hata("google-ayarsiz", 503);
      const g = await request.json().catch(() => ({}));
      let sub;
      if (env.HESAP_TEST_ANAHTAR && g.test === env.HESAP_TEST_ANAHTAR && g.sub) sub = String(g.sub); // sadece yerel test
      else try { sub = await googleDogrula(g.credential, clientId); } catch (e) { return hata("google-dogrulanamadi", 401); }
      const gid = await sha("fkmac|" + sub);
      const t = simdi();
      await db.prepare(`INSERT INTO uye (gid,olus,son) VALUES (?,?,?) ON CONFLICT(gid) DO UPDATE SET son=excluded.son`).bind(gid, t, t).run();
      const u = await db.prepare(`SELECT id,ad,takip FROM uye WHERE gid=?`).bind(gid).first();
      // Cihazdaki takipleri hesaba ekle (birleşim)
      if (g.takip) {
        const a = JSON.parse(u.takip || "{}"), b = temizTakip(g.takip);
        const birlesik = temizTakip({ p: [...(a.p || []), ...b.p], t: [...(a.t || []), ...b.t], l: [...(a.l || []), ...b.l] });
        u.takip = JSON.stringify(birlesik);
        await db.prepare(`UPDATE uye SET takip=? WHERE id=?`).bind(u.takip, u.id).run();
      }
      const ham = hex(crypto.getRandomValues(new Uint8Array(32)));
      await db.batch([
        db.prepare(`DELETE FROM oturum WHERE bitis<?`).bind(t),
        db.prepare(`INSERT INTO oturum (th,uid,bitis) VALUES (?,?,?)`).bind(await sha(ham), u.id, t + OTURUM_GUN * 86400),
      ]);
      return json({ ok: true, token: ham, uye: uyeCikti(u, await fotoAl(db, u.id)), yeni: !u.ad });
    }
    const u = await kimOturum(request, db);
    if (!u) return hata("oturum-yok", 401);
    if (yol === "ben" && m === "GET") return json({ ok: true, uye: uyeCikti(u, await fotoAl(db, u.id)) });
    if (yol === "foto" && m === "PUT") {
      const uz = Number(request.headers.get("content-length") || 0);
      if (uz > FOTO_MAX) return hata("foto-buyuk", 413);
      const b = new Uint8Array(await request.arrayBuffer());
      if (!b.length || b.length > FOTO_MAX) return hata("foto-buyuk", 413);
      const tip = fotoTipi(b);
      if (!tip) return hata("foto-gecersiz");
      await db.prepare(`INSERT INTO foto (uid,tip,veri,zaman) VALUES (?,?,?,?) ON CONFLICT(uid) DO UPDATE SET tip=excluded.tip,veri=excluded.veri,zaman=excluded.zaman`).bind(u.id, tip, b, simdi()).run();
      return json({ ok: true, foto: `data:${tip};base64,${b64(b)}` });
    }
    if (yol === "foto" && m === "DELETE") {
      await db.prepare(`DELETE FROM foto WHERE uid=?`).bind(u.id).run();
      return json({ ok: true });
    }
    if (yol === "takip" && m === "PUT") {
      const b = temizTakip(await request.json().catch(() => ({})));
      await db.prepare(`UPDATE uye SET takip=?,son=? WHERE id=?`).bind(JSON.stringify(b), simdi(), u.id).run();
      return json({ ok: true, takip: b });
    }
    if (yol === "profil" && m === "PUT") {
      const b = await request.json().catch(() => ({}));
      const ad = String(b.ad || "").trim();
      if (!adGecerli(ad)) return hata("ad-gecersiz");
      const var_ = await db.prepare(`SELECT id FROM uye WHERE ad=? COLLATE NOCASE AND id<>?`).bind(ad, u.id).first();
      if (var_) return hata("ad-alinmis", 409);
      try { await db.prepare(`UPDATE uye SET ad=? WHERE id=?`).bind(ad, u.id).run(); }
      catch (e) { if (/UNIQUE/i.test(String(e))) return hata("ad-alinmis", 409); throw e; } // iki kişi aynı anda aynı adı aldı
      return json({ ok: true, ad });
    }
    if (yol === "cikis" && m === "POST") {
      await db.prepare(`DELETE FROM oturum WHERE th=?`).bind(u.th).run();
      return json({ ok: true });
    }
    if (yol === "" && m === "DELETE") {
      await db.batch([
        db.prepare(`DELETE FROM oturum WHERE uid=?`).bind(u.id),
        db.prepare(`DELETE FROM foto WHERE uid=?`).bind(u.id),
        db.prepare(`DELETE FROM uye WHERE id=?`).bind(u.id),
      ]);
      return json({ ok: true });
    }
    return hata("bulunamadi", 404);
  } catch (e) {
    console.error("hesap", String(e && e.stack || e));
    return hata("sunucu", 500);
  }
}
