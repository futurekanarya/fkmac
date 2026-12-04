# Site çevirisi (İngilizce)

`app.js` Türkçe kaynaktır. `app.en.js` bundan üretilir; elle düzenleme.

- Sözlük: `t1.tsv`–`t4.tsv` (Türkçe → en, de, nl, fr). Şimdilik yalnızca İngilizce yayında (karar 4 Aralık 2026); de/nl/fr sütunları hazır.
- Üret: `npm i acorn` sonra `python3 otomasyon/ceviri/build.py <depo klasörü>` (ACORN ortam değişkeni acorn yolunu gösterebilir).
- `fixer.js`: çeviri sürümünde çalışan küçük düzeltici (HTML'deki sabit metinler, Türkçe ekler, sıra düzeltmeleri, veri içindeki birkaç Türkçe ifade).
- `app.js`'in ilk satırı dil yükleyicisidir (`/*FKDIL*/`): seçili dil `fk_dil` İngilizce ise `app.en.js`'i yükler.
- app.js'te metin değişince build.py'yi yeniden çalıştır; sözlükte olmayan yeni metin Türkçe kalır.
