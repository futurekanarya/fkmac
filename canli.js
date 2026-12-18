// Canlı skor (maç sürerken). Maç bitip sonuç girilince bu satıra gerek kalmaz.
// Biçim: 'TFF maç no':{s:[Fenerbahçe golü, rakip golü], g:[['dakika','Golcü','Asist'], ...]},
// Rakip golü için golcü yerine 'rakip' yaz. Asist yoksa boş bırak: ['48','Kerem Güç',''].
// Oyuncu değişikliği: d:[['dakika','Çıkan','Giren'], ...]
// Kart: k:[['dakika','Oyuncu','sarı' ya da 'kırmızı'], ...]  (rakip oyuncuya kartta oyuncu yerine 'rakip')
const CN={
'320413':{s:[3,0], iy:[3,0], g:[['','Baran Yolaçan',''],['','Çağrı Hakan Balta',''],['','Adnan Efe Fettahoğlu','']]},
};
