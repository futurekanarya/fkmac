#!/bin/bash
# test sitesini yayınlar: td_yayin.sh "mesaj"
set -e
cd /home/claude/td; bash /home/claude/devtest/bust.sh >/dev/null; node --check app.js; node --check app.en.js; node --check panel/panel.js
git add -A; printf '%s\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\n' "$1" > /tmp/td_m.txt
git commit -q -F /tmp/td_m.txt; timeout 60 git push -q github HEAD:tema-deneme 2>/dev/null || (git pull -q --rebase github tema-deneme && timeout 60 git push -q github HEAD:tema-deneme)
C=$(git rev-parse HEAD); for i in $(seq 14); do sleep 10; R=$(gh api repos/futurekanarya/fkmac/commits/$C/check-runs --jq '.check_runs[]|select(.name|test("Pages"))|.conclusion' 2>/dev/null); [ -n "$R" ] && [ "$R" != "null" ] && break; done; echo "$(git log --oneline -1) → Cloudflare: $R"
