// Bildirim göndericisini uyandırır: dala küçük bir tetik dosyası yazılır, GitHub Actions (bildirim) onu görünce çalışır.
// Rota değildir; api/canli ve api/oy kullanır.
const DEPO = "futurekanarya/fkmac";
export async function tetikle(env, ad) {
  if (!env.PANEL_GITHUB || !env.PANEL_DAL) return false;
  const temiz = String(ad).replace(/[^\w-]/g, "").slice(0, 60);
  const r = await fetch(`${env.PANEL_GITHUB_API || "https://api.github.com"}/repos/${DEPO}/contents/otomasyon/bildirim-tetik/${Date.now()}-${temiz}.txt`, {
    method: "PUT",
    headers: { authorization: "Bearer " + env.PANEL_GITHUB, accept: "application/vnd.github+json", "user-agent": "fkmac-panel", "content-type": "application/json" },
    body: JSON.stringify({ message: `Bildirim: ${temiz} [CF-Pages-Skip]`, content: btoa(temiz), branch: env.PANEL_DAL }),
  });
  return r.ok;
}
