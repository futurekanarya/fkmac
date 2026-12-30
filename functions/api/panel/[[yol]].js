// FK Maç Merkezi · yönetim paneli API'si (Cloudflare Pages Functions + D1)
// Giriş yalnızca Google ile ve yalnızca PANEL_GID'deki kimlik(ler) için. Kimlik = sha256("fkmac|" + Google sub).
// Değişkenler (Pages → Ayarlar → Değişkenler): PANEL_GID (virgülle birden çok olabilir),
//   PANEL_GITHUB (gizli: yalnızca futurekanarya/fkmac için Contents yazma izni olan GitHub anahtarı),
//   PANEL_DAL (değişikliklerin yazılacağı dal: main ya da tema-deneme).
// Panel yalnızca otomasyon/panel/istek/ altına istek dosyası yazar; dosyaları GitHub Actions (panel.yml) işler.
// Canlı skor D1'deki "canli" tablosunda durur, sitede /api/canli ile anında görünür.

import { site, iptalTablo, macSonuc, haftaSonuc } from "../../_ortak.js";

const GOOGLE_CLIENT_ID_SABIT = "1097890867763-78n1u5369ebec9u1b543g4pq75jptet4.apps.googleusercontent.com";
const PANEL_GUN = 14;
const DEPO = "futurekanarya/fkmac";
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


let semaHazir = false;
async function sema(db) {
  if (semaHazir) return;
  await db.batch([
    db.prepare(`CREATE TABLE IF NOT EXISTS panel_oturum (th TEXT PRIMARY KEY, bitis INTEGER NOT NULL)`),
    db.prepare(`CREATE TABLE IF NOT EXISTS canli (id TEXT PRIMARY KEY, veri TEXT NOT NULL, z INTEGER NOT NULL)`),
    db.prepare(`CREATE TABLE IF NOT EXISTS canli_ana (id TEXT PRIMARY KEY, veri TEXT NOT NULL, z INTEGER NOT NULL)`),
    db.prepare(`CREATE TABLE IF NOT EXISTS panel_log (z INTEGER NOT NULL, tur TEXT NOT NULL, ozet TEXT NOT NULL)`),
  ]);
  semaHazir = true;
}
// Ana site (PANEL_DAL=main) ile test sitesi aynı veritabanını kullanır; canlı skorlar ayrı tablolarda durur.
const tablo = (env) => (env.PANEL_DAL === "main" ? "canli_ana" : "canli");
const yetkili = (env, gid) => String(env.PANEL_GID || "").split(",").map((s) => s.trim().toLowerCase()).filter(Boolean).includes(gid);
async function oturumVar(req, db) {
  const h = req.headers.get("authorization") || "";
  const t = h.startsWith("Bearer ") ? h.slice(7).trim() : "";
  if (!/^[a-f0-9]{64}$/.test(t)) return false;
  return !!(await db.prepare(`SELECT 1 FROM panel_oturum WHERE th=? AND bitis>?`).bind(await sha(t), simdi()).first());
}

