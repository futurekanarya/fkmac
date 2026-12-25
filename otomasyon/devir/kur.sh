#!/bin/bash
# Yerel deneme ortamını kurar (Claude Code'da her yeni oturumda bir kez): bash otomasyon/devir/kur.sh
# Betikler /home/claude altındaki sabit yolları kullanır; başka klasör için: KOK=/baska/klasor bash otomasyon/devir/kur.sh
set -e
KOK=${KOK:-/home/claude}; B=$(cd "$(dirname "$0")" && pwd); REPO=${REPO:-https://github.com/futurekanarya/fkmac.git}
mkdir -p "$KOK"; cd "$KOK"
[ -d mn ] || git clone -q -o github -b main "$REPO" mn
cd mn; git fetch -q github '+refs/heads/*:refs/remotes/github/*'
[ -d ../td ] || git worktree add -q -B tema-deneme ../td github/tema-deneme
cd ..; for d in turtest devtest story; do mkdir -p $d; cp -r "$B/araclar/$d/." $d/; done; cp "$B/araclar/guncelle-bildirim.patch" .
[ "$KOK" = /home/claude ] || grep -rl "/home/claude" turtest devtest | xargs sed -i "s#/home/claude#$KOK#g"
mkdir -p turtest/{site,site_td,site_an,rp,p}; chmod +x turtest/*.sh devtest/*.sh
(cd devtest && npm init -y >/dev/null && npm i --silent wrangler@4 acorn)
# bulut ortamında tarayıcı hazır gelir: python paketi oradaki playwright ile aynı sürüm olmalı
PW=$(node -p "require('playwright/package.json').version" 2>/dev/null || true)
[ -n "$PW" ] && pip install -q --break-system-packages "playwright==$PW" 2>/dev/null || python3 -c "import playwright" 2>/dev/null || pip install -q --break-system-packages playwright
python3 -c "from playwright.sync_api import sync_playwright as s
with s() as p: p.chromium.launch().close()" 2>/dev/null || python3 -m playwright install chromium || echo "UYARI: tarayıcı kurulamadı, ekran denemeleri çalışmaz"
echo "Hazır: $KOK/mn (ana site), $KOK/td (test sitesi)"
