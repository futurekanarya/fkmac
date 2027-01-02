#!/bin/bash
# Understand Anything'i sabit sürümden kurar (MIT). Kancaları kurmaz. Çıktı: eklentinin klasörü.
set -e
SURUM=c52a8315e7e6df3c56cac6313a3d3dd9cbd7900a
K="${UA_KLASOR:-$HOME/understand-anything}"
if [ "$(git -C "$K" rev-parse HEAD 2>/dev/null)" != "$SURUM" ]; then
  [ -e "$K" ] && { echo "$K dolu ve beklenen sürüm değil; önce bak" >&2; exit 1; }
  git init -q "$K"; git -C "$K" fetch -q --depth 1 https://github.com/KnowifyLab/Understand-Anything "$SURUM"; git -C "$K" checkout -q FETCH_HEAD
fi
cd "$K"
P=understand-anything-plugin
if ! node $P/scripts/check-core-build.mjs >/dev/null 2>&1; then
  npx -y pnpm@10 install --frozen-lockfile --ignore-scripts >&2
  npx -y pnpm@10 --filter @understand-anything/core build >&2
  node $P/scripts/check-core-build.mjs >&2
fi
cd $P
pwd
