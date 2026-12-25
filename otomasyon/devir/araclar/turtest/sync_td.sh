#!/bin/bash
set -e
S=/home/claude/td
rm -rf /home/claude/turtest/site_td/pub /home/claude/turtest/site_td/functions
mkdir -p /home/claude/turtest/site_td/pub
(cd $S && tar --exclude=.git --exclude=.github --exclude=functions --exclude=otomasyon --exclude='__pycache__' -cf - .) | (cd /home/claude/turtest/site_td/pub && tar -xf -)
cp -r $S/functions /home/claude/turtest/site_td/functions