// ---- doğrulama ----
const ID = (v) => /^\d{5,8}$/.test(String(v || ""));
const STR = (v, n = 80) => typeof v === "string" && v.length <= n;
const AD = (v) => STR(v, 60) && !/[<>{}\\`$]/.test(v);
const DK = (v) => v === "" || /^\d{1,3}(\+\d{1,2})?$/.test(String(v));
const SAY = (v) => Number.isInteger(v) && v >= 0 && v <= 40;
function olayDogru(g) {
  return Array.isArray(g) && g.length <= 40 && g.every((x) => Array.isArray(x) && x.length >= 2 && x.length <= 4 && DK(x[0]) && x.slice(1).every((y) => y === "" || AD(y)));
}
function canliDogru(v) {
  if (!v || typeof v !== "object") return false;
  if (!Array.isArray(v.s) || v.s.length !== 2 || !v.s.every(SAY)) return false;
  if (v.iy != null && !(Array.isArray(v.iy) && v.iy.length === 2 && v.iy.every(SAY))) return false;
  for (const k of ["g", "d", "k"]) if (v[k] != null && !olayDogru(v[k])) return false;
  if (v.ms != null && v.ms !== 1) return false;
  if (v.y2 != null && v.y2 !== 1) return false;
  for (const k of ["bas", "b2"]) if (v[k] != null && !(Number.isInteger(v[k]) && v[k] > 1.7e12 && v[k] < 2.2e12)) return false;
  return Object.keys(v).every((k) => ["s", "iy", "g", "d", "k", "ms", "y2", "bas", "b2"].includes(k));
}
function dizilisDogru(dz) {
  return Array.isArray(dz) && dz.length >= 2 && dz.length <= 6 && dz.every((r) => Array.isArray(r) && r.length >= 1 && r.length <= 6 && r.every(AD))
    && dz.flat().length <= 11;
}
const MEVKI = ["KL", "DF", "OS", "FV", "AY", ""];
function istekDogru(q) {
  if (q && q.tur === "oyuncu") {
    if (!AD(q.ad) || q.ad.trim().split(/\s+/).length < 2) return "ad";
    if (q.pos != null && !MEVKI.includes(q.pos)) return "mevki";
    if (q.pos2 != null && !MEVKI.includes(q.pos2)) return "mevki2";
    if (q.foto != null && !(typeof q.foto === "string" && q.foto.length < 400000 && /^[A-Za-z0-9+/=]+$/.test(q.foto))) return "foto";
    if (q.fotoSil != null && q.fotoSil !== true) return "foto";
    return "";
  }
  if (!q || typeof q !== "object" || !ID(q.id)) return "id";
  if (q.tur === "ilk11") {
    if (!dizilisDogru(q.dz)) return "dizilis";
    if (q.yd != null && !(Array.isArray(q.yd) && q.yd.length <= 15 && q.yd.every(AD))) return "yedek";
    return "";
  }
  if (q.tur === "detay") {
    if (q.d != null && !/^\d{2}\.\d{2}\.\d{4}$/.test(q.d)) return "tarih";
    if (q.t != null && !/^(\d{2}:\d{2})?$/.test(q.t)) return "saat";
    if (q.kanal != null && !(STR(q.kanal, 40) && !/[<>]/.test(q.kanal))) return "kanal";
    if (q.link != null && !(q.link === "" || (STR(q.link, 300) && /^https:\/\/[^\s<>"']+$/.test(q.link)))) return "link";
    return "";
  }
  if (q.tur === "bitir") {
    if (!canliDogru(q.canli)) return "skor";
    if (q.td != null && !(q.td === "" || AD(q.td))) return "hoca";
    return "";
  }
  if (q.tur === "ilk11sil" || q.tur === "geri") return "";
  return "tur";
}

async function githubYaz(env, yol, icerik, mesaj) {
  const api = env.PANEL_GITHUB_API || "https://api.github.com";
  const dal = env.PANEL_DAL;
  if (!env.PANEL_GITHUB || !dal) throw new Error("github-ayarsiz");
  const b = new TextEncoder().encode(icerik);
  let s = ""; for (const x of b) s += String.fromCharCode(x);
  const r = await fetch(`${api}/repos/${DEPO}/contents/${yol}`, {
    method: "PUT",
    headers: { authorization: "Bearer " + env.PANEL_GITHUB, accept: "application/vnd.github+json", "user-agent": "fkmac-panel", "content-type": "application/json" },
    body: JSON.stringify({ message: mesaj, content: btoa(s), branch: dal }),
  });
  if (!r.ok) throw new Error("github-" + r.status);
}

// Canlı skordaki değişiklik bildirim gerektiriyor mu (gol, başladı, devre, 2. yarı, bitti, kırmızı kart, değişiklik)
function bildirimlik(eski, yeni) {
  const e = eski || {}, y = yeni || {};
  const kir = (v) => (v.k || []).filter((x) => x[2] && x[2] !== "sarı").length;
  return (y.g || []).length > (e.g || []).length || (!!y.bas && !e.bas) || (!!y.iy && !e.iy) || (!!y.y2 && !e.y2) || (!!y.ms && !e.ms) || kir(y) > kir(e) || (y.d || []).length > (e.d || []).length;
}
export async function onRequest({ request, env, params, waitUntil }) {
  const db = env.DB;
  if (!db) return hata("veritabani-yok", 503);
  const yol = (params.yol || []).join("/");
  const m = request.method;
  const og = request.headers.get("origin");
  if (og && og !== new URL(request.url).origin) return hata("koken", 403);
  try {
    await sema(db);
    if (yol === "giris" && m === "POST") {
      const g = await request.json().catch(() => ({}));
      let sub;
      try { sub = await googleDogrula(g.credential, env.GOOGLE_CLIENT_ID || GOOGLE_CLIENT_ID_SABIT); } catch (e) { return hata("google-dogrulanamadi", 401); }
      const gid = await sha("fkmac|" + sub);
      if (!yetkili(env, gid)) return json({ ok: false, hata: "yetki-yok", gid }, 403);
      const t = simdi(), ham = hex(crypto.getRandomValues(new Uint8Array(32)));
      await db.batch([
        db.prepare(`DELETE FROM panel_oturum WHERE bitis<?`).bind(t),
        db.prepare(`INSERT INTO panel_oturum (th,bitis) VALUES (?,?)`).bind(await sha(ham), t + PANEL_GUN * 86400),
      ]);
      return json({ ok: true, token: ham, dal: env.PANEL_DAL || "", github: !!env.PANEL_GITHUB });
    }
    if (!(await oturumVar(request, db))) return hata("oturum-yok", 401);
    if (yol === "ben" && m === "GET") return json({ ok: true, dal: env.PANEL_DAL || "", github: !!env.PANEL_GITHUB });
    if (yol === "cikis" && m === "POST") {
      const t = (request.headers.get("authorization") || "").slice(7).trim();
      await db.prepare(`DELETE FROM panel_oturum WHERE th=?`).bind(await sha(t)).run();
      return json({ ok: true });
    }
    if (yol === "canli" && m === "POST") {
      if (Number(request.headers.get("content-length") || 0) > 20000) return hata("buyuk", 413);
      const q = await request.json().catch(() => null);
      if (!q || !ID(q.id)) return hata("id");
      if (q.veri === null) { await db.prepare(`DELETE FROM ${tablo(env)} WHERE id=?`).bind(String(q.id)).run(); return json({ ok: true }); }
      if (!canliDogru(q.veri)) return hata("gecersiz");
      const onceki = await db.prepare(`SELECT veri FROM ${tablo(env)} WHERE id=?`).bind(String(q.id)).first().catch(() => null);
      let eskiV = null; try { eskiV = onceki ? JSON.parse(onceki.veri) : null; } catch (e) {}
      if (bildirimlik(eskiV, q.veri) && env.PANEL_GITHUB) {
        const is = githubYaz(env, `otomasyon/bildirim-tetik/${Date.now()}-${q.id}.txt`, String(q.id), `Bildirim: canlı ${q.id} [CF-Pages-Skip]`).catch(() => {});
        if (waitUntil) waitUntil(is);
      }
      await db.prepare(`INSERT INTO ${tablo(env)} (id,veri,z) VALUES (?,?,?) ON CONFLICT(id) DO UPDATE SET veri=excluded.veri,z=excluded.z`).bind(String(q.id), JSON.stringify(q.veri), simdi()).run();
      return json({ ok: true });
    }
    // Maçın oyuncusu: kim kime oy verdi (yalnızca yönetici)
    if (yol === "oylar" && m === "GET") {
      const a = site(env);
      await iptalTablo(db, a).run();
      const O = (await db.prepare(`SELECT mid, acilis, kapanis, sonuc, n FROM ${a.ol} ORDER BY acilis DESC LIMIT 60`).all().catch(() => ({}))).results || [];
      const L = (await db.prepare(`SELECT o.mid, o.oyuncu, o.zaman, o.uid, u.ad, u.olus, i.z AS gec FROM ${a.oy} o LEFT JOIN uye u ON u.id=o.uid LEFT JOIN ${a.ip} i ON i.tur='m' AND i.k=o.mid AND i.uid=o.uid ORDER BY o.zaman DESC LIMIT 5000`).all().catch(() => ({}))).results || [];
      const h11 = ((await db.prepare(`SELECT o.h, o.v, o.z, o.uid, u.ad, u.olus, i.z AS gec FROM ${a.h11} o LEFT JOIN uye u ON u.id=o.uid LEFT JOIN ${a.ip} i ON i.tur='h' AND i.k=o.h AND i.uid=o.uid ORDER BY o.h DESC, o.z DESC LIMIT 1500`).all().catch(() => ({}))).results || [])
        .map((x) => ({ h: x.h, v: JSON.parse(x.v), z: x.z, uid: x.uid, ad: x.ad || "", olus: x.olus || 0, gec: x.gec ? 1 : 0 }));
      return json({ ok: true, simdi: simdi(), oylama: O, oylar: L.map((x) => ({ mid: x.mid, o: x.oyuncu, z: x.zaman, uid: x.uid, ad: x.ad || "", olus: x.olus || 0, gec: x.gec ? 1 : 0 })), h11 });
    }
    // Bir oyu geçersiz say (ya da geri al). Kapanmış oylamada sonuç hemen yeniden hesaplanır.
    if (yol === "oy-gecersiz" && m === "POST") {
      const q = await request.json().catch(() => null), a = site(env), t = simdi();
      if (!q || !["m", "h"].includes(q.tur) || typeof q.k !== "string" || !/^[a-z0-9-]{1,20}$/i.test(q.k) || !Number.isSafeInteger(q.uid) || q.uid < 1) return hata("gecersiz");
      const v = await db.prepare(q.tur === "m" ? `SELECT 1 FROM ${a.oy} WHERE mid=? AND uid=?` : `SELECT 1 FROM ${a.h11} WHERE h=? AND uid=?`).bind(q.k, q.uid).first().catch(() => null);
      if (!v) return hata("oy-yok", 404);
      await iptalTablo(db, a).run();
      await db.batch([
        q.gec ? db.prepare(`INSERT OR IGNORE INTO ${a.ip} (tur,k,uid,z) VALUES (?,?,?,?)`).bind(q.tur, q.k, q.uid, t) : db.prepare(`DELETE FROM ${a.ip} WHERE tur=? AND k=? AND uid=?`).bind(q.tur, q.k, q.uid),
        db.prepare(`INSERT INTO panel_log (z,tur,ozet) VALUES (?,?,?)`).bind(t, q.gec ? "oy-gecersiz" : "oy-gerial", `${q.tur} ${q.k} ${q.uid}`),
      ]);
      if (q.tur === "m") {
        const o = await db.prepare(`SELECT kapanis, sonuc FROM ${a.ol} WHERE mid=?`).bind(q.k).first();
        if (o && o.kapanis <= t && o.sonuc != null) { const r = await macSonuc(db, a, q.k); await db.prepare(`UPDATE ${a.ol} SET sonuc=?, n=? WHERE mid=?`).bind(JSON.stringify(r.k), r.n, q.k).run(); }
      } else if (await db.prepare(`SELECT 1 FROM ${a.h11s} WHERE h=?`).bind(q.k).first().catch(() => null)) await haftaSonuc(request, env, db, a, q.k);
      return json({ ok: true });
    }
    if (yol === "istek" && m === "POST") {
      if (Number(request.headers.get("content-length") || 0) > 420000) return hata("buyuk", 413);
      const q = await request.json().catch(() => null);
      const e = istekDogru(q);
      if (e) return hata("gecersiz-" + e);
      const z = Date.now(), ad = `${z}-${hex(crypto.getRandomValues(new Uint8Array(4)))}.json`;
      try { await githubYaz(env, "otomasyon/panel/istek/" + ad, JSON.stringify({ ...q, z }), `Panel isteği: ${q.tur} ${q.id || q.ad} [CF-Pages-Skip]`); }
      catch (err) { return hata(String(err.message || err), 502); }
      await db.prepare(`INSERT INTO panel_log (z,tur,ozet) VALUES (?,?,?)`).bind(simdi(), q.tur, String(q.id || q.ad)).run();
      return json({ ok: true, ad });
    }
    if (yol === "durum" && m === "GET") {
      // işlenmeyi bekleyen istek var mı (GitHub'daki istek klasörü)
      const api = env.PANEL_GITHUB_API || "https://api.github.com";
      if (!env.PANEL_GITHUB || !env.PANEL_DAL) return json({ ok: true, bekleyen: null });
      const r = await fetch(`${api}/repos/${DEPO}/contents/otomasyon/panel/istek?ref=${encodeURIComponent(env.PANEL_DAL)}`, {
        headers: { authorization: "Bearer " + env.PANEL_GITHUB, accept: "application/vnd.github+json", "user-agent": "fkmac-panel" },
      });
      if (r.status === 404) return json({ ok: true, bekleyen: 0 });
      if (!r.ok) return json({ ok: true, bekleyen: null });
      const l = await r.json();
      return json({ ok: true, bekleyen: Array.isArray(l) ? l.filter((x) => x.name.endsWith(".json")).length : 0 });
    }
    return hata("yok", 404);
  } catch (e) {
    return hata("sunucu", 500);
  }
}
