{
const CATS=['U19','U17','U16','U15','U14'];
const LIG={U19:'U19 PAF Ligi',U17:'U17 Gelişim Ligi · 1. Grup',U16:'U16 Gelişim Ligi · 1. Grup',U15:'U15 Gelişim Ligi · 1. Grup',U14:'U14 Gelişim Ligi · 1. Grup'};
const TD0={U19:'Mustafa Ertem',U17:'Cengiz Aydın',U16:'Tayfun Seven',U15:'Oğuz Mataracı',U14:'Hakan Tecimer'};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dk=d=>{const[a,b,c]=d.split('.');return c+b+a};
const AY=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
const GUN=['Paz','Pzt','Sal','Çar','Per','Cum','Cmt'];
const day=d=>{const[a,b,c]=d.split('.');return GUN[new Date(+c,+b-1,+a).getDay()]};
const M=DATA.M.slice().sort((a,b)=>dk(a.d).localeCompare(dk(b.d)));
const MID={};M.forEach(m=>MID[m.id]=m);
const UPS=[...UP,...UYL.UP.map(u=>({c:'U19',d:u.d,t:u.t,h:u.h,o:u.o,uyl:1}))].sort((a,b)=>dk(a.d).localeCompare(dk(b.d))||a.t.localeCompare(b.t));
const UM=UYL.M.map(m=>({id:m.id,c:'U19',w:m.w,d:m.d,t:m.t,h:m.h,o:m.o,fb:m.fb,op:m.op,uyl:1}));
const allM=c=>[...M.filter(m=>c==='ALL'||m.c===c),...((c==='ALL'||c==='U19')?UM:[])].sort((a,b)=>dk(a.d).localeCompare(dk(b.d)));
const GC=c=>(c==='U19'||c==='ALL')?'all':'lig';
const A=DATA.A.map(a=>({m:a[0],p:a[1],no:a[2],xi:a[3],in:a[4],out:a[5],min:a[6],pl:a[7]}));
const kadro=new Set(A.map(a=>a.m));
const mn=x=>typeof x==='number'?x:parseInt(x);
const UA=[],UG=[],UC=[];
UYL.M.forEach(m=>{const red={};m.c.forEach(c=>{if(c[2]!=='sarı')red[c[1]]=Math.min(90,mn(c[0]))});
  const add=(n,xi)=>{let i=xi?0:null,o=null;m.sub.forEach(([t,out,inn])=>{if(inn===n&&i===null)i=t;if(out===n)o=t});if(i===null){UA.push({m:m.id,p:n,xi:0,in:null,out:null,min:0,pl:0});return}
    let e=o!=null?o:90;if(red[n]!=null&&red[n]>=i){e=Math.min(e,red[n]);if(o==null)o=red[n]}UA.push({m:m.id,p:n,xi:xi?1:0,in:xi?null:i,out:o,min:Math.max(0,e-i),pl:1})};
  m.xi.forEach(n=>add(n,1));m.bench.forEach(n=>add(n,0));
  m.g.forEach(g=>{if(g[2])UG.push({m:m.id,pid:g[1]})});m.c.forEach(c=>UC.push({m:m.id,p:c[1],k:c[2]}))});
let comp='lig';
const res=m=>m.fb==null?'N':m.fb>m.op?'W':m.fb==m.op?'D':'L';
const ini=n=>n.replace(/^(FK|FC) /,'').split(' ').filter(Boolean).map(w=>w[0]).slice(0,2).join('').toUpperCase();
const LOGO={'Hatayspor':'hat','Silivrispor':'sil','Beylikdüzüspor':'bey','Antalyaspor':'ant','Fenerbahçe':'fb','Beşiktaş':'bjk','Galatasaray':'gs','Başakşehir':'bas','Eyüpspor':'eyp','Esenler Erokspor':'erk','Erzurumspor':'erz','Göztepe':'gzt','Ümraniyespor':'umr','Alanyaspor':'als','Amedspor':'amd','Rizespor':'riz','Çorum FK':'cor','Gaziantep FK':'gfk','Gençlerbirliği':'gb','Kasımpaşa':'kas','Kocaelispor':'koc','Konyaspor':'kon','Samsunspor':'sam','Trabzonspor':'ts','Roma':'roma','Liverpool':'liv','Aston Villa':'avl','Slavia Prag':'sla','Shakhtar Donetsk':'sha','LASK':'lask','Barcelona':'bar','Real Madrid':'rm','Arsenal':'ars','Napoli':'nap','Atlético Madrid':'atm','Villarreal':'vil','Real Betis':'bet','Feyenoord':'fey','PSV':'psv','Porto':'por','Sporting CP':'scp','Club Brugge':'bru','Viking':'vik','Bodø/Glimt':'bod','Lens':'lens','PSG':'psg','Lille':'lil','Dortmund':'bvb','Stuttgart':'vfb','Bayern Münih':'fcb','RB Leipzig':'rbl','Manchester City':'mci','Manchester United':'mun','AEK Atina':'aek','Como':'como','Inter':'int','Fatih Karagümrük':'fkg','Pendikspor':'pen','İstanbulspor':'ist','Bursaspor':'bur','Sakaryaspor':'sak','Sarıyer':'sar','Slovan Bratislava':'slo','Sabah':'sab'};
const tb=(n,cls='tb')=>LOGO[n]?`<span class="${cls} img"><img src="logos/${LOGO[n]}.webp" alt="${esc(n)}" width="128" height="128" loading="lazy" decoding="async"></span>`:`<span class="${cls}">${esc(ini(n))}</span>`;
let cat='ALL',tab='genel',open={};
const SLUG={U19:'u19',U17:'u17',U16:'u16',U15:'u15',U14:'u14',ALL:''};
const ROUTED=/^(fkmac\.com|www\.fkmac\.com|[a-z0-9-]+\.fkmac\.pages\.dev|fkmac\.pages\.dev|localhost|127\.0\.0\.1)$/.test(location.hostname);
if(ROUTED&&!document.querySelector('base')){const b=document.createElement('base');b.href='/';document.head.prepend(b)}
const catFromPath=()=>{const m=location.pathname.toLowerCase().match(/^\/(u19|u17|u16|u15|u14)\/?$/);return m?m[1].toUpperCase():'ALL'};
function fromPath(){cat=ROUTED?catFromPath():'ALL'}
function go(c){cat=c;if(ROUTED){const p=c&&SLUG[c]?'/'+SLUG[c]+'/':'/';if(location.pathname!==p)history.pushState({c},'',p)}}
function goHome(){tab='genel';go('ALL')}
addEventListener('popstate',()=>{shut();cat=catFromPath();render()});

const PH={'Toprak Kök':'fb_toprak-kok','Galip Efe Aydın':'fb_galip-efe-aydin','Yunus Emre Alkan':'fb_yunus-emre-alkan','Ayaz Özbuğutu':'ayaz','Kuzey Sapaz':'u19_kuzey','Ömer Yiğit Tiryakigil':'u19_omer','Doruk Özsaraç':'u19_doruk','Ercan Tuncel':'u19_ercan','Üveys Yasir Satık':'u19_uveys','Efe Yılmaz':'u19_efey','Güner Ekici':'u19_guner','Mustafa Serhan Kök':'u19_serhan','Emin Eren Sayar':'u19_eren','Alaettin Ekici':'u19_alaettin','Çağrı Hakan Balta':'u19_cagri','Gökmen Özdemir':'u19_gokmen','Ercüment Sancaklı':'u19_ercument','Yağız Bedirhan Korkmaz':'u19_bedirhan','Baran Yolaçan':'u19_baran','Adnan Efe Fettahoğlu':'u19_efef','Ali Demirbilek':'u19_ali','Ecmel Yuşa Akçay':'fb_ecmel-yusa-akcay','Emir Kaçal':'fb_emir-kacal','Gökay Taha Yılmaz':'fb_gokay-taha-yilmaz','Ender Utku Kedi':'fb_ender-utku-kedi','Muhammed Emir Öztürk':'fb_muhammed-emir-ozturk','Salih Küçükosmanoğlu':'fb_salih-kucukosmanoglu','Ali Asım Özdemir':'fb_ali-asim-ozdemir','Kuzey Kaan Poyraz':'fb_kuzey-kaan-poyraz','Buğra Ege Ekmekci':'fb_bugra-ege-ekmekci','Mehmet Efe Kamiloğlu':'fb_mehmet-efe-kamiloglu','Kağan Karabağ':'fb_kagan-karabag','Fida Almuhammed':'fb_fida-almuhammed','Ömer Faruk Kocaman':'fb_omer-faruk-kocaman','Selman Nazif Alkan':'fb_selman-nazif-alkan','Cuma Selim':'fb_cuma-selim','Aras Özbay':'fb_aras-ozbay','Haktan Seymen Arı':'fb_haktan-seymen-ari','Fatih Mahmut Güner':'fb_fatih-mahmut-guner','İnanç Kayihan':'fb_inanc-kayihan','Baran Uras Avcı':'fb_baran-uras-avci','Ahmet Emin Akbudak':'fb_ahmet-emin-akbudak','Eren Tüz':'fb_eren-tuz','Toprak Yasir Çevik':'fb_toprak-yasir-cevik','Mustafa Çelebi':'fb_mustafa-celebi','Emir Fesli':'fb_emir-fesli','Emir Tekin':'fb_emir-tekin','Vasa Alp Demir':'fb_vasa-alp-demir','Celal Emir Onaç':'fb_celal-emir-onac','Doğu Kaan Kocabatmaz':'fb_dogu-kaan-kocabatmaz','Emir Destanoğlu':'fb_emir-destanoglu','Orhan Sadi Toygar':'fb_orhan-sadi-toygar','Emir Alp Kılıç':'fb_emir-alp-kilic','Ali Alpgiray Yıldız':'fb_ali-alpgiray-yildiz','Yiğit Gülen':'fb_yigit-gulen','Enver Ömer Ateş':'fb_enver-omer-ates','Süleyman Aren Ercanlar':'fb_suleyman-aren-ercanlar','Mustafa Çınar Ozan':'fb_mustafa-cinar-ozan','Aras Utku Binbaş':'fb_aras-utku-binbas','Emre Kayra Akgün':'fb_emre-kayra-akgun','İlter Sedat Şahin':'fb_ilter-sedat-sahin','Arif İkbal Turan':'fb_arif-ikbal-turan','Deniz Gündüz':'fb_deniz-gunduz','Tuğra Kağan Yetimoğlu':'fb_tugra-kagan-yetimoglu','Esercan Sağır':'fb_esercan-sagir','Doruk Yazıcı':'fb_doruk-yazici','Muhammet Salih İlbars':'fb_muhammet-salih-ilbars','Ahmet Eymen Sert':'fb_ahmet-eymen-sert','Mustafa Osman Saymaz':'fb_mustafa-osman-saymaz','Osman Kurumahmut':'fb_osman-kurumahmut','Umut Kaya':'fb_umut-kaya','Utku Efe Özkan':'fb_utku-efe-ozkan','Kerem Güç':'fb_kerem-guc','Yusuf Toğrak':'fb_yusuf-tograk','Eden Ada':'fb_eden-ada','Kaan Özacar':'fb_kaan-ozacar','Enes Aker':'fb_enes-aker','Utku Berk Kuru':'fb_utku-berk-kuru','Deniz Demirci':'fb_deniz-demirci','Ömer Akgün':'fb_omer-akgun','Furkan Kaçmaz':'fb_furkan-kacmaz','Serhathan Bilgili':'fb_serhathan-bilgili','Tarhan Seviş':'fb_tarhan-sevis','Haktan Yılmaz':'fb_haktan-yilmaz','Muhammed Baver Yorulmaz':'fb_muhammed-baver-yorulmaz','Cengiz Saidoğlu':'fb_cengiz-saidoglu','Ömer Altındağ':'fb_omer-altindag','Uras Gacemer':'fb_uras-gacemer','Sefa Çetinkaya':'fb_sefa-cetinkaya','Ahmet Aydın':'fb_ahmet-aydin','Kuzey Öztabak':'fb_kuzey-oztabak','Ayaz Kökgül':'fb_ayaz-kokgul','Eymen Çavdar':'fb_eymen-cavdar','Osman Uygun':'fb_osman-uygun','Bartu Gacemer':'fb_bartu-gacemer','Pamir Kayador':'fb_pamir-kayador','Can Kayra Özdek':'fb_can-kayra-ozdek','Yağız Ege Şalcı':'fb_yagiz-ege-salci','Rıdvan Harman':'fb_ridvan-harman','Eyüp Çetinkaya':'fb_eyup-cetinkaya','Rüzgar Onur Akgül':'fb_ruzgar-onur-akgul','Çağan Sarıdikmen':'fb_cagan-saridikmen','Ata Gür':'fb_ata-gur','Selahattin Sevim':'fb_selahattin-sevim','Blendı Ljachka':'fb_blendi-ljachka','Emirhan Ateş':'fb_emirhan-ates','Danıel Asante Amoh':'fb_daniel-asante-amoh','Abdou Azız Fall':'fb_abdou-aziz-fall','Yiğit Çolak':'fb_yigit-colak','Efe Akın':'fb_efe-akin','Muhammed Emin Gözel':'fb_muhammed-emin-gozel','Edrıs Sakhızada':'fb_edris-sakhizada','Mustafa Enes Bozabalı':'fb_mustafa-enes-bozabali','Furkan Canbulut':'fb_furkan-canbulut','Onur Kuşcu':'fb_onur-kuscu','Sadullah Yiğit Kabakuşak':'fb_sadullah-yigit-kabakusak'};
const avi=(n,no,cls='av',st='')=>PH[n]?`<span class="${cls} ph"${st?` style="${st}"`:''}><img src="photos/${PH[n]}.webp" alt="" width="160" height="160" loading="lazy" decoding="async"></span>`:`<span class="${cls}"${st?` style="${st}"`:''}>${no||esc(ini(n))}</span>`;
const LU={U19:{f:'4-3-3',L:[[1],[19,4,15,3],[10,5,8],[16,9,17]]},U17:{f:'4-3-3',L:[[1],[22,4,6,3],[8,10,30],[9,28,7]]},U16:{f:'4-3-3',L:[[1],[2,4,22,24],[8,6,30],[11,23,16]]},U15:{f:'4-3-3',L:[[1],[15,18,4,3],[6,8,14],[2,30,10]]}};
const byNo=(c,no)=>{const k={};A.forEach(a=>{if(a.no===no&&MID[a.m].c===c)k[a.p]=(k[a.p]||0)+1});return(Object.entries(k).sort((x,y)=>y[1]-x[1])[0]||[''])[0]};
function lineupCard(c){
  const u=LU[c];if(!u)return'';const P=players(c,GC(c)),st=n=>P.find(p=>p.n===n)||{xi:0,g:0};
  const rows=u.L.slice().reverse().map(line=>`<div class="ln">${line.slice().reverse().map(no=>{const n=byNo(c,no),q=st(n);return n?`<button class="pp" data-p="${esc(n)}"><span class="pta">${avi(n,no,'pa')}${q.g?`<i class="ptg" aria-label="${q.g} gol"><b>${q.g}</b></i>`:''}</span><span class="pi"><i class="xi">${q.xi} maç</i></span><span class="pn"><b>${no}</b> ${esc(n.split(' ').slice(-1)[0])}</span></button>`:''}).join('')}</div>`).join('');
  return`<section class="card"><h2>Sezonun ilk 11'i <span style="font-size:12px;color:var(--mute);font-weight:500">${u.f} · en çok ilk 11'de başlayanlar${GC(c)==='all'?' (lig + UEFA)':''}</span></h2><div class="pitch"><div class="pl1"></div><div class="pl2"></div><div class="pl3"></div>${rows}</div></section>`;
}
function players(c,cp){
  cp=cp||'lig';const P={},get=n=>P[n]||(P[n]={n,mp:0,xi:0,min:0,g:0,y:0,r:0,cats:new Set(),nos:{},ms:new Set()});
  if(cp!=='lig'&&(c==='U19'||c==='ALL')){UA.forEach(a=>{const p=get(a.p);p.cats.add('U19');if(a.pl){p.mp++;p.min+=a.min;p.xi+=a.xi}});UG.forEach(g=>{get(g.pid).g++});UC.forEach(k=>{const p=P[k.p];if(!p)return;if(k.k==='sarı')p.y++;else p.r++})}
  if(cp==='uyl'){Object.values(P).forEach(p=>{const k={};A.forEach(a=>{if(a.p===p.n&&a.no&&MID[a.m].c==='U19')k[a.no]=(k[a.no]||0)+1});p.nos=k});return Object.values(P).map(p=>({...p,no:+((Object.entries(p.nos).sort((a,b)=>b[1]-a[1])[0]||[0])[0])||'',g90:p.min?p.g/p.min*90:0}))}
  A.forEach(a=>{const m=MID[a.m];if(c!=='ALL'&&m.c!==c)return;const p=get(a.p);p.cats.add(m.c);if(a.no)p.nos[a.no]=(p.nos[a.no]||0)+1;if(a.pl){p.mp++;p.ms.add(a.m);p.min+=a.min;p.xi+=a.xi}});
  DATA.G.forEach(g=>{if(!g.pid||(c!=='ALL'&&g.c!==c))return;const p=get(g.pid);p.g++;p.cats.add(g.c);if(!kadro.has(g.m)&&!p.ms.has(g.m)){p.ms.add(g.m);p.mp++}});
  DATA.C.forEach(k=>{if(!k.fb||(c!=='ALL'&&k.c!==c))return;const p=P[k.p];if(!p)return;if(k.k==='sarı')p.y++;else p.r++});
  return Object.values(P).map(p=>({...p,no:+((Object.entries(p.nos).sort((a,b)=>b[1]-a[1])[0]||[0])[0])||'',g90:p.min?p.g/p.min*90:0}));
}
const pos=(c,t)=>{const r=ST[c].r.findIndex(x=>x[0]===t);return r<0?null:r+1};
const level=(c,t)=>{const p=pos(c,t),n=ST[c].r.length;if(!p)return'';return p<=4?'<span class="lvl zor">Zor</span>':p<=n*0.6?'<span class="lvl orta">Orta</span>':'<span class="lvl kolay">Kolay</span>'};
function head(){
  const H=cat==='ALL';document.getElementById('bcat').textContent=H?'FB':cat;
  document.getElementById('hcat').textContent=H?'Akademi':cat;
  document.getElementById('hlig').textContent=H?'U19 · U17 · U16 · U15 · U14 · 2026-27':LIG[cat]+' · 2026-27 · Teknik sorumlu: '+TD0[cat];
  {let hf=document.getElementById('hfol');if(!hf){hf=document.createElement('span');hf.id='hfol';document.querySelector('.hd .idn').appendChild(hf)}hf.innerHTML=H?'':fBtn('t',cat)}
  document.getElementById('cats').innerHTML=['ALL',...CATS].map(c=>`<a class="cat${c===cat?' on':''}" href="/${SLUG[c]?SLUG[c]+'/':''}" data-c="${c}"${c===cat?' aria-current="page"':''}>${c==='ALL'?'Ana sayfa':c}</a>`).join('');
  const T=[['genel','Genel bakış'],['puan','Puan durumu'],['maclar','Maçlar'],['kadro','Kadro'],['oyuncu','Oyuncu istatistikleri'],['takim','Takım istatistikleri']];
  if(tab==='uyl')tab='puan';if(tab==='ana')tab='genel';if(H&&tab==='kadro')tab='genel';
  document.getElementById('tabs').innerHTML=T.filter(([k])=>!(H&&k==='kadro')).map(([k,l])=>`<button class="tab${k===tab?' on':''}" data-t="${k}"${k===tab?' aria-current="page"':''}>${l}</button>`).join('');
}
const CNAME=m=>m.uyl?'UEFA Gençlik Ligi':LIG[m.c];
const CL=(m,cls='cl')=>`<img class="${cls}" src="logos/${m.uyl?'c-uyl':'c-tff'}.webp" alt="${esc(CNAME(m))}" title="${esc(CNAME(m))}" width="128" height="128" loading="lazy" decoding="async">`;
let mcomp='all';

const AYK=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
const GUNU=['Pazar','Pazartesi','Salı','Çarşamba','Perşembe','Cuma','Cumartesi'];
const pd=d=>{const[a,b,c]=d.split('.');return new Date(+c,+b-1,+a)};
let wk=0;
function home(){
  const T0=new Date();T0.setHours(0,0,0,0);const dow=(T0.getDay()+6)%7;const mon=new Date(T0);mon.setDate(T0.getDate()-dow);
  const t0=new Date(mon);t0.setDate(mon.getDate()+wk*7);const t1=new Date(t0);t1.setDate(t0.getDate()+6);
  const inW=d=>{const x=pd(d);return x>=t0&&x<=t1};
  const played=allM('ALL').filter(m=>inW(m.d)&&(m.fb!=null||pd(m.d)<T0));
  const ups=UPS.filter(u=>inW(u.d)&&pd(u.d)>=T0&&!played.some(m=>m.d===u.d&&norm(m.o)===norm(u.o)&&m.c===u.c));
  const L=[...played.map(m=>({...m,_p:1})),...ups];
  const all=[...allM('ALL').map(m=>pd(m.d)),...UPS.map(u=>pd(u.d))];const minD=new Date(Math.min(...all)),maxD=new Date(Math.max(...all));
  const canP=t0>minD,canN=t1<maxD;
  const title=wk===0?'Haftanın maçları':wk===1?'Gelecek hafta':wk===-1?'Geçen hafta':(wk<0?`${-wk} hafta önce`:`${wk} hafta sonra`);
  const sub=`${t0.getDate()} ${AYK[t0.getMonth()]} – ${t1.getDate()} ${AYK[t1.getMonth()]}`;
  const days={};L.forEach(u=>(days[u.d]=days[u.d]||[]).push(u));
  const card=u=>{const h=u.h?'Fenerbahçe':u.o,a=u.h?u.o:'Fenerbahçe';
    if(u._p){const sc=u.fb==null?'–':(u.h?u.fb+' - '+u.op:u.op+' - '+u.fb);return`<button class="hm hmp" ${u.uyl?'data-u':'data-m'}="${u.id}" aria-label="${u.c} · ${esc(h)} ${sc} ${esc(a)}"><span class="hmt"><span class="hcat">${u.c}</span>${CL(u,'cl xs')}</span><span class="hmm"><span class="hmteam">${tb(h)}<b>${esc(h)}</b></span><span class="hmc"><span class="sc ${res(u)}">${sc}</span><small>Maç sonu</small></span><span class="hmteam">${tb(a)}<b>${esc(a)}</b></span></span></button>`}
    return`<button class="hm" data-up="${UPS.indexOf(u)}" aria-label="${u.c} · ${esc(h)} – ${esc(a)} · ${esc(u.t)}"><span class="hmt"><span class="hcat">${u.c}</span>${CL(u,'cl xs')}${u.n?'<span class="hn">ertelenen maç</span>':''}</span><span class="hmm"><span class="hmteam">${tb(h)}<b>${esc(h)}</b></span><span class="hmc"><span class="tim">${esc(u.t)}</span><small>${u.h?'İç saha':'Deplasman'}</small></span><span class="hmteam">${tb(a)}<b>${esc(a)}</b></span></span></button>`};
  const nav=`<span class="wkn"><button class="wkb" data-wk="-1" ${canP?'':'disabled'} aria-label="Önceki hafta">‹</button>${wk!==0?'<button class="wkt" data-wk="0">Bu hafta</button>':''}<button class="wkb" data-wk="1" ${canN?'':'disabled'} aria-label="Sonraki hafta">›</button></span>`;
  const CATS=['U19','U17','U16','U15','U14'];
  const last=CATS.map(c=>allM(c).filter(m=>m.fb!=null).pop()).filter(Boolean).sort((a,b)=>dk(b.d).localeCompare(dk(a.d)));
  const lastHTML=last.map(m=>{const hm=m.h?'Fenerbahçe':m.o,aw=m.h?m.o:'Fenerbahçe';return`<button class="hr" ${m.uyl?'data-u':'data-m'}="${m.id}" aria-label="${m.c} · ${esc(hm)} ${m.h?m.fb:m.op} - ${m.h?m.op:m.fb} ${esc(aw)}"><span class="hrl"><span class="hrm"><span class="hcat">${m.c}</span>${CL(m,'cl xs')}</span><span class="hrn hrnh">${esc(hm)}</span>${tb(hm,'mini')}</span><span class="sc ${res(m)}">${m.h?m.fb+' - '+m.op:m.op+' - '+m.fb}</span><span class="hrr">${tb(aw,'mini')}<span class="hrn">${esc(aw)}</span><span class="hrd">${m.d.slice(0,5)}</span></span></button>`}).join('');
  const sc=players('ALL','all').filter(p=>p.g>0).sort((a,b)=>b.g-a.g||a.min-b.min).slice(0,5);
  const scHTML=sc.map((p,i)=>`<button class="hs" data-p="${esc(p.n)}"><span class="hsr">${i+1}</span>${avi(p.n,p.no)}<span class="hsn"><b>${esc(p.n)}</b><small>${[...p.cats].sort().join(' · ')}</small></span><span class="hsg">${p.g}</span></button>`).join('');
  const NEW=[['Efkan Burak Çetinbakış','Karamürsel İ.Y. Spor','05.11.2026'],['Kuzey Alp Gümüşalan','Karamürsel İ.Y. Spor','28.10.2026'],['Mehmet Yuşa Akyüz','Barışspor','22.10.2026'],['Aytüberk Dinçyürek','Adana Kanarya Spor','25.09.2026'],['Emir Destanoğlu','Beşiktaş','25.09.2026'],['Pamir Kayador','Beylerbeyi 1911','25.09.2026'],['Osman Uygun','Feriköy','25.09.2026'],['Ömer Akgün','Bakırköy 1903','25.09.2026'],['Serhathan Bilgili','Esenler Erokspor','25.09.2026'],['Eymen Çavdar','Derince Birlikspor','25.09.2026'],['Baran Uras Avcı','Selimiye','18.09.2026'],['Enver Ömer Ateş','Isparta 32 Spor','18.09.2026'],['Yiğit Gülen','Fatsa Anadoluspor','18.09.2026'],['Mustafa Çınar Ozan','Esenler Erokspor','18.09.2026'],['Bartu Gacemer','Tunç Spor','16.09.2026'],['Uras Gacemer','Tunç Spor','16.09.2026'],['Efe Akın','Beylikdüzüspor','21.08.2026'],['Efe Yılmaz','Silivrispor','13.08.2026'],['Yiğit Çolak','Galatasaray','17.07.2026']];
  const catOf=n=>{const c=new Set();A.forEach(a=>{if(a.p===n)c.add(MID[a.m].c)});if(UA.some(a=>a.p===n))c.add('U19');return[...c].sort((x,y)=>+y.slice(1)-+x.slice(1))};
  const NL=NEW.filter(([n])=>catOf(n).length&&POS[n]!=='AY');
  const newHTML=NL.map(([n,f,d],i)=>{const ps=POS[n]?PN[POS[n]]:'',dt=pd(d),cs=catOf(n);return`<button class="hs tf${i>=6?' more':''}" data-p="${esc(n)}">${avi(n,'')}<span class="hsn"><b>${esc(n)}</b><span class="tfr">${tb(f,'mini')}<i aria-hidden="true">›</i>${tb('Fenerbahçe','mini')}<small>${esc(f)}${ps?' · '+esc(ps):''}</small></span></span><span class="tfc"><span class="hcat">${cs[cs.length-1]}</span><small>${dt.getDate()} ${AYK[dt.getMonth()].slice(0,3)}</small></span></button>`}).join('')+(NL.length>6?`<button class="lnk tfm" data-tfm aria-expanded="false">Tümünü gör (${NL.length}) ▾</button>`:'');
  const BM=[];const gm={};DATA.G.filter(g=>g.fb&&!g.own).forEach(g=>{const k=g.m+'|'+g.pid;gm[k]=(gm[k]||0)+1});Object.entries(gm).forEach(([k,v])=>{const[id,n]=k.split('|');BM.push({n,g:v,m:MID[id],u:0})});
  UYL.M.forEach(m=>{const k={};m.g.filter(g=>g[2]).forEach(g=>k[g[1]]=(k[g[1]]||0)+1);Object.entries(k).forEach(([n,v])=>BM.push({n,g:v,m:UM.find(x=>x.id===m.id),u:1}))});
  const top=BM.filter(x=>x.g>=2).sort((a,b)=>b.g-a.g||dk(b.m.d).localeCompare(dk(a.m.d))).slice(0,7);
  const topHTML=top.map((x,i)=>{const m=x.m,hm=m.h?'Fenerbahçe':m.o,aw=m.h?m.o:'Fenerbahçe',ps=PN[POS[x.n]]||'';return`<button class="hs bm" ${x.u?'data-u':'data-m'}="${m.id}" aria-label="${esc(x.n)}, ${x.g} gol, ${esc(hm)} ${m.h?m.fb:m.op}-${m.h?m.op:m.fb} ${esc(aw)}"><span class="hsr">${i+1}</span>${avi(x.n,'')}<span class="hsn"><b>${esc(x.n)}</b><small>${m.c}${ps&&ps!=='Takımdan ayrıldı'?' · '+ps:''}</small></span><span class="bms"><i class="bml">${tb(hm,'mini')}</i><b class="bmsc">${m.h?m.fb+'-'+m.op:m.op+'-'+m.fb}</b><i class="bml">${tb(aw,'mini')}</i></span><span class="hsg bmg"><i class="ball"></i>${x.g}</span></button>`}).join('');
  return`<section class="card hero"><h2>${title}<span>${sub}</span>${nav}</h2>${Object.keys(days).sort((x,y)=>pd(x)-pd(y)).map(d=>{const x=pd(d);return`<div class="hday"><div class="hdl"><b>${x.getDate()}</b><span>${GUNU[x.getDay()]}<br><small>${AYK[x.getMonth()]}</small></span></div><div class="hgrid">${days[d].sort((p,q)=>(p.t||'').localeCompare(q.t||'')).map(card).join('')}</div></div>`}).join('')||'<p class="note" style="margin:0">Bu hafta akademi takımlarımızın maçı yok.</p>'}</section>`+`<div class="hgrid2 hpair"><section class="card"><h2>Son sonuçlar<span>her kategorinin son maçı</span></h2><div class="hrs hlast">${lastHTML}</div></section><section class="card"><h2>Akademinin golcüleri<span>lig + UEFA</span></h2><div class="hss">${scHTML}</div></section></div><div class="hgrid2 hpair2"><section class="card"><h2>Akademiye yeni katılanlar<span>2026-27 sezonu · tüm kategoriler</span></h2><div class="hss tfl">${newHTML}</div><p class="note" style="margin:var(--s2) 0 0">Kaynak: TFF lisans kayıtları. Bu sezon maç kadrolarımızda yer alan oyuncular.</p></section><section class="card"><h2>Bir maçta en çok gol<span>lig + UEFA · tüm kategoriler</span></h2><div class="hss">${topHTML}</div></section></div>`;
}
function nextCard(c){
  const u=UPS.find(x=>c==='ALL'||x.c===c);if(!u)return`<section class="card"><h2>Sıradaki maç</h2><p class="note">TFF'de yeni maç yok.</p></section>`;
  const h=u.h?'Fenerbahçe':u.o,a=u.h?u.o:'Fenerbahçe';
  return`<section class="card nxc"><h2>Sıradaki maç</h2><div class="nx"><div class="tm">${tb(h)}${esc(h)}</div><div class="nc">${CL(u,'cl lgc')}${u.n?'<span class="nn">'+esc(u.n)+'</span>':''}<div class="t">${esc(u.t)}</div><div class="d">${day(u.d)} ${u.d.slice(0,5)}</div></div><div class="tm">${tb(a)}${esc(a)}</div></div><div class="cf"><button class="lnk" data-t="maclar">Tüm maçlar</button></div></section>`;
}
function recent(c){
  const ms=allM(c).filter(m=>m.fb!=null).slice(-5);
  return`<section class="card rcc"><h2>Son maçlar</h2><div class="chips">${ms.map(m=>{const hm=m.h?'Fenerbahçe':m.o,aw=m.h?m.o:'Fenerbahçe';return`<button class="rc" ${m.uyl?'data-u':'data-m'}="${m.id}" aria-label="${esc(hm)} ${m.h?m.fb:m.op} - ${m.h?m.op:m.fb} ${esc(aw)}" title="${esc(hm)} – ${esc(aw)}"><span class="rcm">${tb(hm,'mini')}<span class="sc ${res(m)}">${m.h?m.fb+' - '+m.op:m.op+' - '+m.fb}</span>${tb(aw,'mini')}</span><span class="rcl">${CL(m,'cl xs')}${c==='ALL'?'<small>'+m.c+'</small>':''}</span></button>`}).join('')}</div></section>`;
}
function difficulty(c){
  const L=UPS.filter(u=>u.c===c&&!u.uyl).slice(0,3);if(!L.length)return'';
  return`<section class="card"><h2>Fikstür zorluğu <button class="lnk" data-t="maclar">Hepsi</button></h2><div class="fd">${L.map(u=>`<div class="fdi">${tb(u.o,'mini')}<b>${esc(u.o)}</b><span class="fdm"><span>${day(u.d)} ${u.d.slice(0,5)}</span><span class="ha">${u.h?'İç saha':'Deplasman'}</span></span><span class="fdl">${level(c,u.o)}${pos(c,u.o)?`<span class="rk">Ligde ${pos(c,u.o)}.</span>`:''}</span></div>`).join('')}</div><p class="note">Zorluk rakibin TFF puan durumundaki sırasına göre.</p></section>`;
}
function seasonPlayers(c){
  const P=players(c,GC(c)).filter(p=>p.mp).sort((a,b)=>b.g-a.g||b.min-a.min).slice(0,10);
  return`<section class="card"><h2>Sezon istatistikleri ${GC(c)==='all'?'<span style="font-size:12px;color:var(--mute);font-weight:500">lig + UEFA</span>':''}<button class="lnk" data-t="oyuncu">Tümü</button></h2><div class="pcs">${P.map(p=>`<button class="pc" data-p="${esc(p.n)}">${avi(p.n,p.no,'num')}<div class="nm">${esc(p.n)}</div><div class="st"><span><b>${p.g}</b> gol</span><span><b>${p.mp}</b> maç</span></div></button>`).join('')}</div></section>`;
}
function tableHTML(c,snip){
  const R=ST[c].r,i=R.findIndex(r=>r[0]==='Fenerbahçe');let rows=R.map((r,k)=>[k+1,...r]);
  if(snip){const s=Math.max(0,Math.min(i-2,R.length-5));rows=rows.slice(s,s+5)}
  return`<div class="scroll"><table class="${snip?'snip':''}"><thead><tr><th>#</th><th>Takım</th><th>O</th><th class="hide-s">G</th><th class="hide-s">B</th><th class="hide-s">M</th><th>+/-</th><th>Av</th><th>P</th></tr></thead><tbody>${rows.map(([p,t,o,g,b,m,a,y,pt])=>`<tr class="${t==='Fenerbahçe'?'us':''}"><td>${p}</td><td><span class="tnm">${tb(t,'mini')}${esc(t)}</span></td><td>${o}</td><td class="hide-s">${g}</td><td class="hide-s">${b}</td><td class="hide-s">${m}</td><td>${a}-${y}</td><td>${a-y>0?'+':''}${a-y}</td><td><b>${pt}</b></td></tr>`).join('')}</tbody></table></div><p class="note">${esc(ST[c].n)}.</p>`;
}
function board(c,k,t,fmt,ok,cap,n,cp){
  const P=players(c,cp),L=P.filter(ok).sort((a,b)=>b[k]-a[k]||a.min-b.min),all=open[k+c];
  const MAXN=20,cap20=Math.min(L.length,MAXN),show=n||(all?cap20:5);
  return`<section class="card lb"><h2>${t} ${n?`<button class="lnk" data-t="oyuncu">Tümü</button>`:`<span style="font-size:12px;color:var(--mute);font-weight:500">${cap||''}</span>`}</h2>${L.slice(0,show).map((p,i)=>`<button class="row" data-p="${esc(p.n)}"><span class="rk">${i+1}</span>${avi(p.n,p.no)}<span class="nm">${esc(p.n)}<small>${[...p.cats].sort().join(', ')}</small></span><span class="vv">${fmt(p)}</span></button>`).join('')||'<p class="note">Veri yok.</p>'}${!n&&L.length>5?`<button class="lnk" data-more="${k+c}">${all?'Daha az':(L.length>MAXN?'İlk 20\'yi gör':'Tümünü gör ('+L.length+')')}</button>`:''}</section>`;
}
const BOARDS=[['g','Gol',p=>p.g,p=>p.g>0],['g90','90 dakikada gol',p=>p.g90.toFixed(2),p=>p.min>=180&&p.g>0,'en az 180 dk'],['min','Dakika',p=>p.min,p=>p.min>0],['mp','Maç',p=>p.mp,p=>p.mp>0],['xi','İlk 11',p=>p.xi,p=>p.xi>0],['y','Sarı kart',p=>p.y,p=>p.y>0]];
function summary(c){
  const ms=M.filter(m=>(c==='ALL'||m.c===c)&&m.fb!=null);let w=0,d=0,l=0,gf=0,ga=0,cs=0;
  ms.forEach(m=>{const r=res(m);r=='W'?w++:r=='D'?d++:l++;gf+=m.fb;ga+=m.op;if(!m.op)cs++});
  return{ms,w,d,l,gf,ga,cs,pts:w*3+d,n:ms.length};
}
function coach(c){
  const s=summary(c),U=c==='U19'?UYL.M:[],uw=U.filter(m=>m.fb>m.op).length,ud=U.filter(m=>m.fb==m.op).length,ul=U.length-uw-ud;
  return`<section class="card"><h2>Teknik sorumlu</h2><div class="kv"><span>Teknik sorumlu</span><b>${TD0[c]}</b></div><div class="kv"><span>Galibiyet yüzdesi</span><b>${s.n?Math.round(s.w/s.n*100):0}%</b></div><div class="kv"><span>Maç başına puan</span><b>${s.n?(s.pts/s.n).toFixed(2):'–'}</b></div><div class="kv"><span>Ligde</span><b>${s.n} maç (${s.w}G ${s.d}B ${s.l}M)</b></div>${U.length?`<div class="kv"><span>UEFA Gençlik Ligi</span><b>${U.length} maç (${uw}G ${ud}B ${ul}M)</b></div><div class="kv"><span>Toplam</span><b>${s.n+U.length} maç (${s.w+uw}G ${s.d+ud}B ${s.l+ul}M)</b></div>`:''}</section>`;
}
function venue(){return`<section class="card"><h2>Tesis</h2><div class="kv"><span>İç saha</span><b>Dereağzı Lefter Küçükandonyadis Tesisleri</b></div><div class="kv"><span>Şehir</span><b>İstanbul</b></div></section>`}
function genel(){
  if(cat==='ALL'){
    return followCard()+home()+`<div class="grid eqh"><div>${recent('ALL')}</div><div>${venue()}</div></div>`;
  }
  return`<div class="grid"><div>${nextCard(cat)}${recent(cat)}${difficulty(cat)}${lineupCard(cat)}</div>
  <div>${board(cat,'g','Golcüler'+(GC(cat)==='all'?' <small style="font-size:12px;color:var(--mute);font-weight:500">lig + UEFA</small>':''),p=>p.g,p=>p.g>0,'',3,GC(cat))}${board(cat,'min','En çok dakika',p=>p.min,p=>p.min>0,'',3,GC(cat))}${board(cat,'xi','En çok ilk 11',p=>p.xi,p=>p.xi>0,'',3,GC(cat))}${coach(cat)}${venue()}</div></div>`;
}
function puan(){const cs=cat==='ALL'?CATS:[cat];return cs.map(c=>{const t=`<section class="card"><h2>${LIG[c]}${fBtn('l',c)}</h2>${tableHTML(c,false)}</section>`;return c==='U19'?`<div class="ptwin">${t}<section class="card"><h2>UEFA Gençlik Ligi 2026/27 <span style="font-size:12px;color:var(--mute);font-weight:500">lig aşaması · 5. hafta sonu</span>${fBtn('l','UYL')}</h2>${uylTable(false,ST.U19.r.length)}</section></div>`:t}).join('')}
function mrow(m,up){
  const h=m.h?'Fenerbahçe':m.o,a=m.h?m.o:'Fenerbahçe';
  const mid=up?`<span class="tim">${esc(m.t)}</span>`:`<span class="sc ${res(m)}">${m.fb==null?'?':m.h?m.fb+' - '+m.op:m.op+' - '+m.fb}</span>`;
  return`<button class="mrow" ${up?`data-up="${UPS.indexOf(m)}"`:`${m.uyl?'data-u':'data-m'}="${m.id}"`}><span class="dt" title="${day(m.d)} ${m.d}${m.w?' · '+m.w+'. hafta':''}">${CL(m)}<span class="dd"><b>${+m.d.slice(0,2)}</b><small>${day(m.d)}${cat==='ALL'?' · '+m.c:''}${up&&m.n?`<em title="${esc(m.n)}">erteleme maçı</em>`:''}</small></span></span><span class="h ${m.h?'me':''}"><span class="mn">${esc(h)}</span>${tb(h,'mlg')}</span><span class="mid">${mid}</span><span class="a ${m.h?'':'me'}">${tb(a,'mlg')}<span class="mn">${esc(a)}</span></span></button>`;
}
function maclar(){
  const f=x=>cat==='ALL'||x.c===cat;
  const byMon=(L,up)=>{let out='',cur='';L.forEach(m=>{const[,mm,yy]=m.d.split('.');const k=AY[+mm-1]+' '+yy;if(k!==cur){out+=`<div class="mon">${k}</div>`;cur=k}out+=mrow(m,up)});return out};
  const fc=x=>mcomp==='all'||(mcomp==='uyl'?!!x.uyl:!x.uyl),hasU=cat==='U19'||cat==='ALL';
  const U=UPS.filter(f).filter(x=>!hasU||fc(x)),P=allM(cat).slice().reverse().filter(x=>!hasU||fc(x));
  const mchips=hasU?`<div class="ctab">${[['all','Tümü'],['lig',cat==='ALL'?'Ligler':'U19 PAF Ligi'],['uyl','UEFA Gençlik Ligi']].map(([k,l])=>`<button class="cat${mcomp===k?' on':''}" data-mcomp="${k}" aria-pressed="${mcomp===k}">${k==='uyl'?'<img class="cl xs" src="logos/c-uyl.webp" alt="" width="128" height="128">':k==='lig'?'<img class="cl xs" src="logos/c-tff.webp" alt="" width="128" height="128">':''}${l}</button>`).join('')}</div>`:'';
  const gl=`<section class="card"><h2>Gelecek maçlar</h2>${U.length?byMon(U,true):'<p class="note">Planlanmış maç yok.</p>'}</section>`,op=`<section class="card"><h2>Oynanan maçlar</h2>${byMon(P,false)}</section>`;
  if(cat==='ALL')return`${mchips}<div class="hgrid2 mall"><div>${gl}</div><div>${op}</div></div>`;
  return`${mchips}<div class="grid"><div>${gl}${op}</div><div>${cat==='ALL'?'':recent(cat)}${cat==='ALL'?'':`<section class="card"><h2>Puan durumu <button class="lnk" data-t="puan">Tam tablo</button></h2>${tableHTML(cat,true)}</section>`}</div></div>`;
}
let sk='no',sd=1;
const SORTS={no:p=>p.no||999,n:p=>p.n,mp:p=>p.mp,xi:p=>p.xi,min:p=>p.min,g:p=>p.g,k:p=>p.y+p.r*2};
const PG=[['KL','Kaleciler'],['DF','Defans'],['OS','Orta saha'],['FV','Forvet'],['AY','Takımdan ayrılanlar']];
function kadroV(){
  const f=SORTS[sk],P=players(cat,cpx()).sort((a,b)=>{const x=f(a),y=f(b);const c=typeof x==='string'?x.localeCompare(y,'tr'):x-y;return c*sd||b.min-a.min||a.n.localeCompare(b.n,'tr')});
  const th=(k,l,cls='')=>`<th class="${cls}"${sk===k?` aria-sort="${sd===1?'ascending':'descending'}"`:''}><button class="srt${sk===k?' on':''}" data-sort="${k}" aria-label="${l} sütununa göre sırala"><span>${l}</span><i class="sa" aria-hidden="true">${sk===k?(sd===1?'▲':'▼'):''}</i></button></th>`;
  const row=p=>`<tr data-p="${esc(p.n)}"><td>${p.no||''}</td><td><b>${esc(p.n)}</b>${cat==='ALL'?` <span style="color:var(--mute);font-size:12px">${[...p.cats].sort().join(', ')}</span>`:''}</td><td>${p.mp}</td><td>${p.xi}</td><td>${p.min}</td><td><b>${p.g||''}</b></td><td class="hide-s">${'<span class="yc"></span>'.repeat(p.y)}${'<span class="rcd"></span>'.repeat(p.r)}</td><td class="rc0"><button class="repb" data-rep="pos|${esc(p.n)}|${cat==='ALL'?[...p.cats].sort().join(', '):cat}" aria-label="${esc(p.n)} için mevki düzeltmesi öner" title="Mevki düzeltmesi öner">✎</button></td></tr>`;
  const body=PG.map(([k,l])=>{const L=P.filter(p=>(POS[p.n]||'OS')===k);return L.length?`<tbody><tr class="pgh pg-${k}"><td colspan="8"><span class="pgt"><i></i>${l}<b>${L.length}</b></span></td></tr>${L.map(row).join('')}</tbody>`:''}).join('');
  return`${compChips()}<section class="card"><h2>Kadro <span style="font-size:12px;color:var(--mute);font-weight:500">${P.length} oyuncu · sıralamak için başlığa dokun</span></h2><div class="scroll"><table class="kad"><colgroup><col class="c-no"><col><col class="c-n"><col class="c-n2"><col class="c-n2"><col class="c-n"><col class="c-k hide-s"><col class="c-e"></colgroup><thead><tr>${th('no','#')}${th('n','Oyuncu')}${th('mp','Maç')}${th('xi','İlk 11')}${th('min','Dk')}${th('g','Gol')}${th('k','Kart','hide-s')}<th></th></tr></thead>${body}</table></div><p class="note">Mevkiler UEFA.com kadrosu, FutureKanarya ilk 11'leri ve maç verisinden tahmin. Sıralama her mevkinin içinde geçerli. Numara: bu kategoride en çok giyilen forma. Kart sıralamasında kırmızı kart iki sarı sayılır. Yanlış bir mevki görürsen ✎ ile bize öner.</p></section>`;
}
const compChips=()=>cat==='U19'||cat==='ALL'?`<div class="ctab">${[['lig',cat==='ALL'?'Ligler':'U19 PAF Ligi'],['uyl','UEFA Gençlik Ligi'],['all','Toplam']].map(([k,l])=>`<button class="cat${comp===k?' on':''}" data-comp="${k}">${l}</button>`).join('')}</div>`:'';
const cpx=()=>cat==='U19'||cat==='ALL'?comp:'lig';
function oyuncu(){return`${compChips()}<div class="boards">${BOARDS.map(([k,t,f,ok,cap])=>board(cat,k,t,f,ok,cap||(cpx()==='uyl'?'UEFA Gençlik Ligi':cpx()==='all'?'lig + UEFA':cat==='ALL'?'tüm kategoriler':cat),0,cpx())).join('')}</div>`}
function takim(){
  const cs=cat==='ALL'?CATS:[cat],s=summary(cat),dur=c=>(c==='U14'||c==='U15')?80:90;
  const bins=[0,0,0,0,0,0],binsA=[0,0,0,0,0,0];
  DATA.G.forEach(g=>{if(g.n==null||!cs.includes(g.c))return;const b=Math.min(5,Math.floor((g.n-1)/(dur(g.c)/6)));(g.fb?bins:binsA)[Math.max(0,b)]++});
  const lab=cat==='U14'||cat==='U15'?['1-13','14-26','27-40','41-53','54-66','67-80+']:['1-15','16-30','31-45','46-60','61-75','76-90+'];
  const mx=Math.max(1,...bins,...binsA),bar=(B,cls)=>`<div class="bars ${cls}">${B.map((v,i)=>`<div><b>${v}</b><i style="height:${v/mx*100}%"></i>${cat==='ALL'?['1.','2.','3.','4.','5.','6.'][i]:lab[i]}</div>`).join('')}</div>`;
  const home=s.ms.filter(m=>m.h),away=s.ms.filter(m=>!m.h),pts=L=>L.reduce((a,m)=>a+(m.fb>m.op?3:m.fb==m.op?1:0),0);
  const bw=s.ms.filter(m=>m.fb>m.op).sort((a,b)=>(b.fb-b.op)-(a.fb-a.op)||b.fb-a.fb)[0];
  return`<section class="card"><h2>Sezon özeti <span style="font-size:12px;color:var(--mute);font-weight:500">skoru bilinen ${s.n} maç</span></h2><div class="big">
  <div><b>${s.w}-${s.d}-${s.l}</b><span>G-B-M</span></div><div><b>${s.n?Math.round(s.w/s.n*100):0}%</b><span>Galibiyet</span></div><div><b>${s.gf}</b><span>Attığımız gol</span></div><div><b>${s.ga}</b><span>Yediğimiz gol</span></div><div><b>${s.n?(s.gf/s.n).toFixed(1):0}</b><span>Maç başı gol</span></div><div><b>${s.cs}</b><span>Gol yemeden</span></div></div></section>
  <div class="grid"><div><section class="card"><h2>Gollerimiz hangi dakikalarda?</h2>${bar(bins,'')}<h2 style="margin-top:18px;font-size:15px">Yediğimiz goller</h2>${bar(binsA,'ga')}<p class="note">${cat==='ALL'?'Maç altıya bölündü (1. = ilk altıda bir).':'Dakikası bilinen goller.'} Kendi kalesine goller dahil.</p></section></div>
  <div><section class="card"><h2>İç saha / deplasman</h2><div class="kv"><span>İç saha</span><b>${home.length} maç · ${pts(home)} puan</b></div><div class="kv"><span>Deplasman</span><b>${away.length} maç · ${pts(away)} puan</b></div><div class="kv"><span>En farklı galibiyet</span><b>${bw?`${bw.h?'':'@ '}${esc(bw.o)} ${bw.fb}-${bw.op}${cat==='ALL'?' ('+bw.c+')':''}`:'–'}</b></div><div class="kv"><span>Forma giyen oyuncu</span><b>${players(cat).filter(p=>p.mp).length}</b></div></section></div></div>`;
}

const ures=m=>m.fb>m.op?'W':m.fb==m.op?'D':'L';
function uylTable(snip,cut){
  const R=UYL.ST,i=R.findIndex(r=>r[0]==='Fenerbahçe');let rows=R.map((r,k)=>[k+1,...r]);
  if(snip){const st=Math.max(0,Math.min(i-2,R.length-5));rows=rows.slice(st,st+5)}
  else if(cut&&R.length>cut){if(i<cut)rows=rows.slice(0,cut);else{const top=8,w=cut-top,st=Math.min(R.length-w,i-(w-3));rows=[...rows.slice(0,top),null,...rows.slice(st,st+w)]}}
  const cols=snip?9:9;
  return`<div class="scroll"><table class="${snip?'snip':''}"><thead><tr><th>#</th><th>Takım</th><th>O</th><th class="hide-s">G</th><th class="hide-s">B</th><th class="hide-s">M</th><th>+/-</th><th>Av</th><th>P</th></tr></thead><tbody>${rows.map(r=>{if(!r)return`<tr class="gap"><td colspan="${cols}">⋯</td></tr>`;const[p,t,o,g,b,m,a,y,pt]=r;return`<tr class="${t==='Fenerbahçe'?'us':''}"${p===22&&!snip?' style="box-shadow:inset 0 -2px var(--yel)"':''}><td>${p}</td><td><span class="tnm">${tb(t,'mini')}${esc(t)}</span></td><td>${o}</td><td class="hide-s">${g}</td><td class="hide-s">${b}</td><td class="hide-s">${m}</td><td>${a}-${y}</td><td>${a-y>0?'+':''}${a-y}</td><td><b>${pt}</b></td></tr>`}).join('')}</tbody></table></div>${cut&&R.length>cut?`<button class="btn wide tall" data-uylt>Tümünü göster · ${R.length} takım</button>`:`<p class="note">${esc(UYL.note)}${snip?'':' Sarı çizgi: tur atlama sınırı.'} Kaynak: fr12.nl, 5. hafta sonu.</p>`}`;
}
function uylRow(m){const h=m.h?'Fenerbahçe':m.o,a=m.h?m.o:'Fenerbahçe';return`<button class="mrow" data-u="${m.id}"><span class="dt">${day(m.d)} ${m.d.slice(0,5)}<br>${m.w}. hafta</span><span class="h ${m.h?'me':''}">${esc(h)}</span><span class="mid"><span class="sc ${ures(m)}">${m.h?m.fb+' - '+m.op:m.op+' - '+m.fb}</span></span><span class="a ${m.h?'':'me'}">${esc(a)}</span></button>`}
function uylScorers(){const k={};UYL.M.forEach(m=>m.g.forEach(g=>{if(g[2])k[g[1]]=(k[g[1]]||0)+1}));return Object.entries(k).sort((a,b)=>b[1]-a[1])}
function uyl(){
  const M=UYL.M,w=M.filter(m=>ures(m)=='W').length,d=M.filter(m=>ures(m)=='D').length,l=M.length-w-d,gf=M.reduce((s,m)=>s+m.fb,0),ga=M.reduce((s,m)=>s+m.op,0);
  const pos=UYL.ST.findIndex(r=>r[0]==='Fenerbahçe')+1,u=UYL.UP[0];
  const nx=u?`<section class="card"><h2>Sıradaki maç <span style="font-size:12px;color:var(--mute);font-weight:500">${u.w}. hafta · son maç</span></h2><div class="lg">UEFA Gençlik Ligi · Deplasman</div><div class="nx"><div class="tm">${tb(u.h?'Fenerbahçe':u.o)}${esc(u.h?'Fenerbahçe':u.o)}</div><div><div class="t">${esc(u.t)}</div><div class="d">${day(u.d)} ${u.d.slice(0,5)} · TSİ</div></div><div class="tm">${tb(u.h?u.o:'Fenerbahçe')}${esc(u.h?u.o:'Fenerbahçe')}</div></div></section>`:'';
  const sc=uylScorers();
  return`<section class="card"><h2>UEFA Gençlik Ligi 2026/27 <span style="font-size:12px;color:var(--mute);font-weight:500">lig aşaması</span></h2><div class="big"><div><b>${pos}.</b><span>36 takım içinde</span></div><div><b>${w}-${d}-${l}</b><span>G-B-M</span></div><div><b>${w*3+d}</b><span>Puan</span></div><div><b>${gf}</b><span>Attığımız gol</span></div><div><b>${ga}</b><span>Yediğimiz gol</span></div></div></section>
  <div class="grid"><div>${nx}<section class="card"><h2>Maçlar</h2>${M.slice().reverse().map(uylRow).join('')}</section><section class="card"><h2>Puan durumu</h2>${uylTable(false)}</section></div>
  <div><section class="card lb"><h2>Avrupa'da gollerimiz</h2>${sc.map(([n,g],i)=>`<button class="row" data-p="${esc(n)}"><span class="rk">${i+1}</span>${avi(n,'')}<span class="nm">${esc(n)}<small>UEFA Gençlik Ligi</small></span><span class="vv">${g}</span></button>`).join('')}</section>
  <section class="card"><h2>Kaynak</h2><p class="note" style="margin:0">${esc(UYL.src)}. Kadrolar yalnızca kaynağı olan maçlarda gösteriliyor.</p></section></div></div>`;
}
const IG_SVG='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none"/></svg>';
const PN={KL:'Kaleci',DF:'Defans',OS:'Orta saha',FV:'Forvet',AY:'Takımdan ayrıldı'};
const MAILTO=['futurekanarya','gmail.com'].join('@');
function report(ctx){
  stack.push(['r',ctx]);const[k,a,b]=ctx.split('|');let title='Öneri / sorun bildir',subj='',extra='';
  if(k==='pos'){const cur=POS[a]||'OS';title='Mevki düzeltmesi öner';subj=`${b} · ${a} · Şu an: ${PN[cur]}`;
    extra=`<label class="fl">Doğru mevki<select id="rpPos">${Object.entries(PN).map(([c,l])=>`<option value="${c}"${c===cur?' selected':''}>${l}</option>`).join('')}</select></label>`}
  else if(k==='player'){title='Oyuncu bilgisini düzelt';subj=`${a}`}
  else if(k==='match'){const m=MID[a];title='Maçta hata bildir';subj=`${m.c} · ${m.d} · ${m.h?'Fenerbahçe - '+m.o:m.o+' - Fenerbahçe'} (${m.fb==null?'?':m.h?m.fb+'-'+m.op:m.op+'-'+m.fb})`}
  else if(k==='uyl'){const m=UYL.M.find(x=>x.id===a);title='Maçta hata bildir';subj=`UEFA Gençlik Ligi · ${m.d} · ${m.h?'Fenerbahçe - '+m.o:m.o+' - Fenerbahçe'}`}
  else{title='Bize yaz';subj=a&&a!=='Site geneli'?a:''}
  openSheet(`<div class="ph"><button class="back" id="bk">← Geri</button><h3 class="rph">${esc(title)}</h3><p class="rps">${subj?esc(subj):'Bir hata mı gördün, bir önerin mi var? Yaz, hemen bize ulaşsın.'}</p></div>
  <div class="pb"><form class="rp rpg" id="rpForm" novalidate><span class="rpl"><i></i>Yeni mesaj</span>${extra}
  ${k==='gen'?`<label class="fl">Konu<select id="rpType"><option>Hatalı bilgi</option><option>Eksik maç / gol</option><option>Öneri</option><option>Diğer</option></select></label>`:''}
  <label class="fl">Adın <em>isteğe bağlı</em><input id="rpName" maxlength="80" autocomplete="name" placeholder="Adın ya da Instagram adın"></label>
  <label class="fl">Mesaj<textarea id="rpNote" rows="5" maxlength="1500" placeholder="${k==='match'||k==='uyl'?'Örn. 2. golü X değil Y attı':k==='pos'?'Örn. sol bek oynuyor':'Mesajın…'}"></textarea></label>
  <label class="hpot" aria-hidden="true">Web sitesi<input id="rpWeb" tabindex="-1" autocomplete="off"></label>
  </form>
  <div class="rpb"><button class="btn pri rpsend" id="rpSend" type="submit" form="rpForm"><span aria-hidden="true">↑</span> Gönder</button><span class="rpst" id="rpMsg" role="status"></span></div>
  <p class="note rpn">Mesajın doğrudan FutureKanarya ekibine e-posta olarak gider; senden e-posta adresi istemiyoruz. Adını yazarsan yalnızca sana teşekkür etmek için kullanırız.<br>Ya da doğrudan e-posta gönder: <a class="lnk" href="mailto:${MAILTO}">${MAILTO}</a></p></div>`);
  const f=document.getElementById('rpForm'),sb=document.getElementById('rpSend'),msg=document.getElementById('rpMsg');
  f.addEventListener('submit',async e=>{e.preventDefault();
    const note=document.getElementById('rpNote').value.trim(),pos=document.getElementById('rpPos'),ty=document.getElementById('rpType');
    const posCh=pos&&pos.value!==(POS[a]||'OS');
    if(!note&&!posCh){msg.textContent='Lütfen kısaca ne yazmak istediğini yaz.';msg.className='rpst err';document.getElementById('rpNote').focus();return}
    const mesaj=`${subj?subj+'\n':''}${posCh?'Önerilen mevki: '+PN[pos.value]+'\n':''}${note}`;
    const data={tur:title+(ty?' · '+ty.value:''),konu:subj,mesaj,ad:document.getElementById('rpName').value.trim(),sayfa:location.href,website:document.getElementById('rpWeb').value};
    sb.disabled=true;sb.innerHTML='Gönderiliyor…';msg.textContent='';msg.className='rpst';
    try{
      if(!ROUTED){await new Promise(r=>setTimeout(r,600))}else{const r=await fetch('/api/bildir',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});const j=await r.json().catch(()=>({}));if(!r.ok||!j.ok)throw 0}
      panel.querySelector('.pb').innerHTML=`<section class="card rp rpok"><span class="rpck" aria-hidden="true">✓</span><h2>Teşekkürler!</h2><p class="note" style="margin:0">Mesajın bize ulaştı. Kontrol edip siteyi güncelleyeceğiz.${ROUTED?'':' <b>(Test sürümü: gerçek gönderim yapılmadı.)</b>'}</p><button class="btn" id="rpBack">Siteye dön</button></section>`;
      document.getElementById('rpBack').addEventListener('click',()=>shut());
    }catch(err){sb.disabled=false;sb.innerHTML='<span aria-hidden="true">↑</span> Tekrar dene';msg.className='rpst err';msg.innerHTML=`Gönderilemedi. <a class="lnk" href="mailto:${MAILTO}?subject=${encodeURIComponent('FK Maç Merkezi · '+data.tur)}&body=${encodeURIComponent(mesaj+'\n\nSayfa: '+location.href)}">E-posta ile gönder</a>`}
  });
}
function render(){if(document.startViewTransition&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&render.ready){return document.startViewTransition(()=>_render())}_render()}

