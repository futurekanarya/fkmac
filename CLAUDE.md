# FK Maç Merkezi (fkmac.com) · Claude Code için devir notu

Fenerbahçe akademisinin maç ve oyuncu sitesi (FutureKanarya hayran sayfası). Kullanıcıyla Türkçe, kısa ve sade konuş; çoğu zaman telefondan yazıyor. Saatler Amsterdam, site Türkiye saatiyle.

## Dallar ve yayın
- `main` → https://fkmac.com · `tema-deneme` → https://tema-deneme.fkmac.pages.dev. Her push'u Cloudflare Pages yayınlar. Mesajda `[CF-Pages-Skip]` varsa yayınlamaz.
- Depo **herkese açık**. Anahtar, kişisel bilgi, kullanıcı konuşması yazma.
- Robot iki dala da veri yazar: düzenlemeden önce `git pull --rebase`.
- Veri düzeltmesi iki dala da işlenir. Büyük özellik önce `tema-deneme`ye gider.

## Kurallar
1. Kullanıcı onayı olmadan fkmac.com'a hiçbir şey yayınlanmaz. İstisna: kendisinin istediği küçük değişiklik ve kendisinin verdiği maç verisi; denenip doğrudan yayınlanır.
2. Soru sorduğunda yalnızca cevapla, iş yapma. Onay istersen tek soru sor, mesajın sonunda ayrı paragrafta.
3. Şifre, anahtar, token girme, isteme, saklama. İzin ve şart onaylarını kullanıcı verir. `HESAP_TEST_ANAHTAR` Cloudflare'e asla konmaz (yalnızca yerel deneme).
4. Saha/adres yalnızca TFF maç sayfasından alınır, tahmin yazılmaz. Aileler buna göre yola çıkıyor.
5. Çelişkide Instagram/kullanıcı bilgisi TFF'den önce gelir. Bitmiş maçın golü ya da skoru değişecekse kullanıcıya sor.
6. 18 yaş altı: yalnızca doğum yılı; oyuncu puanı, olumsuz oylama, baskı kuran cümle yok.
7. Oy kartlarında yöneticinin oyları görebildiği yazmaz; gizlilik sayfasında gerekçesiyle yazar. "Oyun gizlidir" gibi yanlış cümle de yazılmaz.
8. Sonuç listesi sade: golcüler maçların altına değil "Haftanın golcüleri"ne.
9. Logo yalnızca FK logosu; Fenerbahçe arması güncel olan.
10. Göstermeden önce hatayı kendin ara: 320, 360, 390, 440, 1280 px; Türkçe ve İngilizce. Neyi denemediğini söyle.
11. İlk 11'de kaleci üstte; `dz` satırları sağdan sola.

