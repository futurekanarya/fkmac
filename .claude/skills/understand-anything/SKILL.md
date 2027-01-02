---
name: understand-anything
description: Kodun etkileşimli haritasını çıkarır, harita üzerinden soru yanıtlar. Yalnızca kullanıcı /understand-anything yazınca.
disable-model-invocation: true
---
# Understand Anything (KnowifyLab, MIT)

Araç depoya konmadı; ilk kullanımda sabit sürümden kurulur, kancaları kurulmaz.

1. `K=$(bash .claude/skills/understand-anything/kur.sh | tail -n 1)`; eklentinin klasörünü verir. `CLAUDE_PLUGIN_ROOT` yerine `$K` kullanılır.
2. İsteğe uyan belgeyi oku ve uygula: `$K/skills/<ad>/SKILL.md`
   - `understand`: haritayı çıkarır (büyük depoda çok limit harcar; önce kapsamı daralt ve kullanıcıya söyle)
   - `understand-chat`, `understand-explain`: haritaya soru, tek dosya ya da işlev açıklaması
   - `understand-dashboard`: haritayı tarayıcıda açar · `understand-diff`: değişikliğin etkisi · `understand-domain`: iş akışları
3. `understand-publish` kullanılmaz (haritayı dışarıdaki bir hizmete yükler). Harita dosyaları depoya eklenmez.
