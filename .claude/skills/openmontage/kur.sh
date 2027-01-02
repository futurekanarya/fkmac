#!/bin/bash
# OpenMontage'ı sabit sürümden depo dışına kurar (AGPL-3.0, site koduna karışmaz). Çıktı: klasörü.
set -e
SURUM=cdf36a075870201b164c1d865c00dbf7243c9ac0
K="${OM_KLASOR:-$HOME/openmontage}"
if [ "$(git -C "$K" rev-parse HEAD 2>/dev/null)" != "$SURUM" ]; then
  [ -e "$K" ] && { echo "$K dolu ve beklenen sürüm değil; önce bak" >&2; exit 1; }
  git init -q "$K"; git -C "$K" fetch -q --depth 1 https://github.com/OpenMontageInc/OpenMontage "$SURUM"; GIT_LFS_SKIP_SMUDGE=1 git -C "$K" checkout -q FETCH_HEAD
fi
cd "$K"
[ -x .venv/bin/python ] || python3 -m venv .venv
.venv/bin/python -c "import yaml,pydantic,jsonschema,PIL,numpy" 2>/dev/null || .venv/bin/pip install -q -r requirements.txt >&2
pwd
