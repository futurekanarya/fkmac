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

## Değişiklik adımları
1. Her yeni oturumda bir kez `bash otomasyon/devir/kur.sh`: `/home/claude/mn` (ana), `/home/claude/td` (test) ve deneme araçları kurulur. Araçların aslı `otomasyon/devir/araclar/` içinde (iki dalda aynı); kalıcı değişiklik orada yapılır, `/home/claude` altındakiler kopyadır.
2. Yeni arayüz metni: `otomasyon/ceviri/t4.tsv` satırı `tr<TAB>en<TAB>∅<TAB>∅<TAB>∅`, sonra `ACORN=/home/claude/devtest/node_modules/acorn python3 otomasyon/ceviri/build.py .` Çevrilmemişler: `REF=HEAD python3 /home/claude/devtest/eksik.py /home/claude/td`
3. Veri değiştiyse `python3 otomasyon/sayfalar.py` ve `python3 otomasyon/dogrula.py`; ardından `rm -f otomasyon/dogrulama.*`
4. Yerel deneme (`/home/claude/turtest`): ana `./sync.sh` + `srv.sh` (8810), test `./yenile_td.sh` + `srv_td.sh` (8820). `python3 ghm.py` sahte GitHub (8899). `PORT=8820 SM=/home/claude/td/sitemap.xml python3 crawl.py tr 440 /tmp/c.json` bütün sayfaları gezer. Oylama denemeleri (hh3, gz1, oy2) yalnızca açık oylama varken çalışır.
5. Yayın: test `/home/claude/devtest/td_yayin.sh "mesaj"`. Ana: `sed 's#home/claude/td#home/claude/mn#' /home/claude/devtest/bust.sh | bash`, commit, `git push github HEAD:main`, Cloudflare kontrolünü bekle.
6. `python3 /home/claude/devtest/veri_kars.py` (mn ya da td içinde): bekleyen otomatik güncellemenin ana siteden farkı.

Story şablonu: `otomasyon/devir/araclar/story/` (kurulumdan sonra `/home/claude/story/`, 1080×1920). `ph/` içine oyuncu fotoğrafları depodaki `photos/` klasöründen konur.

## 26 Aralık 2026 durumu
Yalnızca test sitesinde olanlar (ana siteye geçiş için kullanıcı onayı bekleniyor):
1. Skor şeridi, filtre çubuğu, telefonda alt menü
2. Takımlarım, gelecek maçlar, maç tekrarları (link yoksa görünmez)
3. Gol krallığı yarışında oyuncu seçme
4. Kaleci tabloları
5. Yeni renkler ve geçişler
6. Maç öncesi üç bilgi, kilometre taşları
7. Haftanın özeti
8. Haftanın 11'i (pazar 20.00 – çarşamba 21.00 TSİ; ana sitede en az 5 seçim)
9. Maçın oyuncusu (hesaplı üye, 24 saat; ana sitede en az 5 oy) ve paneldeki Oylar
10. Telefon bildirimleri
Sonra: yalnızca geçenleri gösteren kısa "Yenilikler" turu.

Geçiş: test sitesinin **kodu** alınır; ana sitenin veri dosyaları korunur. Alınmaz: `otomasyon/bildirim-durum.json`, `otomasyon/bildirim-test.*`, `bildirim-test.yml`, `otomasyon/panel/*`. Bildirimler geçerse ana sitedeki `guncelle.yml`e `otomasyon/devir/araclar/guncelle-bildirim.patch` uygulanır ve `otomasyon/bildirim-tetik/` içine bir dosya konur (ilk çalıştırma durumu kurar, bildirim göndermez).

Bilinen eksikler:
- Bildirim: test sitesinde geç kalma `teste_aktar.sh` ile giderildi (26 Aralık); maç başladıktan 6 saat sonra sonuç bildirimi gitmez. Ana sitede aynı iş için yukarıdaki yama gerekir. Panelden girilen ilk 11, yayın ve canlı skor test sitesine kopyalanmaz.
- Denenmeyen: gerçek Safari, gerçek Google girişi.