/* ===== Takip: oyuncu / takım / lig (bu cihazda saklanır) ===== */
const FKEY='fk_takip_v1';
let FOL=(()=>{try{const v=JSON.parse(localStorage.getItem(FKEY)||'{}');return{p:v.p||[],t:v.t||[],l:v.l||[]}}catch(e){return{p:[],t:[],l:[]}}})();
function fsave(){try{localStorage.setItem(FKEY,JSON.stringify(FOL))}catch(e){}}
const isF=(k,id)=>FOL[k].includes(id);
const STAR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 5.8 6.4.9-4.6 4.5 1.1 6.3L12 17.3l-5.7 3 1.1-6.3L2.8 9.5l6.4-.9z"/></svg>';
function fBtn(k,id){const on=isF(k,id);return`<button class="fol${on?' on':''}" data-fol="${k}|${esc(id)}" aria-pressed="${on}" title="${on?'Takibi bırak':'Takip et'}">${STAR}<span>${on?'Takiptesin':'Takip et'}</span></button>`}
const LNAME=id=>id==='UYL'?'UEFA Gençlik Ligi':LIG[id];
function ftoast(t){let d=document.getElementById('ftoast');if(!d){d=document.createElement('div');d.id='ftoast';d.setAttribute('role','status');document.body.appendChild(d)}d.textContent=t;d.classList.add('on');clearTimeout(ftoast.t);ftoast.t=setTimeout(()=>d.classList.remove('on'),2200)}
function toggleF(b){const[k,id]=b.dataset.fol.split('|');const on=isF(k,id);FOL[k]=on?FOL[k].filter(x=>x!==id):[...FOL[k],id];fsave();takipGonder();
  document.querySelectorAll('[data-fol]').forEach(x=>{if(x.dataset.fol===b.dataset.fol)x.outerHTML=fBtn(k,id)});
  ftoast(on?'Takipten çıkarıldı':'Takip ediliyor · ana sayfada görünecek');if(cat==='ALL'&&tab==='genel'&&!sheet.open)render()}
