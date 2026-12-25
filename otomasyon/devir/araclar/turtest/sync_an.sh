#!/bin/bash
set -e
S=/home/claude/aktar
rm -rf /home/claude/turtest/site_an/pub /home/claude/turtest/site_an/functions
mkdir -p /home/claude/turtest/site_an/pub
(cd $S && tar --exclude=.git --exclude=.github --exclude=functions --exclude=otomasyon --exclude='__pycache__' -cf - .) | (cd /home/claude/turtest/site_an/pub && tar -xf -)
cp -r $S/functions /home/claude/turtest/site_an/functions
