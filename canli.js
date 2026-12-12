// Canlı skor (maç sürerken). Maç bitip sonuç girilince bu satıra gerek kalmaz.
// Biçim: 'TFF maç no':{s:[Fenerbahçe golü, rakip golü], g:[['dakika','Golcü','Asist'], ...]},
// Rakip golü için golcü yerine 'rakip' yaz. Asist yoksa boş bırak: ['48','Kerem Güç',''].
// Oyuncu değişikliği: d:[['dakika','Çıkan','Giren'], ...]
// Kart: k:[['dakika','Oyuncu','sarı' ya da 'kırmızı'], ...]  (rakip oyuncuya kartta oyuncu yerine 'rakip')
const CN={
'359308':{s:[1,0],g:[['3','Kerem Güç','Ayaz Özbuğutu']],d:[['70','Mustafa Enes Bozabalı','Kaan Özacar'],  ['82','Toprak Kök','Deniz Demirci']],k:[['89','Muhammed Salih İlbars','sarı'], ['90+3','Ayaz Özbuğutu','sarı']]},
};