function fPlayer(n){const P=players('ALL').find(p=>p.n===n);if(!P)return'';
  const L=[...A.filter(a=>a.p===n).map(a=>({m:MID[a.m],a,u:0})),...UA.filter(a=>a.p===n).map(a=>({m:UM.find(x=>x.id===a.m),a,u:1}))].filter(x=>x.m&&x.m.fb!=null).sort((x,y)=>dk(x.m.d).localeCompare(dk(y.m.d)));
  const q=L.pop();let last='';
  if(q){const m=q.m,g=(q.u?UG:DATA.G).filter(x=>x.m===m.id&&x.pid===n).length;last=`<small class="fil">Son maç ${m.d.slice(0,5)} · ${m.h?'':'@ '}${esc(m.o)} <span class="sc ${q.u?ures(m):res(m)}">${m.fb}-${m.op}</span>${q.a.pl?' · '+q.a.min+"'":' · oynamadı'}${g?' · '+'⚽'.repeat(Math.min(g,3)):''}</small>`}
  const cats=[...P.cats].sort((a,b)=>CATS.indexOf(a)-CATS.indexOf(b));
  return`<button class="fi" data-p="${esc(n)}">${avi(n,P.no)}<span class="fin"><b>${esc(n)}</b><small>${cats.join(' · ')}${POS[n]&&PN[POS[n]]?' · '+PN[POS[n]]:''}</small><small class="fis"><b>${P.mp}</b> maç · <b>${P.min}</b> dk · <b>${P.g}</b> gol</small>${last}</span></button>`}
