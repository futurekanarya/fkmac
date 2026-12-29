#!/bin/bash
# Yayındaki (main) maç verisini ve asistleri test dalına kopyalar, test sitesinde gidecek bildirim varsa göndericiyi başlatır.
# Robotun yazdığı veri diğer iş akışlarını kendiliğinden başlatmaz; "maça 1 saat kala" hatırlatması da buradan yakalanır.
# Veri çalışma klasöründen değil origin/main'den alınır: onay bekleyen değişiklik test sitesine geçmez.
# Çağıranlar: guncelle.yml (her çalışmada) ve panel.yml (main'e panelden kayıt gelince). GH_TOKEN ve actions: write gerekir.
SITE=https://tema-deneme.fkmac.pages.dev
VERI="data.js form.js uyl.js kariyer.js milli.js kariyer-ek.js yayin.js sitemap.xml paylas.json otomasyon/kisi.json otomasyon/og.json img/og"
W=$(mktemp -d)/td
git fetch -q --depth=1 origin main && ANA=$(git rev-parse FETCH_HEAD) || { echo "main alınamadı"; exit 0; }
for i in 1 2 3 4; do
  git fetch -q --depth=1 origin tema-deneme || { echo "test dalı alınamadı"; exit 0; }
  git worktree remove --force "$W" 2>/dev/null; git worktree add -q --detach "$W" FETCH_HEAD || exit 0
  rm -rf "$W/img/og"
  git archive "$ANA" $VERI | tar -x -C "$W" || { echo "veri okunamadı"; exit 0; }
  git -C "$W" add -A -- $VERI
  if git -C "$W" diff --cached --quiet; then echo "test verisi zaten güncel"; break; fi
  git -C "$W" -c user.name=fkmac-bot -c user.email=bildirim@fkmac.com commit -q -m "Otomatik veri (yayınla aynı)"
  git -C "$W" push -q origin HEAD:tema-deneme && { echo "test verisi güncellendi"; break; }
  echo "test dalı değişmiş, yeniden deneniyor"; sleep 3
done
[ -f "$W/.github/workflows/bildirim.yml" ] || exit 0
N=$(cd "$W" && python3 otomasyon/bildirim.py --say --api "$SITE" | tail -1) || N=0
echo "gidecek bildirim: $N"
case "$N" in ''|*[!0-9]*|0) ;; *) gh workflow run bildirim.yml --ref tema-deneme ;; esac
exit 0
