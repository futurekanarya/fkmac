// Kariyer yolu düzeltmeleri. Buraya yazdığın her şey TFF'den gelen bilginin (kariyer.js) önüne geçer; otomasyon bu dosyaya dokunmaz.
// Bir oyuncunun kariyer yolunu baştan yaz: tarih (gg.aa.yyyy), kulüp, lisans türü. Sıra önemli değil, site tarihe göre dizer.
//   'Ad Soyad':{L:[['16.09.2019','Galatasaray','Filiz Lisans'],['16.09.2021','Fenerbahçe','Amatör Transfer']]},
// Sadece doğum yılını düzelt:   'Ad Soyad':{y:2010},
// Kariyer yolunu ve doğum yılını tamamen gizle:   'Ad Soyad':null,
// Lisans türüne "Filiz Lisans" yazarsan "Futbola başladı", "Transfer" yazarsan "... altyapısına geçti" diye görünür.
// Ad, sitedeki yazımla birebir aynı olmalı. Her satır virgülle biter; yeni satırı }; satırının hemen üstüne ekle.
const KEK={
};
if(typeof TFFG!=='undefined')for(const n in KEK){const e=KEK[n];if(e===null){delete TFFG[n];continue}const t=TFFG[n]||(TFFG[n]={y:null,L:[]});if(e.y)t.y=e.y;if(Array.isArray(e.L))t.L=e.L}

// Milli takım gol düzeltmeleri. TFF'nin oyuncu sayfasında eksik kalan milli golleri buraya yaz; otomasyon bu dosyaya dokunmaz.
//   'Ad Soyad':{'TFF maç no':['dakika', ...]},   (maç no: sitede milli maçın TFF bağlantısındaki macId)
const MILEK={
'Utku Efe Özkan':{'376891':['13']}, // 31.10.2026 Türkiye 2-3 Ukrayna, kaynak: TFF TamSaha Aralık 2026
};

// Asist kayıtları. TFF verisi gelince maçın golleri yenilenir ve asistler silinir; asistleri buraya yaz, kalıcı olsun.
//   'TFF maç no':{'Golcü':'Asist yapan'}   (aynı oyuncunun birden çok golü varsa: 'Golcü':['1. golün asisti','2. golün asisti'])
const ASEK={
"356198":{"Nazım Demir Akıncı":"Ercan Tuncel","Muhammed Baver Yorulmaz":"Eyüp Çetinkaya"},
"359278":{"Enes Aker":"Umut Kaya","Utku Efe Özkan":"Umut Kaya","Osman Kurumahmut":"Mustafa Osman Saymaz"},
"359308":{"Kerem Güç":"Ayaz Özbuğutu","Ayaz Özbuğutu":"Ahmet Eymen Sert"},
"359311":{"Yunus Emre Alkan":"Muhammet Salih İlbars","Kaan Özacar":"Utku Efe Özkan"},
"359322":{"Deniz Demirci":"Utku Efe Özkan","Muhammet Salih İlbars":"Utku Efe Özkan","Kaan Özacar":"Ayaz Özbuğutu"},
"365192":{"Salih Küçükosmanoğlu":"İnanç Kayihan"},
"356212":{"Muhammed Baver Yorulmaz":"Eyüp Çetinkaya","Uras Gacemer":["","Galip Efe Aydın","Onur Akova"]}
};