function fTeam(c){const u=UPS.find(x=>x.c===c),l=allM(c).filter(m=>m.fb!=null).pop();
  const nx=u?`<button class="fl2" data-up="${UPS.indexOf(u)}"><small>Sıradaki</small><b>${day(u.d)} ${u.d.slice(0,5)} · ${esc(u.t)}</b><span>${tb(u.o,'mini')}${u.h?'':'@ '}${esc(u.o)}</span></button>`:'<p class="note" style="margin:0">Yeni maç yok.</p>';
  const ls=l?`<button class="fl2" ${l.uyl?'data-u':'data-m'}="${l.id}"><small>Son maç</small><b><span class="sc ${l.uyl?ures(l):res(l)}">${l.fb}-${l.op}</span></b><span>${tb(l.o,'mini')}${l.h?'':'@ '}${esc(l.o)}</span></button>`:'';
  return`<div class="fi ft"><span class="fth"><span class="hcat">${c}</span><b>Fenerbahçe ${c}</b><button class="lnk" data-go="${c}">Takım sayfası ›</button></span><span class="ftr">${nx}${ls}</span></div>`}
function fLeague(id){const R=id==='UYL'?UYL.ST:(ST[id]||{}).r||[];const i=R.findIndex(r=>r[0]==='Fenerbahçe');if(i<0)return'';const r=R[i];
  return`<button class="fi flg" data-fgo="${id==='UYL'?'U19':id}"><span class="fpos"><b>${i+1}</b><small>sıra</small></span><span class="fin"><b>${esc(LNAME(id))}</b><small>${r[1]} maç · <b>${r[7]}</b> puan · ${r[5]-r[6]>0?'+':''}${r[5]-r[6]} averaj</small><small class="fil">${R.length} takım içinde · tabloyu aç ›</small></span></button>`}
