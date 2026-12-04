// app.js içindeki çevrilecek metin parçalarını (string ve template parçaları) çıkarır
const fs=require('fs'),acorn=require(process.env.ACORN||'acorn');
const src=fs.readFileSync(process.argv[2]||'/home/claude/td/app.js','utf8');
const ast=acorn.parse(src,{ecmaVersion:2023,ranges:true});
const out=[];
const TR0=/[çğıöşüÇĞİÖŞÜ]|\b(ve|bir|maç|gol|hafta|için|sayfa|oyuncu|takım|Geri|Kapat|Ara|Ekle|yok|var|dk|Lig|Kadro|Form|Hakem|Kaynak|Saha|Defans|Forvet|Kaleci|Orta|Paylaş|Takip|Galibiyet|Beraberlik|Takvim|Gönder|tamam|Tümü|Puan|Averaj|Son|İlk|Yedek|Yeni|Giriş|Çıkış|Gizlilik|Hesap)\b/i;
const strip=v=>v.replace(/<[^>]*>/g,' ').replace(/&[a-z]+;/g,' ');
const TR={test:v=>{const t=strip(v);if(TR0.test(t))return true;if(!/[A-Za-z]{2}/.test(t))return false;
  if(/^[a-z0-9_\-.#:\[\]=">\s,'()*^$|\\\/+?{}@!&;%]*$/.test(t)&&!/\s[a-z]{2,}\s/.test(' '+t+' '))return false; // küçük harf tek kelime/kod
  if(/^(https?:|\/|mailto:|data:|#|\.|[a-z]+\/)/.test(t.trim()))return false;
  return /[A-ZÇĞİÖŞÜ][a-zçğıöşü]|\s[a-zçğıöşü]{2,}/.test(t)}};
const CODE=/^[\w.#:\-\[\]=">\s,'()*^$|\\\/+?{}]*$/;
function walk(n,parent,key){if(!n||typeof n.type!=='string')return;
  if(n.type==='Literal'&&typeof n.value==='string'){const v=n.value;
    if(TR.test(v)&&!(parent&&parent.type==='Property'&&key==='key'))out.push({k:'s',s:n.start,e:n.end,v,q:src[n.start]});}
  if(n.type==='TemplateElement'){const v=n.value.cooked;if(v&&TR.test(v.replace(/<[^>]*>/g,' ')))out.push({k:'t',s:n.start,e:n.end,v:n.value.raw});}
  for(const k in n){if(k==='range')continue;const c=n[k];if(Array.isArray(c))c.forEach(x=>walk(x,n,k));else if(c&&typeof c.type==='string')walk(c,n,k)}}
walk(ast);
out.sort((a,b)=>a.s-b.s);
fs.writeFileSync(process.argv[3]||'/home/claude/devtest/i18n/segs.json',JSON.stringify(out,null,0));
const u=new Set(out.map(o=>o.v));console.log(out.length,u.size,[...u].reduce((a,b)=>a+b.length,0));
