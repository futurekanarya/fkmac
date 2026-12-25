#!/bin/bash
cd /home/claude/turtest/site_td
while true; do
  timeout 3000 /home/claude/devtest/node_modules/.bin/wrangler pages dev pub --d1 DB --binding HESAP_TEST_ANAHTAR=turtest PANEL_GID=test PANEL_DAL=tema-deneme PANEL_GITHUB=ghs_x PANEL_GITHUB_API=http://127.0.0.1:8899 YONETICI_ANAHTAR=yontest --port 8820 --ip 127.0.0.1 --compatibility-date 2026-10-01 >> /home/claude/turtest/wr_td.log 2>&1
  sleep 1
done