function followCard(){const n=FOL.p.length+FOL.t.length+FOL.l.length;
  if(!n)return`<section class="card fcard fempty"><p>${STAR}<span><b>Takip etmeye başla.</b> Oyuncu, takım ve lig sayfalarındaki <b>Takip et</b> düğmesine bas; takip ettiklerin burada, ana sayfanın en üstünde görünsün.</span></p></section>`;
  const items=[...FOL.t.filter(c=>CATS.includes(c)).sort((a,b)=>CATS.indexOf(a)-CATS.indexOf(b)).map(fTeam),...FOL.p.map(fPlayer),...FOL.l.map(fLeague)].join('');
  return`<section class="card fcard"><h2>Takip ettiklerin<span>${n} · bu cihazda</span></h2><div class="fgrid">${items}</div></section>`}

/* ===== Hesap: sadece Google ile giriş. Google'dan e-posta/ad/fotoğraf saklanmaz; profil fotoğrafını kullanıcı kendisi yükler. ===== */
const GCID='1097890867763-78n1u5369ebec9u1b543g4pq75jptet4.apps.googleusercontent.com';
const HAPI='/api/hesap';
let TOK=(()=>{try{return localStorage.getItem('fk_oturum')||''}catch(e){return''}})();
let UYE=null;
function tokYaz(t){TOK=t||'';try{t?localStorage.setItem('fk_oturum',t):localStorage.removeItem('fk_oturum')}catch(e){}}
async function hapi(yol,m='GET',body){const r=await fetch(HAPI+(yol?'/'+yol:''),{method:m,headers:{'content-type':'application/json',...(TOK?{authorization:'Bearer '+TOK}:{})},body:body?JSON.stringify(body):undefined});let j={};try{j=await r.json()}catch(e){}if(r.status===401&&yol!=='giris'){tokYaz('');UYE=null;hBtn()}return{s:r.status,...j}}
let _ts=0;function takipGonder(){if(!TOK)return;clearTimeout(_ts);_ts=setTimeout(()=>hapi('takip','PUT',FOL).catch(()=>{}),600)}
const CAM='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>';
function avH(big){const c='hav'+(big?' big':''),f=UYE&&UYE.foto;return f&&/^data:image\/(webp|jpeg);base64,[A-Za-z0-9+/=]+$/.test(f)?`<span class="${c} hfo"><img src="${f}" alt=""></span>`:`<span class="${c}">${esc(((UYE&&UYE.ad)||'?').slice(0,1).toLocaleUpperCase('tr'))}</span>`}
function hBtn(){const sr=document.querySelector('.brand .sr');if(!sr)return;let b=document.getElementById('hbtn');if(!b){b=document.createElement('button');b.id='hbtn';b.className='hbtn';b.setAttribute('data-hesap','');sr.prepend(b)}
  if(TOK&&UYE&&UYE.ad){b.innerHTML=`${avH()}<span class="hl">${esc(UYE.ad)}</span>`;b.title='Hesabın'}
  else if(TOK){b.innerHTML=`<span class="hav">•</span><span class="hl">Hesabın</span>`;b.title='Hesabın'}
  else{b.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg><span class="hl">Giriş yap</span>`;b.title='Giriş yap'}}
const GIZ=`<p>FK Maç Merkezi'nde hesap açmak isteğe bağlıdır. Hesapsız da her şeyi görebilir, takip ettiklerini o cihazda saklayabilirsin.</p>
<p><b>Ne saklıyoruz?</b> Google ile giriş yaptığında Google bize senin kim olduğunu doğrular. Biz bundan sadece <b>tek yönlü şifrelenmiş bir kimlik numarası</b> üretip saklarız. Bunun yanında seçtiğin <b>kullanıcı adı</b> ve <b>takip listen</b> durur. Kendin bir <b>profil fotoğrafı</b> eklersen onu da küçültülmüş hâliyle saklarız; fotoğraf telefonunda küçültülürken içindeki konum ve cihaz bilgileri silinir.</p>
<p><b>Ne saklamıyoruz?</b> E-posta adresin, adın, Google profil fotoğrafın ve şifren. Şifreni zaten hiçbir zaman görmeyiz; giriş Google'ın kendi sayfasında olur.</p>
<p><b>Kim görebilir?</b> Takip listeni, kullanıcı adını ve profil fotoğrafını sadece sen görürsün; başkalarına gösterilmez. Veriler Cloudflare'in sunucularında tutulur.</p>
<p><b>Silme:</b> Profil fotoğrafını istediğin zaman kaldırabilirsin. "Hesabımı sil" düğmesi hesabını ve bütün verilerini kalıcı olarak hemen siler.</p>
<p class="note">FK Maç Merkezi resmî bir Fenerbahçe sitesi değildir; FutureKanarya taraftar projesidir. Sorular için: futurekanarya@gmail.com</p>`;
let gsiP=null;function gsiYukle(){if(window.google&&google.accounts&&google.accounts.id)return Promise.resolve();if(gsiP)return gsiP;gsiP=new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.async=1;s.onload=ok;s.onerror=()=>{gsiP=null;no()};document.head.appendChild(s)});return gsiP}
const jwtYuk=t=>{try{return JSON.parse(decodeURIComponent(escape(atob(t.split('.')[1].replace(/-/g,'+').replace(/_/g,'/')))))}catch(e){return{}}};
const adOner=c=>{const n=(jwtYuk(c).given_name||'taraftar').toLocaleLowerCase('tr').replace(/[^\p{L}\p{N}]/gu,'').slice(0,12)||'taraftar';return n+(Math.floor(Math.random()*900)+100)};
async function gCred(resp){const st=document.getElementById('hst');if(st){st.className='rpst';st.textContent='Giriş yapılıyor…'}
  const r=await hapi('giris','POST',{credential:resp.credential,takip:FOL}).catch(()=>({s:0}));
  if(!r.ok){if(st){st.className='rpst err';st.textContent=r.hata==='veritabani-yok'||r.hata==='google-ayarsiz'?'Hesap sistemi henüz kurulmadı.':'Giriş yapılamadı, tekrar dener misin?'}return}
  tokYaz(r.token);UYE=r.uye;FOL=temizF(r.uye.takip);fsave();hBtn();render();
  if(r.yeni)return hAdSor(adOner(resp.credential),true);hesapAc();ftoast('Giriş yapıldı · takiplerin her cihazda')}
const temizF=v=>({p:(v&&v.p)||[],t:(v&&v.t)||[],l:(v&&v.l)||[]});
function hAdSor(oneri,ilk){openSheet(`<div class="ph"><button class="back" data-hkapat>✕ Kapat</button><h3 style="margin:14px 0 4px">${ilk?'Hoş geldin!':'Kullanıcı adı'}</h3><p>${ilk?'Kendine bir kullanıcı adı seç. Sadece sen göreceksin; istediğin zaman değiştirebilirsin.':'Yeni kullanıcı adını yaz.'}</p></div><div class="pb"><section class="card hsc"><label class="hlab">Kullanıcı adı<input id="hadi" maxlength="20" autocomplete="off" value="${esc(oneri||'')}"></label><p class="note">3–20 karakter: harf, rakam, alt çizgi, nokta ya da tire.</p><button class="btn pri" id="hadk">Kaydet</button><p class="rpst" id="hst" role="status"></p></section></div>`);setTimeout(()=>document.getElementById('hadi')?.focus(),50)}
async function hAdKaydet(){const v=document.getElementById('hadi').value.trim(),st=document.getElementById('hst');const r=await hapi('profil','PUT',{ad:v}).catch(()=>({}));
  if(r.ok){UYE={...(UYE||{}),ad:r.ad};hBtn();hesapAc();ftoast('Kaydedildi');return}
  st.className='rpst err';st.textContent=r.hata==='ad-alinmis'?'Bu ad alınmış, başka bir tane dener misin?':r.hata==='ad-gecersiz'?'3–20 karakter; harf, rakam, _ . - kullanabilirsin.':'Kaydedilemedi.'}
function hesapAc(){
  if(!TOK){openSheet(`<div class="ph"><button class="back" data-hkapat>✕ Kapat</button><h3 style="margin:14px 0 4px">Giriş yap</h3><p>Takip ettiğin oyuncular, takımlar ve ligler telefonunda ve bilgisayarında aynı olsun.</p></div><div class="pb"><section class="card hsc"><div id="gbtn" class="gbtn">${GCID?'<p class="note">Google yükleniyor…</p>':'<p class="note">Google ile giriş çok yakında açılacak.</p>'}</div><p class="rpst" id="hst" role="status"></p><p class="hguv">🔒 Google'daki e-postanı, adını ve fotoğrafını kaydetmiyoruz. Şifren hiçbir zaman bize gelmez.</p><button class="lnk" data-gizlilik>Gizlilik: neyi saklıyoruz? ›</button></section></div>`);
    if(GCID)gsiYukle().then(()=>{google.accounts.id.initialize({client_id:GCID,callback:gCred,auto_select:false,itp_support:true,use_fedcm_for_button:true});const g=document.getElementById('gbtn');if(!g)return;g.innerHTML='';google.accounts.id.renderButton(g,{theme:'filled_black',size:'large',shape:'pill',text:'continue_with',locale:'tr',width:280})}).catch(()=>{const g=document.getElementById('gbtn');if(g)g.innerHTML='<p class="note">Google yüklenemedi. Reklam/izleyici engelleyici açıksa bu site için kapatıp tekrar dene.</p>'});
    return}
  const n=FOL.p.length+FOL.t.length+FOL.l.length;
  openSheet(`<div class="ph"><button class="back" data-hkapat>✕ Kapat</button><div class="hhd"><button class="havb" data-hfoto aria-label="Profil fotoğrafı ${UYE&&UYE.foto?'değiştir':'ekle'}">${avH(1)}<span class="hcam">${CAM}</span></button><div><h3 style="margin:0">${esc((UYE&&UYE.ad)||'Hesabın')}</h3><p>Google ile giriş yapıldı</p></div></div></div>
  <div class="pb"><section class="card hsc"><h2>Takip ettiklerin</h2><p>${n?`<b>${FOL.t.length}</b> takım · <b>${FOL.p.length}</b> oyuncu · <b>${FOL.l.length}</b> lig. Telefonunda ve bilgisayarında aynı.`:'Henüz bir şey takip etmiyorsun. Oyuncu, takım ve lig sayfalarındaki ⭐ Takip et düğmesine bas.'}</p><button class="btn sm" data-go="ALL">Ana sayfada gör</button></section>
  <section class="card hsc"><h2>Bildirimler</h2><p class="note" style="margin:0">Takip ettiklerinin maç sonucu ve golleri için telefon bildirimleri yakında.</p></section>
  <section class="card hsc"><h2>Hesap</h2><div class="hbt"><button class="btn sm" data-hfoto>${UYE&&UYE.foto?'Fotoğrafı değiştir':'Profil fotoğrafı ekle'}</button>${UYE&&UYE.foto?'<button class="btn sm" data-hfsil>Fotoğrafı kaldır</button>':''}<button class="btn sm" data-hadi>✎ Kullanıcı adını değiştir</button><button class="btn sm" data-gizlilik>Gizlilik</button><button class="btn sm" data-hcikis>Çıkış yap</button><button class="btn sm hsil" data-hsil>Hesabımı sil</button></div><p class="rpst" id="hst" role="status"></p></section></div>`)}
