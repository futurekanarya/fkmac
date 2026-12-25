#!/bin/bash
set -e
S=/home/claude/mn
rm -rf /home/claude/turtest/site/pub /home/claude/turtest/site/functions
mkdir -p /home/claude/turtest/site/pub
(cd $S && tar --exclude=.git --exclude=.github --exclude=functions --exclude=otomasyon --exclude='__pycache__' -cf - .) | (cd /home/claude/turtest/site/pub && tar -xf -)
cp -r $S/functions /home/claude/turtest/site/functions