## Dosyalar
- `app.js` arayüz; `app.en.js` **üretilir**, elle düzenlenmez. `takip.css`, `tema.css` görünüm.
- `data.js`: `DATA.M` maç, `G` gol, `C` kart, `A` kadro `[maç, oyuncu, no, ilk11, girdi, çıktı, dakika, oynadı]`; `UPS` gelecek maç; `ST` puan durumu. `form.js` haftalık sonuçlar, `uyl.js` Gençlik Ligi, `yayin.js` canlı yayın, `ilk11.js` maç öncesi kadro, `canli.js` canlı skor, `tekrar.js` maç tekrarı linkleri.
- `st: 'Tam'` olan maça otomatik güncelleme bir daha dokunmaz.
- U14 ve U15 maçı 80 dakika, diğerleri 90.
- Gol yenmeyen maç: kaleci tamamını ya da en az 60 dakika oynayıp o sürede gol yemediyse.
- `functions/` Cloudflare işlevleri (hesap, oy, haftanın 11'i, panel, bildirim, canlı). Ana ve test aynı D1 veritabanını paylaşır; ana sitenin tabloları `_ana` ile biter.
- `otomasyon/guncelle.py` TFF güncellemesi (iş akışı `guncelle.yml`), `panel.py` panel istekleri, `bildirim.py` telefon bildirimleri, `dogrula.py` güvenlik denetimi, `sayfalar.py` önizleme görselleri ve site haritası, `teste_aktar.sh` yayındaki veriyi ve asistleri test dalına kopyalar ve bekleyen bildirim varsa göndericiyi başlatır (robot ve panel çağırır).
- TFF'ye bu ortamdan ulaşılamayabilir; veri GitHub Actions'ta çekilir: `gh workflow run guncelle.yml --ref main`.
- node'a büyük metin `-e` ile değil stdin ile verilir (128 KB sınırı).

## Skiller
- `.claude/skills/` (iki dalda aynı), kaynak ve lisanslar `.claude/skills/_lisanslar/OKU.md`. Chrome DevTools sunucusu `.mcp.json` içinde.
- Tasarımda ana araç Impeccable. Hallmark, Unslop, Taste Skill, UI UX Pro Max, frontend-design, 21st ve Astryx yalnızca kullanıcı adıyla isteyince. Çizim (boş ekran, 404) için Hairline; örnek test sitesindeki `saha.js`.
- Kullanıcının önerdiği skill "siteye uymuyor" diye geri çevrilmez: tamamı okunur, denenir, işe yarayan parçaları çıkarılıp önerilir. Gerçekten kullanılamayan kısmı varsa nedeni söylenir.
- Skill önerisi buradaki kurallarla çelişirse buradaki kurallar geçerli. Kendiliğinden çalışan kancaları kurma.

## Limit tasarrufu
- Ucuz modele (haiku) yalnızca sonucu betikle doğrulanabilen işler verilir: sayfa taraması, ekran görüntüsü toplama, uzun dosyada yer arama. Yazma yeri yalnızca geçici klasör. İş bir iki komutla bitiyorsa verilmez, asıl model yapar.
- Ucuz modelin saydıkları ham çıktıyla karşılaştırılır; yorumu kanıt sayılmaz (27 Aralık denemesi: liste ve sayılar eksiksiz, bir yorum yanlıştı). Tarama sürerken site dosyaları değiştirilmez.
- Veri, skor, tasarım kararı, kod, güvenlik, kullanıcıya yazı ve yayın her zaman asıl modelde kalır.

## Deneme sınırı
1. Küçük değişiklikte yalnızca değişen sayfa denenir; Kurallar 10'daki beş ekran boyu ve iki dil geçerli kalır.
2. Bütün site taraması büyük işin sonunda bir kez yapılır; geçen deneme tekrarlanmaz.
3. Giriş, oylama ve maç verisi gibi riskli işlerde deneme sınırı yoktur.
4. Aynı hata üç denemede düzelmezse durulur, bulunanlar kullanıcıya yazılır.
5. Zor hatada önce yalnızca nedeni bulunur, sonra küçük düzeltme yapılır.

## Değişiklik adımları
1. Her yeni oturumda bir kez `bash otomasyon/devir/kur.sh`: `/home/claude/mn` (ana), `/home/claude/td` (test) ve deneme araçları kurulur. Araçların aslı `otomasyon/devir/araclar/` içinde (iki dalda aynı); kalıcı değişiklik orada yapılır, `/home/claude` altındakiler kopyadır.
2. Yeni arayüz metni: `otomasyon/ceviri/t4.tsv` satırı `tr<TAB>en<TAB>∅<TAB>∅<TAB>∅`, sonra `ACORN=/home/claude/devtest/node_modules/acorn python3 otomasyon/ceviri/build.py .` Çevrilmemişler: `REF=HEAD python3 /home/claude/devtest/eksik.py /home/claude/td`
3. Veri değiştiyse `python3 otomasyon/sayfalar.py` ve `python3 otomasyon/dogrula.py`; ardından `rm -f otomasyon/dogrulama.*`
4. Yerel deneme (`/home/claude/turtest`): ana `./sync.sh` + `srv.sh` (8810), test `./yenile_td.sh` + `srv_td.sh` (8820). `python3 ghm.py` sahte GitHub (8899). `PORT=8820 SM=/home/claude/td/sitemap.xml python3 crawl.py tr 440 /tmp/c.json` bütün sayfaları gezer. Oylama denemeleri (hh3, gz1, oy2) yalnızca açık oylama varken çalışır.
5. Yayın: test `/home/claude/devtest/td_yayin.sh "mesaj"`. Ana: `sed 's#home/claude/td#home/claude/mn#' /home/claude/devtest/bust.sh | bash`, commit, `git push github HEAD:main`, Cloudflare kontrolünü bekle.
6. `python3 /home/claude/devtest/veri_kars.py` (mn ya da td içinde): bekleyen otomatik güncellemenin ana siteden farkı.

Story şablonu: `otomasyon/devir/araclar/story/` (kurulumdan sonra `/home/claude/story/`, 1080×1920). `ph/` içine oyuncu fotoğrafları depodaki `photos/` klasöründen konur.

## 30 Aralık 2026 durumu
Büyük güncelleme: test sitesindeki kod ana siteye alındı (skor şeridi, Takımlarım, takvim ve fikstür, gol krallığı yarışı, kaleci tabloları, haftanın özeti, haftanın 11'i, maçın oyuncusu, oyuncu karşılaştırma, telefon bildirimleri, "Yenilikler" penceresi). Ana sitede haftanın 11'i için en az 5 seçim, maçın oyuncusu için en az 5 oy gerekir.

- İki sitenin kodu aynı; fark yalnızca veride ve `functions/` içindeki `PANEL_DAL` ayarında. Hafta hafta sıra, sezon takvimi ve ortak hareket ayarı telefonda da bilgisayarda da açıktır. Deneme turu (`testtur.js`) yalnızca test sitesindedir.
- Testten ana siteye kod alınırken **alınmaz**: ana sitenin veri dosyaları (`data.js`, `form.js`, `uyl.js`, `ilk11.js`, `yayin.js`, `canli.js`), `otomasyon/bildirim-durum.json`, `otomasyon/bildirim-test.*`, `bildirim-test.yml`, `otomasyon/bildirim-tetik/`, `otomasyon/panel/*`, `testtur.js`.
- Alt sayfaların (`u17/`, `mac/`, `oyuncu/`, `sss/`…) kabuğu `index.html` ile aynı `<style>` bölümünü taşır. `index.html` değişirse hepsine işlenir.
- Bildirim aboneleri iki sitede ayrı tablodadır (`bildirim`, `bildirim_ana`). Cihaz aboneliğini haftada bir kendisi yeniler (`bilEsle`).
- `otomasyon/bildirim-tetik/` içine dosya koymak göndericiyi başlatır; ilk çalıştırma yalnızca durumu kurar.

Bilinen eksikler:
- Maç başladıktan 6 saat sonra sonuç bildirimi gitmez. Panelden girilen ilk 11, yayın ve canlı skor test sitesine kopyalanmaz. "1 saat kala" hatırlatması, o sırada siteyi açan biri ya da çalışan bir güncelleme olmasına bağlı.
- Denenmeyen: gerçek Safari, gerçek Google girişi, çok sayıda kişinin aynı anda kullanması.