function gizAc(){openSheet(`<div class="ph"><button class="back" data-hgeri>← Geri</button><h3 style="margin:14px 0 0">Gizlilik</h3></div><div class="pb"><section class="card hsc gz">${GIZ}</section></div>`)}
async function hCikis(){await hapi('cikis','POST').catch(()=>{});tokYaz('');UYE=null;hBtn();shut();ftoast('Çıkış yapıldı · takiplerin bu cihazda kaldı')}
async function hSil(b){if(!b.dataset.emin){b.dataset.emin=1;b.textContent='Emin misin? Kalıcı olarak silinecek — tekrar bas';return}
  const r=await hapi('','DELETE').catch(()=>({}));if(r.ok){tokYaz('');UYE=null;hBtn();shut();ftoast('Hesabın ve verilerin silindi')}else{const st=document.getElementById('hst');st.className='rpst err';st.textContent='Silinemedi, tekrar dener misin?'}}
/* Profil fotoğrafı: telefonda kare kırpılır, 192 px'e küçültülür (EXIF/konum silinir), en çok ~46 KB */
let FK=null;
function fotoSec(){let i=document.getElementById('hfin');if(!i){i=document.createElement('input');i.type='file';i.accept='image/*';i.id='hfin';i.hidden=true;i.addEventListener('change',()=>{const f=i.files&&i.files[0];i.value='';if(f)fotoAc(f)});document.body.appendChild(i)}i.click()}
async function fotoAc(file){
  if(file.type&&!/^image\//.test(file.type))return ftoast('Bu bir fotoğraf dosyası değil');
  if(file.size>30e6)return ftoast('Fotoğraf çok büyük');
  let im;try{const url=await new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=no;r.readAsDataURL(file)});
    im=await new Promise((ok,no)=>{const g=new Image();g.onload=()=>ok(g);g.onerror=no;g.src=url})}catch(e){return ftoast('Bu fotoğraf açılamadı, başka bir tane dener misin?')}
  const w=im.naturalWidth,h=im.naturalHeight;if(!w||!h)return ftoast('Bu fotoğraf açılamadı');
  FK={im,w,h,k:Math.min(w,h),z:1,cx:w/2,cy:h/2};
  openSheet(`<div class="ph"><button class="back" data-hgeri>← Geri</button><h3 style="margin:14px 0 4px">Profil fotoğrafı</h3><p>Sürükleyerek ortala, kaydırıcıyla yakınlaştır.</p></div><div class="pb"><section class="card hsc"><div class="fkir"><canvas id="fkc" width="480" height="480" aria-label="Fotoğraf önizleme"></canvas></div><label class="fkz">Yakınlaştır<input type="range" id="fkz" min="1" max="4" step="0.01" value="1"></label><button class="btn pri" id="fkk">Kaydet</button><p class="rpst" id="hst" role="status"></p></section></div>`);
  const c=document.getElementById('fkc');let d=null;
  c.addEventListener('pointerdown',e=>{d={x:e.clientX,y:e.clientY};c.setPointerCapture(e.pointerId)});
  c.addEventListener('pointermove',e=>{if(!d)return;const s=FK.k/FK.z/c.clientWidth;FK.cx-=(e.clientX-d.x)*s;FK.cy-=(e.clientY-d.y)*s;d={x:e.clientX,y:e.clientY};fkCiz()});
  const bit=()=>{d=null};c.addEventListener('pointerup',bit);c.addEventListener('pointercancel',bit);
  c.addEventListener('wheel',e=>{e.preventDefault();FK.z=Math.min(4,Math.max(1,FK.z*(e.deltaY<0?1.08:1/1.08)));document.getElementById('fkz').value=FK.z;fkCiz()},{passive:false});
  document.getElementById('fkz').addEventListener('input',e=>{FK.z=+e.target.value;fkCiz()});
  fkCiz()}
function fkKare(){const s=FK.k/FK.z;FK.cx=Math.min(FK.w-s/2,Math.max(s/2,FK.cx));FK.cy=Math.min(FK.h-s/2,Math.max(s/2,FK.cy));return[FK.cx-s/2,FK.cy-s/2,s]}
function fkCiz(){const c=document.getElementById('fkc');if(!c||!FK)return;const[x,y,s]=fkKare(),g=c.getContext('2d');g.imageSmoothingQuality='high';g.clearRect(0,0,c.width,c.height);g.drawImage(FK.im,x,y,s,s,0,0,c.width,c.height)}
function fkCikti(){const[x,y,s]=fkKare(),S=192;let src=FK.im,sx=x,sy=y,ss=s;
  while(ss>S*2){const n=Math.max(S,Math.round(ss/2)),t=document.createElement('canvas');t.width=t.height=n;const g=t.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(src,sx,sy,ss,ss,0,0,n,n);src=t;sx=sy=0;ss=n}
  const c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d');g.imageSmoothingQuality='high';g.fillStyle='#06103f';g.fillRect(0,0,S,S);g.drawImage(src,sx,sy,ss,ss,0,0,S,S);
  for(const q of[.86,.76,.62,.48]){let u=c.toDataURL('image/webp',q);if(!u.startsWith('data:image/webp'))u=c.toDataURL('image/jpeg',q);const b=Uint8Array.from(atob(u.slice(u.indexOf(',')+1)),ch=>ch.charCodeAt(0));if(b.length<=46000)return{tip:u.slice(5,u.indexOf(';')),b}}return null}
async function fotoKaydet(btn){if(!FK)return;const st=document.getElementById('hst');btn.disabled=true;st.className='rpst';st.textContent='Kaydediliyor…';
  const o=fkCikti();let r={};if(o)r=await fetch(HAPI+'/foto',{method:'PUT',headers:{'content-type':o.tip,authorization:'Bearer '+TOK},body:o.b}).then(x=>x.json()).catch(()=>({}));
  btn.disabled=false;if(r.ok){UYE={...(UYE||{}),foto:r.foto};FK=null;hBtn();hesapAc();ftoast('Profil fotoğrafın kaydedildi');return}
  if(r.hata==='oturum-yok'){tokYaz('');UYE=null;hBtn()}st.className='rpst err';st.textContent='Kaydedilemedi, tekrar dener misin?'}
async function fotoSil(){const r=await hapi('foto','DELETE').catch(()=>({}));if(r.ok){UYE={...(UYE||{}),foto:null};hBtn();hesapAc();ftoast('Fotoğraf kaldırıldı')}else ftoast('Kaldırılamadı, tekrar dener misin?')}
document.addEventListener('click',e=>{
  const x=e.target.closest('[data-hesap],[data-hkapat],[data-hgeri],[data-gizlilik],[data-hadi],[data-hcikis],[data-hsil],#hadk,[data-hfoto],[data-hfsil],#fkk');if(!x)return;e.preventDefault();e.stopPropagation();
  if(x.hasAttribute('data-hesap'))return hesapAc();if(x.hasAttribute('data-hkapat'))return shut();if(x.hasAttribute('data-hgeri'))return hesapAc();
  if(x.hasAttribute('data-gizlilik'))return gizAc();if(x.hasAttribute('data-hadi'))return hAdSor(UYE&&UYE.ad);if(x.id==='hadk')return hAdKaydet();
  if(x.hasAttribute('data-hcikis'))return hCikis();if(x.hasAttribute('data-hsil'))return hSil(x);
  if(x.hasAttribute('data-hfoto'))return fotoSec();if(x.hasAttribute('data-hfsil'))return fotoSil();if(x.id==='fkk')return fotoKaydet(x)},true);
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='hadi')hAdKaydet()});
async function hesapBasla(){hBtn();if(!TOK)return;const r=await hapi('ben').catch(()=>null);if(r&&r.ok){UYE=r.uye;const yerel=FOL;FOL=temizF(r.uye.takip);fsave();hBtn();if(JSON.stringify(yerel)!==JSON.stringify(FOL))render()}}
function _render(){render.ready=1;head();const v=document.getElementById('view');v.innerHTML=tab==='genel'?genel():tab==='puan'?puan():tab==='maclar'?maclar():tab==='kadro'?kadroV():tab==='oyuncu'?oyuncu():tab==='uyl'?uyl():takim()}
const sheet=document.getElementById('sheet'),panel=document.getElementById('panel'),stack=[];
function openSheet(h){panel.innerHTML=h;if(!sheet.open)sheet.showModal();sheet.scrollTop=0;panel.querySelector('.back')?.focus()}
function shut(){stack.length=0;if(sheet.open)sheet.close()}
function back(){stack.pop();if(stack.length){const[t,x]=stack.pop();t==='m'?showMatch(x):t==='u'?showUyl(x):t==='t'?showUylTable():t==='x'?showUp(x):t==='r'?report(x):showPlayer(x)}else shut()}

function snipRows(T,a,b,o){const keep=new Set();[a,b].forEach(i=>{for(let k=i-1;k<=i+1;k++)if(k>=0&&k<T.length)keep.add(k)});const ix=[...keep].sort((x,y)=>x-y);let prev=-1,h='';ix.forEach(i=>{if(prev>=0&&i>prev+1)h+=`<tr class="gap"><td colspan="5">⋯</td></tr>`;prev=i;const rr=T[i],me=norm(rr[0])===norm('Fenerbahçe'),ot=norm(rr[0])===norm(o);h+=`<tr class="${me?'me':''}${ot?' ot':''}"><td>${i+1}</td><td><span class="tn">${tb(rr[0],'mini')}${esc(rr[0])}</span></td><td>${rr[1]}</td><td>${rr[5]-rr[6]>0?'+':''}${rr[5]-rr[6]}</td><td><b>${rr[7]}</b></td></tr>`});return h}
function stRow(u){const T=u.uyl?UYL.ST:(ST[u.c]||{}).r||[];const f=n=>{const i=T.findIndex(r=>norm(r[0])===norm(n));return i<0?null:{i,r:T[i]}};return{T,fb:f('Fenerbahçe'),op:f(u.o)}}
const BR={uyl1:'FB TV',uyl4:'FB TV'};
function oppForm(c,uyl,team,beforeW){const R=(uyl?FORM.UYL:FORM[c])||[];const t=norm(team);return R.filter(r=>(norm(r[1])===t||norm(r[2])===t)&&(beforeW==null||r[0]<beforeW)).sort((a,b)=>a[0]-b[0]).slice(-5).map(r=>{const hm=norm(r[1])===t,ts=hm?r[3]:r[4],os=hm?r[4]:r[3];return{o:hm?r[2]:r[1],s:r[3]+'-'+r[4],r:ts>os?'W':ts<os?'L':'D',w:r[0]}})}
function formCard(fbL,opp,opL,sub){const fbH=fbL.map(m=>`<button class="fm ${res(m)}" ${m.uyl?'data-u':'data-m'}="${m.id}" title="${esc(m.o)} · ${m.d.slice(0,5)}">${tb(m.o,'mini')}<span>${m.h?m.fb+'-'+m.op:m.op+'-'+m.fb}</span></button>`).join('');
  const opH=opL.map(x=>`<span class="fm ${x.r}" title="${esc(x.o)} · ${x.w}. hafta">${tb(x.o,'mini')}<span>${x.s}</span></span>`).join('');
  const row=(t,h)=>`<div class="frow"><span class="frt">${tb(t,'mini')}<b>${esc(t)}</b></span>${h?`<div class="fmr">${h}</div>`:'<p class="note" style="margin:0">Maç yok.</p>'}</div>`;
  return`<section class="card"><h2>Form<span>${sub}</span></h2>${row('Fenerbahçe',fbH)}${row(opp,opH)}</section>`}
function yayinCard(key,uyl,h,played){const ch=BR[key];
  return`<section class="card yay"><span class="yayi" aria-hidden="true"></span><div><b>${ch?esc(ch):played?'Yayın bilgisi yok':'Yayın bilgisi henüz açıklanmadı'}</b><small>${ch?(played?'Maç bu kanaldan canlı yayınlandı.':'Canlı yayın'):uyl&&h?'İç saha UEFA Gençlik Ligi maçlarımız FB TV’den yayınlandı.':'Akademi maçlarının yayın bilgisi genelde maç gününe yakın açıklanır.'}</small></div></section>`}
