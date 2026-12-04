/* Oyuncuların Fenerbahçe öncesi ve akademideki yolculuğu.
   [zaman, kulüp (logo için; boş olabilir), açıklama, 1 = kulüp değişikliği].
   Kulüp değişiklikleri otomatik olarak TFF lisans kayıtlarından da gelir (kariyer.js);
   o oyuncuda TFF kaydı varsa 4. alanı 1 olan satırlar gösterilmez, ikisi çakışmaz.
   18 yaş altı oyuncularda yalnızca sportif bilgi. Yeni bilgi eklerken kaynağı "k" alanına yaz. */
const GEC={
"Adnan Efe Fettahoğlu":{k:"TFF lisans geçmişi",L:[
 ["Aralık 2018","1905 Maltepe GSK","Futbola başladı, ilk lisansı",1],
 ["Ekim 2019","Galatasaray","Galatasaray altyapısına geçti",1],
 ["Eylül 2021","Fenerbahçe","Akademimize katıldı",1],
 ["Kasım 2025","Fenerbahçe","İlk profesyonel sözleşmesini imzaladı",1]]},
"Toprak Kök":{k:"TFF lisans geçmişi, fenerbahce.org",L:[
 ["Ekim 2021","Bahçelievler Olimpik SK","Futbola başladı, ilk lisansı",1],
 ["Ekim 2024","Fenerbahçe","Akademimize katıldı",1],
 ["Haziran 2025","Fenerbahçe","U14 takımımızla Türkiye şampiyonu, turnuvanın gol kralı"],
 ["Eylül 2025","","U15 Milli Takımı'yla ilk golü (Belarus 3-2)"]]},
"Sefa Çetinkaya":{k:"TFF lisans geçmişi",L:[
 ["Ekim 2021","Altınordu","Futbola Altınordu'da başladı, ilk lisansı",1],
 ["Şubat 2025","Fenerbahçe","Akademimize katıldı",1],
 ["Kasım 2026","","U16 Milli Takımı'nda ilk 11'de (Ukrayna)"]]},
"Ali Demirbilek":{k:"NTV Spor, The Guardian",L:[
 ["","Antalyaspor","Antalyaspor altyapısında yetişti, Süper Lig'de forma giydi",1],
 ["Şubat 2026","Fenerbahçe","Akademimize katıldı, profesyonel sözleşme imzaladı",1],
 ["Ekim 2026","","The Guardian'ın “Next Generation 2026” listesine girdi"]]},
"Doruk Yazıcı":{k:"fenerbahce.org, ailesi",L:[
 ["","Fenerbahçe","U9'dan beri akademimizde",1],
 ["Eylül 2025","","U15 Milli Takımı'nda ilk 11'de (Belarus 3-2)"],
 ["Ağustos 2026","Fenerbahçe","İlk kez A takım idmanına çıktı"]]}
};
