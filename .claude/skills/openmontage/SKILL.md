---
name: openmontage
description: Yazıdan, kayıttan ya da örnek videodan video üretim hattı. Yalnızca kullanıcı /openmontage yazınca.
disable-model-invocation: true
---
# OpenMontage (AGPL-3.0)

Lisansı ve boyutu yüzünden depoya konmadı; ilk kullanımda sabit sürümden depo dışına kurulur. Dosyaları site koduna kopyalanmaz.

1. `K=$(bash .claude/skills/openmontage/kur.sh | tail -n 1)`; Python ortamı `$K/.venv/bin/python`.
2. `$K/AGENT_GUIDE.md` dosyasını oku, isteğe uyan hattı seç: `$K/pipeline_defs/`.
3. Yalnızca anahtarsız, yerel araçlar (Remotion, HyperFrames, ffmpeg). Ücretli ya da anahtar isteyen hizmet kullanılmaz, anahtar istenmez.
4. FutureKanarya kuralları önce gelir: yapay seslendirme ve sentez ses yok, az yazı çok görsel, yalnızca FK logosu, oyuncu yüzü değiştirilmez (`faceswap`, avatar yok).