function showUp(k){
  stack.push(['x',k]);const u=UPS[+k];if(!u)return;
  const h=u.h?'Fenerbahçe':u.o,a=u.h?u.o:'Fenerbahçe',dt=pd(u.d),lig=u.uyl?'UEFA Gençlik Ligi':LIG[u.c];
  const form=allM(u.c).filter(m=>m.fb!=null).slice(-5);
  const formHTML=form.map(m=>`<button class="fm ${res(m)}" ${m.uyl?'data-u':'data-m'}="${m.id}" title="${esc(m.o)} · ${m.d.slice(0,5)}">${tb(m.o,'mini')}<span>${m.h?m.fb+'-'+m.op:m.op+'-'+m.fb}</span></button>`).join('');
  const {T,fb,op}=stRow(u);
  let cmp='',tab='';
  if(fb&&op){
    const pm=(x,i)=>x.r[1]?(x.r[i]/x.r[1]).toFixed(2):'–';
    const rows=[['Sıra',fb.i+1+'.',op.i+1+'.',fb.i<op.i?1:fb.i>op.i?-1:0],['Puan',fb.r[7],op.r[7],Math.sign(fb.r[7]-op.r[7])],['Galibiyet',fb.r[2],op.r[2],Math.sign(fb.r[2]-op.r[2])],['Beraberlik',fb.r[3],op.r[3],0],['Mağlubiyet',fb.r[4],op.r[4],Math.sign(op.r[4]-fb.r[4])],['Maç başına gol',pm(fb,5),pm(op,5),Math.sign(fb.r[5]/fb.r[1]-op.r[5]/op.r[1])],['Maç başına yenen gol',pm(fb,6),pm(op,6),Math.sign(op.r[6]/op.r[1]-fb.r[6]/fb.r[1])],['Averaj',(fb.r[5]-fb.r[6]>0?'+':'')+(fb.r[5]-fb.r[6]),(op.r[5]-op.r[6]>0?'+':'')+(op.r[5]-op.r[6]),Math.sign((fb.r[5]-fb.r[6])-(op.r[5]-op.r[6]))]];
    cmp=`<section class="card"><h2>Sezon karşılaştırması<span>${u.uyl?'UEFA Gençlik Ligi':'lig'} · ${fb.r[1]} ve ${op.r[1]} maç</span></h2><div class="cmp"><div class="cmph">${tb('Fenerbahçe','mini')}<span></span>${tb(u.o,'mini')}</div>${rows.map(([l,x,y,w])=>`<div class="cmpr"><b class="${w>0?'win':''}">${x}</b><span>${l}</span><b class="${w<0?'win':''}">${y}</b></div>`).join('')}</div></section>`;
    tab=`<section class="card"><h2>Puan durumu<span>${esc(lig)}</span></h2><div class="scroll"><table class="snip"><thead><tr><th>#</th><th>Takım</th><th>O</th><th>+/-</th><th>P</th></tr></thead><tbody>${snipRows(T,fb.i,op.i,u.o)}</tbody></table></div></section>`;
  }
  const vs=allM('ALL').filter(m=>m.fb!=null&&norm(m.o)===norm(u.o)).reverse();
  const vsHTML=vs.length?vs.map(m=>{const hm=m.h?'Fenerbahçe':m.o,aw=m.h?m.o:'Fenerbahçe';return`<button class="hr" ${m.uyl?'data-u':'data-m'}="${m.id}"><span class="hcat">${m.c}</span>${CL(m,'cl xs')}<span class="hrt">${tb(hm,'mini')}<span class="sc ${res(m)}">${m.h?m.fb+' - '+m.op:m.op+' - '+m.fb}</span>${tb(aw,'mini')}</span><span class="hro"></span><span class="hrd">${m.d.slice(0,5)}</span></button>`}).join(''):`<p class="note" style="margin:0">Bu sezon akademi takımlarımız ${esc(u.o)} ile henüz karşılaşmadı.</p>`;
  openSheet(`<div class="ph"><button class="back" id="bk">← Geri</button>
   <div class="uph"><span class="upm"><span class="hcat">${u.c}</span>${CL(u,'cl sm')}<span>${esc(lig)}${u.w?' · '+u.w+'. hafta':''}</span></span>
   <div class="upt"><div class="tm">${tb(h)}<b>${esc(h)}</b></div><div class="upc"><span class="upk">${esc(u.t)}</span><span>${GUNU[dt.getDay()]}, ${dt.getDate()} ${AYK[dt.getMonth()]}</span><small>${u.h?'İç saha':'Deplasman'}</small></div><div class="tm">${tb(a)}<b>${esc(a)}</b></div></div>
   ${u.n?`<p class="upn">${esc(u.n)}</p>`:''}</div></div>
   <div class="pb">
   ${yayinCard(u.uyl?'u:'+u.o:u.id,u.uyl,u.h,false)}
   ${formCard(form,u.o,oppForm(u.c,u.uyl,u.o),(u.uyl?'UEFA Gençlik Ligi · ':'')+'son 5 maç')}
   ${cmp}${tab}
   <section class="card"><h2>Bu sezon ${esc(u.o)} maçları<span>tüm akademi</span></h2><div class="hrs">${vsHTML}</div></section>
   ${u.id?`<p class="note" style="text-align:center"><a class="lnk" href="https://www.tff.org/Default.aspx?pageID=29&amp;macId=${u.id}" target="_blank" rel="noopener">TFF maç sayfası ↗</a></p>`:''}
   </div>`);
}
const mnum=x=>{if(typeof x==='number')return x;const s=String(x??'');const p=s.match(/^(\d+)(?:\+(\d+))?/);return p?+p[1]+(p[2]?+p[2]/100:0):null};
function playedData(kind,id){
  if(kind==='u'){const m=UYL.M.find(x=>x.id===id);if(!m)return null;const ap=UA.filter(a=>a.m===id);const fbs=new Set(ap.map(a=>a.p));
    const nOf=n=>{const k={};A.forEach(a=>{if(a.p===n&&a.no&&MID[a.m].c==='U19')k[a.no]=(k[a.no]||0)+1});return(Object.entries(k).sort((x,y)=>y[1]-x[1])[0]||[''])[0]};
    return{m,c:'U19',uyl:1,lig:'UEFA Gençlik Ligi',dur:90,td:'Mustafa Ertem',ref:'',src:['UEFA.com','https://www.uefa.com/uefayouthleague/'],rep:'uyl|'+id,
      G:m.g.map(g=>({mi:String(g[0]),n:mnum(g[0]),p:g[1],fb:!!g[2],note:g[3]||''})),
      C:m.c.map(c=>({mi:String(c[0]),n:mnum(c[0]),p:c[1],k:c[2],fb:fbs.has(c[1])})),
      ap:ap.map(a=>({...a,no:nOf(a.p)})),S:(()=>{const by={};m.sub.forEach(([t,o,i])=>{(by[t]=by[t]||[]).push([o,i])});return Object.entries(by).map(([t,ps])=>({n:+t,pairs:ps}))})()}}
  const m=MID[id];if(!m)return null;const ap=A.filter(a=>a.m===id);const C=DATA.C.filter(c=>c.m===id).map(c=>({mi:c.mi,n:mnum(c.mi),p:c.p,k:c.k,fb:c.fb}));
  const red=new Set(C.filter(c=>c.fb&&c.k!=='sarı').map(c=>c.p+'|'+Math.round(c.n)));
  const ins={},outs={};ap.forEach(a=>{if(!a.xi&&a.pl&&a.in!=null)(ins[a.in]=ins[a.in]||[]).push(a.p);if(a.out!=null&&!red.has(a.p+'|'+a.out))(outs[a.out]=outs[a.out]||[]).push(a.p)});
  const S=Object.keys(ins).map(t=>{const i=ins[t],o=outs[t]||[];return i.length===1&&o.length===1?{n:+t,pairs:[[o[0],i[0]]]}:{n:+t,grp:{i,o}}}).sort((a,b)=>a.n-b.n);
  return{m,c:m.c,uyl:0,lig:LIG[m.c],dur:(m.c==='U14'||m.c==='U15')?80:90,td:m.td,ref:m.ref,src:['TFF',`https://www.tff.org/Default.aspx?pageID=29&macId=${encodeURIComponent(m.id)}`],rep:'match|'+id,
    G:DATA.G.filter(g=>g.m===id).map(g=>({mi:g.mi||'',n:g.n??mnum(g.mi),p:g.p,pid:g.pid,fb:g.fb,own:g.own,pen:g.k==='P',ig:g.ig})).sort((a,b)=>(a.n??999)-(b.n??999)),
    C,ap,S}
}
function showUylTable(){stack.push(['t','uyl']);openSheet(`<div class="ph"><button class="back" id="bk">← Geri</button><div class="uph"><span class="upm">${CL({uyl:1},'cl sm')}<span>UEFA Gençlik Ligi 2026/27 · lig aşaması</span></span><h3 class="rph" style="margin:0">Puan durumu</h3></div></div><div class="pb"><section class="card">${uylTable(false)}</section></div>`)}
function showPlayed(kind,id){
  const D=playedData(kind,id);if(!D){return}stack.push([kind==='u'?'u':'m',id]);
  const{m,G,C,ap,S,dur}=D,half=dur/2,hm=m.h,H=hm?'Fenerbahçe':m.o,AW=hm?m.o:'Fenerbahçe',hs=hm?m.fb:m.op,as=hm?m.op:m.fb,dt=pd(m.d),r=res(m);
  const side=fb=>fb===hm?'L':'R';
  // değişiklik eşleşmeleri
  const sIn={},sOut={};S.forEach(s=>{if(s.pairs)s.pairs.forEach(([o,i])=>{sIn[i]={n:s.n,w:o};sOut[o]={n:s.n,w:i}});else{s.grp.i.forEach(i=>sIn[i]={n:s.n,g:s.grp.o});s.grp.o.forEach(o=>sOut[o]={n:s.n,g:s.grp.i})}});
  // başlık golcüleri
  const scl=fb=>{const k=[];G.filter(g=>g.fb===fb).forEach(g=>{const nm=g.p+(g.own?' (k.k.)':'');let e=k.find(x=>x.p===nm);if(!e)k.push(e={p:nm,t:[]});if(g.mi)e.t.push(g.mi+"'"+(g.pen?' P':''))});return k.map(e=>`<li>${esc(e.p)}${e.t.length?` <span>${e.t.join(', ')}</span>`:''}</li>`).join('')};
  const gL=scl(hm),gR=scl(!hm);
  // olay akışı
  const allT=G.every(g=>g.n!=null);let hh=0,aa=0;
  const ev=[];G.filter(g=>g.n!=null).forEach(g=>ev.push({n:g.n,t:'g',g}));C.filter(c=>c.n!=null).forEach(c=>ev.push({n:c.n,t:'c',c}));S.forEach(s=>ev.push({n:s.n+.001,t:'s',s}));
  ev.sort((a,b)=>a.n-b.n||(a.t==='g'?-1:1));
  const nm=(p,fb)=>fb?`<button class="txp" data-p="${esc(p)}">${esc(p)}</button>`:`<span class="txp">${esc(p)}</span>`;
  const row=(n,mi,sd,body,cls='')=>`<div class="txr ${cls}">${sd==='L'?`<div class="txl">${body}</div>`:'<div></div>'}<span class="txm">${esc(mi)}'</span>${sd==='R'?`<div class="txv">${body}</div>`:'<div></div>'}</div>`;
  let htDone=false,out='';const ht=()=>{if(htDone)return'';htDone=true;const gh=G.filter(g=>g.n!=null&&g.n<=half+.5);const a=gh.filter(g=>g.fb===hm).length,b=gh.length-a;return`<div class="txs"><span>Devre arası${allT?` · ${a} - ${b}`:''}</span></div>`};
  ev.forEach(e=>{if(e.n>=half+1)out+=ht();
    if(e.t==='g'){const g=e.g;g.fb===hm?hh++:aa++;const tags=[g.pen?'penaltı':'',g.own?'kendi kalesine':'',g.note||''].filter(Boolean).join(' · '),sc=allT?`<b class="txsc">${hh} - ${aa}</b>`:'';
      out+=row(e.n,g.mi,side(g.fb),`<span class="txi gl" aria-label="gol"></span><span class="txb">${nm(g.pid||g.p,g.fb&&!g.own)}${sc||tags?`<small>${sc}${sc&&tags?' · ':''}${esc(tags)}</small>`:''}</span>`,'g')}
    else if(e.t==='c'){const c=e.c,red=c.k!=='sarı';out+=row(e.n,c.mi,side(c.fb),`<span class="${red?'rcd':'yc'}" aria-label="${esc(c.k)} kart"></span><span class="txb">${nm(c.p,c.fb)}<small>${red?(/ikinci|2/.test(c.k)?'ikinci sarıdan kırmızı':'kırmızı kart'):'sarı kart'}</small></span>`)}
    else{const s=e.s;const body=s.pairs?s.pairs.map(([o,i])=>`<span class="txsub"><span class="in">${nm(i,1)}</span><span class="out">${nm(o,1)}</span></span>`).join(''):`<span class="txsub"><span class="in">${s.grp.i.map(i=>nm(i,1)).join('')}</span><span class="out">${s.grp.o.map(o=>nm(o,1)).join('')}</span><small>aynı anda ${s.grp.i.length} değişiklik</small></span>`;
      out+=row(s.n,String(s.n),side(true),`<span class="txb" aria-label="oyuncu değişikliği">${body}</span>`,'s')}});
  if(ev.length)out+=ht();
  const untimed=G.filter(g=>g.n==null);
  const evHTML=ev.length?`<div class="tx">${out}<div class="txs"><span>Maç sonu · ${hs} - ${as}</span></div></div>${untimed.length?`<p class="note">Dakikası bilinmeyen gol: ${untimed.map(g=>esc(g.p)+(g.fb?'':' ('+esc(m.o)+')')).join(', ')}</p>`:''}`:'<p class="note" style="margin:0">Bu maçın olayları yayımlanmadı.</p>';
  const miss=m.fb!=null&&G.filter(g=>!g.fb).length<m.op?'<p class="note">Rakip golcülerinin bir kısmı kaynakta yok.</p>':'';
  // kadro
  const gOf=n=>G.filter(g=>g.fb&&!g.own&&(g.pid||g.p)===n).length,cOf=n=>C.filter(c=>c.fb&&c.p===n);
  const xi=ap.filter(a=>a.xi).sort((a,b)=>(+a.no||99)-(+b.no||99)),sb=ap.filter(a=>!a.xi&&a.pl).sort((a,b)=>a.in-b.in),un=ap.filter(a=>!a.xi&&!a.pl);
  const pr=(a,sub)=>{const g=gOf(a.p);return`<button data-p="${esc(a.p)}"><span class="no">${a.no||''}</span>${avi(a.p,'','av')}<span class="lun"><span>${esc(a.p)}${g?` <span title="gol"><i class="ball"></i>${g>1?'×'+g:''}</span>`:''}${cOf(a.p).map(k=>` <span class="${k.k==='sarı'?'yc':'rcd'}" title="${esc(k.k)} ${esc(k.mi)}'"></span>`).join('')}</span>${sub||''}</span></button>`};
  const subL=(arr,x,lbl)=>x?`<small class="lus ${arr}"><b>${arr==='in'?'↑':'↓'} ${x.n}'</b>${x.w?` ${lbl}: ${esc(x.w)}`:x.g&&x.g.length?` aynı anda ${lbl}${x.g.length>1?'ler':''}: ${x.g.map(esc).join(', ')}`:''}</small>`:'';
  const sn=n=>{const w=n.split(' ');return w.length>1?w[0][0]+'. '+w[w.length-1]:n};
  const pl=(a,kind)=>{const g=gOf(a.p),cs=cOf(a.p),x=kind==='in'?sIn[a.p]:sOut[a.p];const card=cs.length?cs[cs.length-1]:null;
    return`<button class="pt" data-p="${esc(a.p)}" title="${esc(a.p)}"><span class="pta">${avi(a.p,'','av')}${g?`<i class="ptg" aria-label="${g} gol">${g>1?`<b>${g}</b>`:''}</i>`:''}${card?`<i class="ptc ${card.k==='sarı'?'yc':'rcd'}" aria-label="${esc(card.k)} kart"></i>`:''}${x?`<i class="pts ${kind}" aria-label="${kind==='in'?'oyuna girdi':'oyundan çıktı'} ${x.n}. dakika">${x.n}'</i>`:''}</span><span class="ptn"><em>${a.no||''}</em>${esc(sn(a.p))}</span>${kind==='in'&&x?`<small>${x.w?'↔ '+esc(sn(x.w)):x.g?'toplu değişiklik':''}</small>`:''}</button>`};
  const rowsP=['KL','DF','OS','FV'].map(k=>xi.filter(a=>{const q=POS[a.p]||'OS';return(q==='AY'?'OS':q)===k})).filter(r=>r.length);const rowsQ=[];rowsP.forEach(r=>{if(r.length>5){const h=Math.ceil(r.length/2);rowsQ.push(r.slice(0,h),r.slice(h))}else rowsQ.push(r)});
  const kad=ap.length?`<section class="card"><h2>Kadro<span>${esc(D.td||'')}</span></h2><div class="mpitch"><i class="pbx"></i><i class="pcc"></i>${rowsQ.map(r=>`<div class="prow">${r.map(a=>pl(a,'out')).join('')}</div>`).join('')}</div>
   <h3 class="subh">Oyuna girenler</h3>${sb.length?`<div class="pbench">${sb.map(a=>pl(a,'in')).join('')}</div>`:'<p class="note" style="margin:0">Değişiklik yok.</p>'}${un.length?`<p class="note">Yedekte kalanlar: ${un.map(a=>esc(a.p)).join(', ')}</p>`:''}<p class="pleg"><span><i class="ptg"></i>gol</span><span><i class="yc"></i>sarı</span><span><i class="rcd"></i>kırmızı</span><span><i class="pts out">dk</i>çıktı</span><span><i class="pts in">dk</i>girdi</span><span>Dizilim, oyuncuların sezon mevkisine göre.</span></p></section>`:`<section class="card"><p class="note" style="margin:0">Bu maçın kadrosu kaynakta yayımlanmadı.</p></section>`;
  // puan durumu + rakiple maçlar
  const {T,fb,op}=stRow({uyl:D.uyl,c:D.c,o:m.o});let tab='';
  if(fb&&op){    tab=`<section class="card"><h2>Puan durumu<span>${esc(D.lig)} · güncel</span></h2><div class="scroll"><table class="snip"><thead><tr><th>#</th><th>Takım</th><th>O</th><th>+/-</th><th>P</th></tr></thead><tbody>${snipRows(T,fb.i,op.i,m.o)}</tbody></table></div></section>`}
  const vs=allM('ALL').filter(x=>x.fb!=null&&norm(x.o)===norm(m.o)&&!(x.id===m.id&&!!x.uyl===!!D.uyl)).reverse();
  const vsHTML=vs.length?`<section class="card"><h2>Bu sezon ${esc(m.o)} maçları<span>tüm akademi</span></h2><div class="hrs">${vs.map(x=>{const a1=x.h?'Fenerbahçe':x.o,a2=x.h?x.o:'Fenerbahçe';return`<button class="hr" ${x.uyl?'data-u':'data-m'}="${x.id}"><span class="hcat">${x.c}</span>${CL(x,'cl xs')}<span class="hrt">${tb(a1,'mini')}<span class="sc ${res(x)}">${x.h?x.fb+' - '+x.op:x.op+' - '+x.fb}</span>${tb(a2,'mini')}</span><span class="hro"></span><span class="hrd">${x.d.slice(0,5)}</span></button>`}).join('')}</div></section>`:'';
  openSheet(`<div class="ph"><button class="back" id="bk">← Geri</button>
   <div class="uph"><span class="upm"><span class="hcat">${D.c}</span>${CL(m.uyl!=null?m:{uyl:D.uyl},'cl sm')}<span>${esc(D.lig)}${m.w?' · '+m.w+'. hafta':''}</span></span>
   <div class="upt"><div class="tm">${tb(H)}<b>${esc(H)}</b></div><div class="upc"><span class="upk ups">${m.fb==null?'–':hs+' - '+as}</span><span class="rsb ${r}">${m.fb==null?'Sonuç yok':{W:'Galibiyet',D:'Beraberlik',L:'Mağlubiyet'}[r]}</span><span>${GUNU[dt.getDay()]}, ${dt.getDate()} ${AYK[dt.getMonth()]}</span>${m.t?`<span>${esc(m.t)}</span>`:''}</div><div class="tm">${tb(AW)}<b>${esc(AW)}</b></div></div>
   ${gL||gR?`<div class="upg"><ul>${gL}</ul><span class="upgi" aria-hidden="true"></span><ul>${gR}</ul></div>`:''}</div></div>
   <div class="pb">
   ${yayinCard(D.uyl?id:id,D.uyl,m.h,true)}
   <section class="card"><h2>Maç olayları<span>${hm?'Fenerbahçe solda':'Fenerbahçe sağda'}</span></h2>${evHTML}${miss}</section>
   ${kad}${(()=>{const before=allM(D.c).filter(x=>x.fb!=null&&dk(x.d)<dk(m.d)).slice(-5);return formCard(before,m.o,oppForm(D.c,D.uyl,m.o,m.w),'maç öncesi son 5 maç')})()}${tab}${vsHTML}
   <section class="card"><h2>Maç bilgisi</h2><div class="kv"><span>Saha</span><b>${esc(m.v)||'–'}</b></div>${D.ref?`<div class="kv"><span>Hakem</span><b>${esc(D.ref)}</b></div>`:''}<div class="kv"><span>Teknik direktör</span><b>${esc(D.td)||'–'}</b></div><div class="kv"><span>Kaynak</span><b><a class="lnk" href="${D.src[1]}" target="_blank" rel="noopener">${D.src[0]} ↗</a></b></div></section><button class="btn wide" data-rep="${D.rep}">⚑ Bu maçta hata mı var? Bildir</button></div>`);
}
function showUyl(id){showPlayed('u',id)}
function showMatch(id){showPlayed('m',id)}
function showPlayer(n){
  stack.push(['p',n]);const P=players('ALL').find(p=>p.n===n);if(!P){stack.pop();return}
  const ap=A.filter(a=>a.p===n),ms=new Set(ap.map(a=>a.m));DATA.G.forEach(g=>{if(g.pid===n)ms.add(g.m)});
  const cats=[...P.cats].sort((a,b)=>CATS.indexOf(a)-CATS.indexOf(b));
  const rows=M.filter(m=>ms.has(m.id)).reverse().map(m=>{const a=ap.find(x=>x.m===m.id),g=DATA.G.filter(x=>x.m===m.id&&x.pid===n).length,c=DATA.C.filter(x=>x.m===m.id&&x.fb&&x.p===n);
    return`<tr data-m="${m.id}"><td>${m.c}</td><td>${m.d.slice(0,5)} · ${m.h?'':'@ '}${esc(m.o)}</td><td><span class="sc ${res(m)}">${m.fb==null?'?':m.fb+'-'+m.op}</span></td><td class="hide-s">${!a?'kadro yok':a.xi?'İlk 11':a.pl?'Girdi '+a.in+"'":'Yedek'}</td><td>${a&&a.pl?a.min:''}</td><td><b>${g||''}</b></td><td>${c.map(k=>`<span class="${k.k==='sarı'?'yc':'rcd'}"></span>`).join(' ')}</td></tr>`}).join('');
  const urows=UYL.M.filter(m=>UA.some(a=>a.m===m.id&&a.p===n)).slice().reverse().map(m=>{const a=UA.find(x=>x.m===m.id&&x.p===n),g=UG.filter(x=>x.m===m.id&&x.pid===n).length,c=UC.filter(x=>x.m===m.id&&x.p===n);return`<tr data-u="${m.id}"><td>UYL</td><td>${m.d.slice(0,5)} · ${m.h?'':'@ '}${esc(m.o)}</td><td><span class="sc ${ures(m)}">${m.fb}-${m.op}</span></td><td class="hide-s">${a.xi?'İlk 11':a.pl?'Girdi '+a.in+"'":'Yedek'}</td><td>${a.pl?a.min:''}</td><td><b>${g||''}</b></td><td>${c.map(k=>`<span class="${k.k==='sarı'?'yc':'rcd'}"></span>`).join(' ')}</td></tr>`}).join('');
  openSheet(`<div class="ph"><button class="back" id="bk">← Geri</button><div style="display:flex;gap:14px;align-items:center;margin-top:12px">${avi(n,P.no,'av','width:60px;height:60px;font-size:22px')}<div><h3 style="margin:0">${esc(n)}</h3><p>Fenerbahçe ${cats.join(' · ')}${POS[n]?' · '+PN[POS[n]]:''}</p></div></div><div class="rpl">${fBtn('p',n)}<button class="btn sm" data-rep="pos|${esc(n)}|${cats.join(', ')}">✎ Mevki öner</button><button class="btn sm" data-rep="player|${esc(n)}">⚑ Hata bildir</button></div></div>
  <div class="pb"><section class="card"><h2>Lig · 2026-27</h2><div class="big"><div><b>${P.mp}</b><span>Maç</span></div><div><b>${P.xi}</b><span>İlk 11</span></div><div><b>${P.min}</b><span>Dakika</span></div><div><b>${P.g}</b><span>Gol</span></div><div><b>${P.min?P.g90.toFixed(2):'–'}</b><span>90 dk'da gol</span></div><div><b>${P.y}/${P.r}</b><span>Sarı/kırmızı</span></div></div>${(()=>{const q=players('U19','uyl').find(p=>p.n===n);return q&&(q.mp||q.g)?`<h2 style="margin:16px 0 8px;font-size:15px">UEFA Gençlik Ligi</h2><div class="big"><div><b>${q.mp}</b><span>Maç</span></div><div><b>${q.xi}</b><span>İlk 11</span></div><div><b>${q.min}</b><span>Dakika</span></div><div><b>${q.g}</b><span>Gol</span></div><div><b>${q.y}/${q.r}</b><span>Sarı/kırmızı</span></div></div><p class="note">Üstteki rakamlar lig maçları; Avrupa ayrı sayılıyor.</p>`:''})()}
  ${cats.length>1?`<div class="scroll" style="margin-top:12px"><table><thead><tr><th>#</th><th>Kategori</th><th>Maç</th><th>Dk</th><th>Gol</th></tr></thead><tbody>${cats.map((c,i)=>{const q=players(c).find(p=>p.n===n);return`<tr><td>${i+1}</td><td><b>${c}</b></td><td>${q.mp}</td><td>${q.min}</td><td><b>${q.g}</b></td></tr>`}).join('')}</tbody></table></div>`:''}</section>
  <section class="card"><h2>Maçlar</h2><div class="scroll"><table><thead><tr><th>Kat.</th><th>Maç</th><th>Skor</th><th class="hide-s">Durum</th><th>Dk</th><th>Gol</th><th>Kart</th></tr></thead><tbody>${rows}${urows}</tbody></table></div><p class="note">Skorda Fenerbahçe önce yazılır. UYL: UEFA Gençlik Ligi.</p></section></div>`);
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-tfm]');if(!b)return;const l=b.closest('.tfl');const o=l.classList.toggle('open');b.setAttribute('aria-expanded',o);b.textContent=o?'Daha az göster ▴':`Tümünü gör (${l.querySelectorAll('.hs.tf').length}) ▾`});
document.addEventListener('click',e=>{
  const fo=e.target.closest('[data-fol]');if(fo){e.preventDefault();e.stopPropagation();return toggleF(fo)}
  const fg=e.target.closest('[data-fgo]');if(fg){shut();tab='puan';go(fg.dataset.fgo);render();window.scrollTo({top:0});return}
  const r=e.target.closest('[data-rep]');if(r){e.stopPropagation();document.getElementById('res').hidden=true;return report(r.dataset.rep)}
  const wkb=e.target.closest('[data-wk]');if(wkb){const v=+wkb.dataset.wk;wk=v===0?0:wk+v;render();return}
  if(e.target.closest('[data-uylt]')){showUylTable();return}
  if(e.target.closest('a.bl')){e.preventDefault();shut();goHome();render();window.scrollTo({top:0});return}
  const g=e.target.closest('[data-go]');if(g){shut();tab='genel';go(g.dataset.go);render();window.scrollTo({top:0});return}
  const up=e.target.closest('[data-up]');if(up){e.stopPropagation();showUp(up.dataset.up);return}
  const t=e.target.closest('[data-mcomp],[data-comp],[data-sort],[data-c],[data-t],[data-u],[data-m],[data-p],[data-more],#bk');if(!t)return;
  if(t.id==='bk')return back();
  if(t.dataset.mcomp){mcomp=t.dataset.mcomp;return render()}
  if(t.dataset.comp){comp=t.dataset.comp;return render()}
  if(t.dataset.sort){const k=t.dataset.sort;if(sk===k)sd=-sd;else{sk=k;sd=(k==='no'||k==='n')?1:-1}return render()}
  if(t.dataset.more){open[t.dataset.more]=!open[t.dataset.more];return render()}
  if(t.dataset.c){e.preventDefault();go(t.dataset.c);render();window.scrollTo({top:0});return}
  if(t.dataset.t){shut();tab=t.dataset.t;render();window.scrollTo({top:0});return}
  if(t.dataset.u)return showUyl(t.dataset.u);
  if(t.dataset.m)return showMatch(t.dataset.m);
  if(t.dataset.p){document.getElementById('res').hidden=true;return showPlayer(t.dataset.p)}
});
sheet.addEventListener('cancel',e=>{e.preventDefault();back()});
sheet.addEventListener('close',()=>{stack.length=0});
if(!('closedBy' in HTMLDialogElement.prototype))sheet.addEventListener('click',e=>{if(e.target!==sheet)return;const r=sheet.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)shut()});

const q=document.getElementById('q'),rs=document.getElementById('res'),ALLP=players('ALL');
const norm=s=>s.toLocaleLowerCase('tr').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/ı/g,'i');
q.addEventListener('input',()=>{const v=norm(q.value.trim());if(v.length<2){rs.hidden=true;return}
  const L=ALLP.filter(p=>norm(p.n).includes(v)).slice(0,8);
  rs.innerHTML=L.map(p=>`<button data-p="${esc(p.n)}"><span>${esc(p.n)}</span><span style="color:var(--mute);font-size:12px">${[...p.cats].sort().join(', ')} · ${p.g} gol</span></button>`).join('')||'<p class="note" style="padding:10px">Bulunamadı.</p>';rs.hidden=false});
document.addEventListener('click',e=>{if(!e.target.closest('.search'))rs.hidden=true});

/* Kartlarda fareyi takip eden parlaklık */
if(matchMedia('(hover:hover) and (pointer:fine)').matches){let raf=0,ev=null;
  document.addEventListener('pointermove',e=>{ev=e;if(raf)return;raf=requestAnimationFrame(()=>{raf=0;const c=ev.target.closest&&ev.target.closest('.hm,.rc,.fdi');if(!c)return;const r=c.getBoundingClientRect();c.style.setProperty('--mx',(ev.clientX-r.left)+'px');c.style.setProperty('--my',(ev.clientY-r.top)+'px')})},{passive:true})}
fromPath();render();hesapBasla();
}
