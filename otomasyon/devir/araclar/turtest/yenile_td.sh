#!/bin/bash
# test sitesinin yerel kopyasını tazeler; işlev dosyası değiştiyse sunucuyu yeniden başlatır
cd /home/claude/turtest; H=$(cat $(find /home/claude/td/functions -name '*.js') | md5sum); ./sync_td.sh
if [ "$H" != "$(cat .hash_td 2>/dev/null)" ]; then echo "$H" > .hash_td; pkill -f "wrangler pages dev pub.*--port 8820" ; sleep 1; pgrep -f srv_td.sh >/dev/null || (setsid nohup ./srv_td.sh >/dev/null 2>&1 &); for i in $(seq 40); do sleep 1; curl -s -o /dev/null http://127.0.0.1:8820/ && break; done; fi
