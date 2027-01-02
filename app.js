/*FKDIL*/if(window.FKDIL===undefined){try{window.FKDIL=localStorage.getItem('fk_dil')||'tr'}catch(e){window.FKDIL=(/^fkdil=(\w+)$/.exec(window.name)||[])[1]||'tr'}}if(!window.FKCEVIRI&&['en'].includes(window.FKDIL)){const s=document.createElement('script');s.src='app.'+window.FKDIL+'.js'+((document.currentScript&&document.currentScript.src.match(/\?v=\w+/))||[''])[0];document.head.append(s)}else
{/* iPhone'da ana ekrandan açılan uygulama: iOS sayfayı görünen alandan durum çubuğu kadar uzun sayıyor, kaydırınca üst başlıkla alt menü yerinden oynuyordu.
   Bu yüzden yalnızca orada sayfanın kendisi değil, görünen alan boyundaki body kayar; aşağıdaki kaydırma komutları ona yönlenir. */
const KAB=navigator.standalone===true&&/iPhone/.test(navigator.userAgent)?document.body:null;
let KBOY=0;const EBOY=()=>KBOY||innerHeight; /* görünen alanın gerçek boyu */
if(KAB){const H=document.documentElement,yaz=()=>!!document.activeElement?.matches('input,textarea,select'),dis=scrollTo.bind(window),kay=n=>(x,y)=>typeof x==='object'?KAB[n](x):KAB[n](x||0,y||0);
  /* iOS uygulamayı bazen saat şeridi yokmuş gibi boylar: innerHeight ekranın tamamını verir (956), oysa görünen yer 894'tür; yenilemek düzeltmez, alt menü ekranın altında kalırdı.
     Uygulama hiçbir zaman ekranın tamamını kaplamaz: o değer gelirse bu telefonda daha önce ölçülen doğru boy, yoksa saat şeridi çıkarılmış boy kullanılır. */
  const E=screen.height;let iyi=0;try{const[e,b]=(localStorage.getItem('fk_boy')||'').split(':').map(Number);if(e===E&&b<E-19)iyi=b}catch(e){}
  const boy=()=>{if(yaz())return;const h=innerHeight,f=E-h;if(f>=20&&f<=110&&h>iyi){iyi=h;try{localStorage.setItem('fk_boy',E+':'+h)}catch(e){}}
    KBOY=f<20?iyi||E-(E<780?20:E===912?68:62):h;H.style.setProperty('--kab',KBOY+'px');H.style.setProperty('--kfark',h-KBOY+'px')},don=()=>{if(!yaz()&&(visualViewport?.scale||1)<1.01)dis(0,0)};
  H.classList.add('kab');boy();for(const k of['scrollY','pageYOffset'])Object.defineProperty(window,k,{configurable:true,get:()=>KAB.scrollTop});
  window.scrollTo=window.scroll=kay('scrollTo');window.scrollBy=kay('scrollBy');KAB.addEventListener('scroll',()=>dispatchEvent(new Event('scroll')),{passive:true});
  for(const k of['resize','pageshow'])addEventListener(k,boy);document.addEventListener('visibilitychange',()=>{boy();setTimeout(boy,400)});addEventListener('focusout',()=>setTimeout(()=>{boy();don()},300));visualViewport?.addEventListener('scroll',don)}
if(typeof ASEK!=='undefined')for(const g of DATA.G){const k=ASEK[g.m];if(!k||g.as||!g.fb||g.own)continue;const v=k[g.pid||g.p];if(!v)continue;if(Array.isArray(v)){const L=DATA.G.filter(x=>x.m===g.m&&(x.pid||x.p)===(g.pid||g.p)).sort((a,b)=>(a.n??999)-(b.n??999));g.as=v[L.indexOf(g)]||''}else g.as=v}
if(typeof MIL!=='undefined'&&typeof MILEK!=='undefined')for(const n in MILEK)(MIL[n]||[]).forEach(r=>{const g=MILEK[n][r[6]];if(g)r[7]=[...new Set([...(r[7]||[]),...g])]});

const CATS=['U19','U17','U16','U15','U14'];
const LIG={U19:'U19 PAF Ligi',U17:'U17 Gelişim Ligi · 1. Grup',U16:'U16 Gelişim Ligi · 1. Grup',U15:'U15 Gelişim Ligi · 1. Grup',U14:'U14 Gelişim Ligi · 1. Grup'};
const TD0={U19:'Mustafa Ertem',U17:'Cengiz Aydın',U16:'Tayfun Seven',U15:'Oğuz Mataracı',U14:'Hakan Tecimer'};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dk=d=>{const[a,b,c]=d.split('.');return c+b+a};
const AY=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
const GUN=['Paz','Pzt','Sal','Çar','Per','Cum','Cmt'];
const day=d=>{const[a,b,c]=d.split('.');return GUN[new Date(+c,+b-1,+a).getDay()]};
const BUGUNMU=d=>{const x=new Date(),p=n=>String(n).padStart(2,'0');return d===p(x.getDate())+'.'+p(x.getMonth()+1)+'.'+x.getFullYear()};
const M=DATA.M.slice().sort((a,b)=>dk(a.d).localeCompare(dk(b.d)));
const MID={};M.forEach(m=>MID[m.id]=m);
/* son kontrol: veri değişmese de akşam kontrolü KONTROL'u yazar */
const _tk=x=>x?x.replace(/^(\d\d)\.(\d\d)\.(\d{4})/,'$3$2$1'):'';const SONK=typeof KONTROL!=='undefined'&&_tk(KONTROL)>_tk(GUNCEL)?KONTROL:GUNCEL;
/* tek tarih yazımı: 26 Ara; başka sezondansa yılıyla. KTS: 26 Ara 23:31 */
const _sz=(y,m)=>+y-(+m<7?1:0),KT=d=>{const[g,m,y]=d.split('.');return +g+' '+AY[+m-1].slice(0,3)+(y&&typeof GUNCEL!=='undefined'&&_sz(y,m)!==_sz(GUNCEL.slice(6,10),GUNCEL.slice(3,5))?' '+y:'')},KTS=s=>{const[d,t]=String(s).split(' ');return KT(d)+(t?' '+t:'')};
const UPS=[...UP.map(u=>u.uz?{...u,n:u.n||'Tarih ve saat değişebilir'}:u),...UYL.UP.map(u=>({c:'U19',d:u.d,t:u.t,h:u.h,o:u.o,uyl:1}))].sort((a,b)=>dk(a.d).localeCompare(dk(b.d))||a.t.localeCompare(b.t));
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
const HA=h=>h?'<i class="ha-i" title="İç saha" role="img" aria-label="İç saha"><svg viewBox="0 0 24 24"><path d="M3.5 11.2 12 4l8.5 7.2V20a1 1 0 0 1-1 1h-5v-6h-5v6h-5a1 1 0 0 1-1-1z"/></svg></i>':'<i class="ha-i dp" title="Deplasman" role="img" aria-label="Deplasman"><svg viewBox="0 0 24 24"><path d="M21 15.5v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V8.5l-8 5v2l8-2.5V18l-2 1.5V21l3.5-1 3.5 1v-1.5L13 18v-5z"/></svg></i>';
const TN=n=>esc(n).replace(/([A-Za-zÇĞİÖŞÜçğıöşü]{5,})(spor)\b/g,'$1\u00AD$2');
const res=m=>m.fb==null?'N':m.fb>m.op?'W':m.fb==m.op?'D':'L';
const ini=n=>n.replace(/^(FK|FC) /,'').split(' ').filter(Boolean).map(w=>w[0]).slice(0,2).join('').toUpperCase();
const LOGO={'Adana Kanarya Spor':'adk','1453 İstanbul As Spor':'ist1453','Karamürsel İ.Y. Spor':'kiy','Karamürsel İ.y.spor':'kiy','Hatayspor':'hat','Silivrispor':'sil','Beylikdüzüspor':'bey','Antalyaspor':'ant','Fenerbahçe':'fb','Beşiktaş':'bjk','Galatasaray':'gs','Başakşehir':'bas','Eyüpspor':'eyp','Esenler Erokspor':'erk','Erzurumspor':'erz','Göztepe':'gzt','Ümraniyespor':'umr','Alanyaspor':'als','Amedspor':'amd','Rizespor':'riz','Çorum FK':'cor','Gaziantep FK':'gfk','Gençlerbirliği':'gb','Kasımpaşa':'kas','Kocaelispor':'koc','Konyaspor':'kon','Samsunspor':'sam','Trabzonspor':'ts','Roma':'roma','Liverpool':'liv','Aston Villa':'avl','Slavia Prag':'sla','Shakhtar Donetsk':'sha','LASK':'lask','Barcelona':'bar','Real Madrid':'rm','Arsenal':'ars','Napoli':'nap','Atlético Madrid':'atm','Villarreal':'vil','Real Betis':'bet','Feyenoord':'fey','PSV':'psv','Porto':'por','Sporting CP':'scp','Club Brugge':'bru','Viking':'vik','Bodø/Glimt':'bod','Lens':'lens','PSG':'psg','Lille':'lil','Dortmund':'bvb','Stuttgart':'vfb','Bayern Münih':'fcb','RB Leipzig':'rbl','Manchester City':'mci','Manchester United':'mun','AEK Atina':'aek','Como':'como','Inter':'int','Fatih Karagümrük':'fkg','Pendikspor':'pen','İstanbulspor':'ist','Bursaspor':'bur','Sakaryaspor':'sak','Sarıyer':'sar','Slovan Bratislava':'slo','Sabah':'sab'};
const tb=(n,cls='tb')=>LOGO[n]?`<span class="${cls} img"><img src="logos/${LOGO[n]}.webp" alt="${esc(n)}" width="128" height="128" loading="lazy" decoding="async"></span>`:`<span class="${cls}">${esc(ini(n))}</span>`;
let cat='ALL',tab='genel',open={};
const SLUG={U19:'u19',U17:'u17',U16:'u16',U15:'u15',U14:'u14',ALL:''};
const ROUTED=/^(fkmac\.com|www\.fkmac\.com|[a-z0-9-]+\.fkmac\.pages\.dev|fkmac\.pages\.dev|localhost|127\.0\.0\.1)$/.test(location.hostname);
if(ROUTED&&!document.querySelector('base')){const b=document.createElement('base');b.href='/';document.head.prepend(b)}
let pg=null;
const slugOf=n=>n.toLocaleLowerCase('tr').replace(/ı/g,'i').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
let _PN=null;const pNames=()=>_PN||(_PN=players('ALL').map(p=>p.n));
const bySlug=x=>pNames().find(n=>slugOf(n)===x)||null;
const pathPg=()=>{const p=location.pathname.toLowerCase();{const mm=p.match(/^\/mac\/([0-9a-z]+)\/?$/);if(mm){const id=mm[1];return{k:'m',kind:/^uyl/.test(id)?'u':MID[id]?'m':UPS.some(u=>u.id===id)?'x':'m',id}}}let m=p.match(/^\/oyuncu\/([a-z0-9-]+)\/?$/);if(m)return{k:'p',n:bySlug(m[1])};if(/^\/sss\/?$/.test(p))return{k:'s'};{const h=p.match(/^\/hafta(?:\/(\d{4}-\d\d-\d\d))?\/?$/);if(h)return{k:'h',w:h[1]||''}}if(/^\/karsilastir\/?$/.test(p)){const o=new URLSearchParams(location.search).get('o');return{k:'k',q:o?o.split(',').map(bySlug).filter(Boolean):null}}return null};
let PGH=[];const back2=st=>{cat=st.cat;tab=st.tab;pg=st.pg;render();setTimeout(()=>window.scrollTo({top:st.y}),80)};
function goPage(x){shut();PGH.push({cat,tab,pg,y:scrollY});if(PGH.length>30)PGH.shift();pg=x;if(ROUTED){const u=x.k==='s'?'/sss/':x.k==='h'?'/hafta/'+(x.w?x.w+'/':''):x.k==='m'?'/mac/'+x.id+'/':x.k==='p'?'/oyuncu/'+slugOf(x.n)+'/':'/karsilastir/'+(KAR.length?'?o='+KAR.map(slugOf).join(','):'');if(location.pathname+location.search!==u)history.pushState({fk:1},'',u)}render();window.scrollTo({top:0})}
const catFromPath=()=>{const m=location.pathname.toLowerCase().match(/^\/(u19|u17|u16|u15|u14)\/?$/);return m?m[1].toUpperCase():'ALL'};
function fromPath(){cat=ROUTED?catFromPath():'ALL';pg=ROUTED?pathPg():null}
function go(c){cat=c;pg=null;if(ROUTED){const p=c&&SLUG[c]?'/'+SLUG[c]+'/':'/';if(location.pathname!==p)history.pushState({c},'',p)}}
function goHome(){tab='genel';go('ALL')}
addEventListener('popstate',()=>{shut();cat=catFromPath();pg=pathPg();const st=PGH[PGH.length-1];if(st&&st.cat===cat&&JSON.stringify(st.pg)===JSON.stringify(pg)){PGH.pop();tab=st.tab;render();setTimeout(()=>window.scrollTo({top:st.y}),80)}else render()});

const FOTO=n=>{const v=PH[n];return v?'photos/'+(/\.\w+$/.test(v)?v:v+'.webp'):''};
const avi=(n,no,cls='av',st='')=>PH[n]?`<span class="${cls} ph"${st?` style="${st}"`:''}><img src="${FOTO(n)}" alt="" width="160" height="160" loading="lazy" decoding="async"></span>`:`<span class="${cls}"${st?` style="${st}"`:''}>${no||esc(ini(n))}</span>`;
const LU={U19:{f:'4-3-3',L:[[1],[19,4,15,3],[10,5,8],[16,9,17]]},U17:{f:'4-3-3',L:[[1],[22,4,5,3],[10,6,8],[9,28,7]]},U16:{f:'4-3-3',L:[[1],[2,4,22,24],[8,6,30],[11,23,16]]},U15:{f:'4-3-3',L:[[1],[15,18,4,3],[6,8,14],[2,30,10]]}};
const byNo=(c,no)=>{const k={};A.forEach(a=>{if(a.no===no&&MID[a.m].c===c)k[a.p]=(k[a.p]||0)+1});return(Object.entries(k).sort((x,y)=>y[1]-x[1])[0]||[''])[0]};
function lineupCard(c){
  const u=LU[c];if(!u)return'';const P=players(c,GC(c)),st=n=>P.find(p=>p.n===n)||{xi:0,g:0};
  const rows=u.L.map(line=>`<div class="ln">${line.map(no=>{const n=byNo(c,no),q=st(n);return n?`<button class="pp" data-p="${esc(n)}"><span class="pta">${avi(n,no,'pa')}${q.g?`<i class="ptg" role="img" aria-label="${q.g} gol"><b>${q.g}</b></i>`:''}</span><span class="pi"><i class="xi">${q.xi} maç</i></span><span class="pn"><b>${no}</b> ${esc(n.split(' ').slice(-1)[0])}</span></button>`:''}).join('')}</div>`).join('');
  return`<section class="card"><h2>Sezonun ilk 11'i <span style="font-size:12px;color:var(--mute);font-weight:500">${u.f} · en çok ilk 11'de başlayanlar${GC(c)==='all'?' (lig + UEFA)':''}</span></h2><div class="pitch"><div class="pl1"></div><div class="pl2"></div><div class="pl3"></div>${rows}</div></section>`;
}
function pickNo(L,c){const fin=L.map(p=>({...p,g90:p.min?p.g/p.min*90:0,no:''}));
  /* forma numarası: o kategoride TFF maç kâğıtlarında en çok giydiği numara; eşitlikte en son maçtaki. Gençlerde numara maçtan maça değişebildiği için iki oyuncuda aynı numara görünebilir. */
  fin.forEach(p=>{const e=Object.entries(p.nos).sort((a,b)=>b[1]-a[1]||((p.nod||{})[b[0]]||'').localeCompare((p.nod||{})[a[0]]||''));p.no=e.length?+e[0][0]:''});return fin}
function players(c,cp){
  cp=cp||'lig';const P={},get=n=>P[n]||(P[n]={n,mp:0,xi:0,min:0,g:0,y:0,r:0,cats:new Set(),nos:{},ms:new Set()});
  if(cp!=='lig'&&(c==='U19'||c==='ALL')){UA.forEach(a=>{const p=get(a.p);p.cats.add('U19');if(a.pl){p.mp++;p.min+=a.min;p.xi+=a.xi}});UG.forEach(g=>{get(g.pid).g++});UC.forEach(k=>{const p=P[k.p];if(!p)return;if(k.k==='sarı')p.y++;else p.r++})}
  if(cp==='uyl'){Object.values(P).forEach(p=>{const k={};A.forEach(a=>{if(a.p===p.n&&a.no&&MID[a.m].c==='U19')k[a.no]=(k[a.no]||0)+1});p.nos=k});return pickNo(Object.values(P),'U19')}
  A.forEach(a=>{const m=MID[a.m];if(c!=='ALL'&&m.c!==c)return;const p=get(a.p);p.cats.add(m.c);if(a.no){p.nos[a.no]=(p.nos[a.no]||0)+1;const d=dk(m.d);p.nod=p.nod||{};if(!(p.nod[a.no]>=d))p.nod[a.no]=d}if(a.pl){p.mp++;p.ms.add(a.m);p.min+=a.min;p.xi+=a.xi}});
  DATA.G.forEach(g=>{if(!g.pid||(c!=='ALL'&&g.c!==c))return;const p=get(g.pid);p.g++;p.cats.add(g.c);if(!kadro.has(g.m)&&!p.ms.has(g.m)){p.ms.add(g.m);p.mp++}});
  DATA.C.forEach(k=>{if(!k.fb||(c!=='ALL'&&k.c!==c))return;const p=P[k.p];if(!p)return;if(k.k==='sarı')p.y++;else p.r++});
  return pickNo(Object.values(P),c);
}
const pos=(c,t)=>{const r=ST[c].r.findIndex(x=>x[0]===t);return r<0?null:r+1};
const level=(c,t)=>{const p=pos(c,t),n=ST[c].r.length;if(!p)return'';return p<=4?'<span class="lvl zor">Zor</span>':p<=n*0.6?'<span class="lvl orta">Orta</span>':'<span class="lvl kolay">Kolay</span>'};
function head(){
  const H=cat==='ALL';document.getElementById('bcat').textContent=H?'FB':cat;
  document.getElementById('hcat').textContent=H?'Akademi':cat;
  document.getElementById('hlig').innerHTML=(H?'U19 · U17 · U16 · U15 · U14 · 2026-27':`<span class="hl1">${esc(LIG[cat])}<span class="hls"> · 2026-27</span></span><span class="hl2">Teknik sorumlu: ${esc(TD0[cat])}</span>`)+' <button class="qm" data-catinfo aria-label="Kategoriler ne demek?">?</button>';
  {let hf=document.getElementById('hfol');if(!hf){hf=document.createElement('span');hf.id='hfol';document.querySelector('.hd .idn').appendChild(hf)}hf.inert=false;hf.innerHTML=H?'':fBtn('t',cat);hf.closest('.hd').classList.toggle('tkm',!H)}
  document.getElementById('cats').innerHTML=['ALL',...CATS].map(c=>`<a class="cat${c===cat?' on':''}" href="/${SLUG[c]?SLUG[c]+'/':''}" data-c="${c}"${c===cat?' aria-current="page"':''}>${c==='ALL'?'Ana sayfa':c}</a>`).join('');
  const T=[['genel','Genel bakış'],['puan','Puan durumu'],['maclar','Maçlar'],['kadro','Kadro'],['oyuncu','Oyuncu istatistikleri'],['takim','Takım istatistikleri']],kisa={genel:TRE('Genel','Overview'),puan:TRE('Puan','Table'),maclar:TRE('Maçlar','Matches'),kadro:TRE('Kadro','Squad'),oyuncu:TRE('Oyuncular','Players'),takim:TRE('Takım','Team')};
  if(tab==='uyl')tab='puan';if(tab==='ana')tab='genel';if(H&&tab==='kadro')tab='genel';
  document.getElementById('tabs').classList.toggle('ev',H&&tab==='genel');document.getElementById('tabs').inert=false;
  document.getElementById('tabs').innerHTML=T.filter(([k])=>!(H&&k==='kadro')).map(([k,l])=>`<button class="tab${k===tab?' on':''}" data-t="${k}"${k===tab?' aria-current="page"':''}><span class="tbu">${l}</span><span class="tbk">${kisa[k]}</span></button>`).join('');
}
const CNAME=m=>m.uyl?'UEFA Gençlik Ligi':LIG[m.c];
const CL=(m,cls='cl')=>`<img class="${cls}" src="logos/${m.uyl?'c-uyl':'c-tff'}.webp" alt="${esc(CNAME(m))}" title="${esc(CNAME(m))}" width="128" height="128" loading="lazy" decoding="async">`;
let mcomp='all';
/* img/ciz: sitenin kendi çizimleri (48x48 svg) */
const CIZ=(n,b=34)=>`<img class="cz" src="img/ciz/${n}.svg" alt="" width="${b}" height="${b}" decoding="async">`;
/* puan durumu harfleri: anlamı harfe dokununca açılır */
const KIS=k=>{const[h,t]={O:[TRE('O','P'),TRE('Oynanan maç','Matches played')],G:[TRE('G','W'),TRE('Galibiyet','Wins')],B:[TRE('B','D'),TRE('Beraberlik','Draws')],M:[TRE('M','L'),TRE('Mağlubiyet','Losses')],A:['+/-',TRE('Atılan ve yenen gol','Goals for and against')],V:[TRE('Av','GD'),TRE('Averaj: atılan gol eksi yenen gol','Goal difference: goals for minus goals against')],P:[TRE('P','Pts'),TRE('Puan','Points')]}[k];return`<button class="kis" data-kis="${t}" aria-label="${h}: ${t}">${h}</button>`};
function kisKapat(){const b=document.getElementById('kisb');if(b)b.remove();document.querySelectorAll('.kis[aria-expanded]').forEach(x=>x.removeAttribute('aria-expanded'))}
document.addEventListener('click',e=>{const k=e.target.closest('[data-kis]'),ac=k&&k.getAttribute('aria-expanded')==='true';kisKapat();if(!k||ac)return;
  const b=document.createElement('div');b.id='kisb';b.setAttribute('role','status');(k.closest('dialog')||document.body).appendChild(b);b.textContent=k.dataset.kis;k.setAttribute('aria-expanded','true');
  const q=k.getBoundingClientRect(),w=b.offsetWidth,x=Math.max(10,Math.min(document.documentElement.clientWidth-w-10,q.left+q.width/2-w/2));b.style.left=x+'px';b.style.top=q.top-b.offsetHeight-9+'px';b.style.setProperty('--ok',q.left+q.width/2-x+'px')});
document.addEventListener('scroll',kisKapat,{capture:true,passive:true});document.addEventListener('keydown',e=>{if(e.key==='Escape')kisKapat()});

const AYK=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
const GUNU=['Pazar','Pazartesi','Salı','Çarşamba','Perşembe','Cuma','Cumartesi'];
const pd=d=>{const[a,b,c]=d.split('.');return new Date(+c,+b-1,+a)};
let wk=0;
function home(noWeek){
  const T0=new Date();T0.setHours(0,0,0,0);const dow=(T0.getDay()+6)%7;const mon=new Date(T0);mon.setDate(T0.getDate()-dow);
  const t0=new Date(mon);t0.setDate(mon.getDate()+wk*7);const t1=new Date(t0);t1.setDate(t0.getDate()+6);
  const inW=d=>{const x=pd(d);return x>=t0&&x<=t1};
  const played=allM('ALL').filter(m=>inW(m.d)&&(m.fb!=null||pd(m.d)<T0));
  const ups=UPS.filter(u=>!u.uz&&inW(u.d)&&pd(u.d)>=T0&&!played.some(m=>m.d===u.d&&norm(m.o)===norm(u.o)&&m.c===u.c));
  const L=[...played.map(m=>({...m,_p:1})),...ups];
  const all=[...allM('ALL').map(m=>pd(m.d)),...UPS.filter(u=>!u.uz).map(u=>pd(u.d))];const minD=new Date(Math.min(...all)),maxD=new Date(Math.max(...all));
  const canP=t0>minD,canN=t1<maxD;
  const title=wk===0?'Haftanın maçları':wk===1?'Gelecek hafta':wk===-1?'Geçen hafta':(wk<0?`${-wk} hafta önce`:`${wk} hafta sonra`);
  const sub=`${t0.getDate()} ${AYK[t0.getMonth()]} – ${t1.getDate()} ${AYK[t1.getMonth()]}`;
  const days={};L.forEach(u=>(days[u.d]=days[u.d]||[]).push(u));
  const card=u=>{const h=u.h?'Fenerbahçe':u.o,a=u.h?u.o:'Fenerbahçe';
    if(u._p){const sc=u.fb==null?'–':(u.h?u.fb+' - '+u.op:u.op+' - '+u.fb);return`<button class="hm hmp" ${u.uyl?'data-u':'data-m'}="${u.id}" aria-label="${u.c} · ${esc(h)} ${sc} ${esc(a)}"><span class="hmt"><span class="hcat">${u.c}</span>${CL(u,'cl xs')}</span><span class="hmm"><span class="hmteam">${tb(h)}<b>${esc(h)}</b></span><span class="hmc"><span class="sc ${res(u)}">${sc}</span><small>Maç sonu</small></span><span class="hmteam">${tb(a)}<b>${esc(a)}</b></span></span></button>`}
    return`<button class="hm" data-up="${UPS.indexOf(u)}" aria-label="${u.c} · ${esc(h)} – ${esc(a)} · ${esc(TT(u.d,u.t))}"><span class="hmt"><span class="hcat">${u.c}</span>${CL(u,'cl xs')}${u.n?'<span class="hn">ertelenen maç</span>':''}</span><span class="hmm"><span class="hmteam">${tb(h)}<b>${esc(h)}</b></span><span class="hmc"><span class="tim">${esc(TT(u.d,u.t))}</span><small>${u.h?'İç saha':'Deplasman'}</small></span><span class="hmteam">${tb(a)}<b>${esc(a)}</b></span></span></button>`};
  const nav=`<span class="wkn"><button class="wkb" data-wk="-1" ${canP?'':'disabled'} aria-label="Önceki hafta">‹</button>${wk!==0?'<button class="wkt" data-wk="0">Bu hafta</button>':''}<button class="wkb" data-wk="1" ${canN?'':'disabled'} aria-label="Sonraki hafta">›</button></span>`;
  const CATS=['U19','U17','U16','U15','U14'];
  const last=CATS.map(c=>allM(c).filter(m=>m.fb!=null).pop()).filter(Boolean).sort((a,b)=>dk(b.d).localeCompare(dk(a.d)));
  const lastHTML=[...new Set(last.map(m=>m.d))].map(d=>`<div class="hlg"><h3>${gunYaz(d)}</h3>${last.filter(m=>m.d===d).map(m=>macSat(m,`<span class="osk">${m.c}${m.uyl?CL(m,'cl xs'):''}</span>`)).join('')}</div>`).join('');
  const sc=players('ALL','all').filter(p=>p.g>0).sort((a,b)=>b.g-a.g||a.min-b.min).filter((p,i,L)=>i<5||i<8&&p.g===L[4].g);
  const scHTML=golGrup(sc.map(p=>[p.g,`<button class="ggs" data-p="${esc(p.n)}" aria-label="${esc(p.n)}, ${p.g} gol">${avi(p.n,p.no)}<span><b>${esc(p.n)}</b><small>${[...p.cats].sort().join(', ')}</small></span></button>`]));

  const catOf=n=>{const c=new Set();A.forEach(a=>{if(a.p===n)c.add(MID[a.m].c)});if(UA.some(a=>a.p===n))c.add('U19');return[...c].sort((x,y)=>+y.slice(1)-+x.slice(1))};
  const NL=NEW.filter(([n])=>catOf(n).length&&POS[n]!=='AY');
  const newHTML=NL.map(([n,f,d],i)=>{const ps=POS[n]?PNF(n):'',dt=pd(d),cs=catOf(n);return`<button class="hs tf${i>=6?' more':''}" data-p="${esc(n)}">${avi(n,'')}<span class="hsn"><b>${esc(n)}</b><span class="tfr">${tb(f,'mini')}<i aria-hidden="true">›</i>${tb('Fenerbahçe','mini')}<small>${esc(f)}${ps?' · '+esc(ps):''}</small></span></span><span class="tfc"><span class="hcat">${cs[cs.length-1]}</span><small>${dt.getDate()} ${AYK[dt.getMonth()].slice(0,3)}</small></span></button>`}).join('')+(NL.length>6?`<button class="lnk tfm" data-tfm aria-expanded="false">${TRE(`${NL.length} oyuncunun hepsi`,`All ${NL.length} players`)}</button>`:'');
  const BM=[];const gm={};DATA.G.filter(g=>g.fb&&!g.own).forEach(g=>{const k=g.m+'|'+g.pid;gm[k]=(gm[k]||0)+1});Object.entries(gm).forEach(([k,v])=>{const[id,n]=k.split('|');BM.push({n,g:v,m:MID[id],u:0})});
  UYL.M.forEach(m=>{const k={};m.g.filter(g=>g[2]).forEach(g=>k[g[1]]=(k[g[1]]||0)+1);Object.entries(k).forEach(([n,v])=>BM.push({n,g:v,m:UM.find(x=>x.id===m.id),u:1}))});
  const top=BM.filter(x=>x.g>=2).sort((a,b)=>b.g-a.g||dk(b.m.d).localeCompare(dk(a.m.d))).slice(0,7);
  const topHTML=golGrup(top.map(x=>{const m=x.m;return[x.g,`<button class="ggs mc" ${x.u?'data-u':'data-m'}="${m.id}" aria-label="${esc(x.n)}, ${x.g} gol, ${esc(m.h?'Fenerbahçe':m.o)} ${SKT(m)} ${esc(m.h?m.o:'Fenerbahçe')}">${avi(x.n,'')}<span><b>${esc(x.n)}</b><small>${m.c}</small></span>${tb(m.o,'mini')}<b class="k">${SKT(m)}</b></button>`]}),TRE('gol','goals'));
  return(noWeek?'':`<section class="card hero" id="s-hafta"><h2>${title}<span>${sub}</span>${nav}</h2><div class="hwk">${Object.keys(days).sort((x,y)=>pd(x)-pd(y)).map(d=>{const x=pd(d);return`<div class="hday"><div class="hdl"><b>${x.getDate()}</b><span>${GUNU[x.getDay()]}<br><small>${AYK[x.getMonth()]}</small></span></div><div class="hgrid">${days[d].sort((p,q)=>(p.t||'').localeCompare(q.t||'')).map(card).join('')}</div></div>`}).join('')||'<p class="note" style="margin:0">Bu hafta akademi takımlarımızın maçı yok.</p>'}</div></section>`)+`</div><div class="hgrid2 hpair"><section class="card" id="s-sonuc"><h2>Son sonuçlar<span>her kategorinin son maçı</span></h2><div class="hrs hlast">${lastHTML}</div></section><section class="card" id="s-gol"><h2>Akademinin golcüleri<span>lig + UEFA</span></h2>${scHTML}</section></div></div>${raceCard()}<div class="hgrid2 hpair2"><section class="card" id="s-yeni"><h2>Akademiye yeni katılanlar<span>2026-27 sezonu · tüm kategoriler</span></h2><div class="hss tfl">${newHTML}</div><p class="note" style="margin:var(--s2) 0 0">Kaynak: TFF lisans kayıtları. Bu sezon maç kadrolarımızda yer alan oyuncular.</p></section><section class="card" id="s-rekor"><h2>Bir maçta en çok gol<span>lig + UEFA · tüm kategoriler</span></h2>${topHTML}</section></div>`;
}
function nextCard(c){
  const u=SIRADAKI(c);if(!u)return`<section class="card"><h2>Sıradaki maç</h2><p class="note">TFF'de yeni maç yok.</p></section>`;
  const h=u.h?'Fenerbahçe':u.o,a=u.h?u.o:'Fenerbahçe';
  const x=VEN(u),tl=TFFMAC(u),k=UPS.indexOf(u),dt=pd(u.d),b0=new Date();b0.setHours(0,0,0,0);const fr=Math.round((dt-b0)/864e5),G=GUNU[dt.getDay()],ne=u.h?'iç sahada':'deplasmanda',en=u.h?'at home':'away';
  const bs=fr===0?TRE(`Bugün ${ne}`,`Today, ${en}`):fr===1?TRE(`Yarın ${ne}`,`Tomorrow, ${en}`):fr>1&&fr<7?TRE(`${G} ${ne}`,`${G}, ${en}`):TRE(`Sıradaki maç ${ne}`,`Next match, ${en}`);
  return`<section class="card nxc"><h2>${bs}${saatChip()}</h2><div class="nx"><div class="tm">${tb(h)}<span>${TN(h)}</span></div><div class="nc">${CL(u,'cl lgc')}${u.n?'<span class="nn">'+esc(u.n)+'</span>':''}${CNB(u)?`<div class="t" data-lv="${u.id}">${CNS(u,CNB(u))}</div>`:u.t?`<div class="t">${esc(TT(u.d,u.t))}</div>`:'<div class="stb">Saat henüz belli değil</div>'}<div class="d">${dt.getDate()} ${AYK[dt.getMonth()]}${fr>6?' '+G:''}</div>${CDURUM(u)?`<div class="d">${CDURUM(u)}</div>`:''}</div><div class="tm">${tb(a)}<span>${TN(a)}</span></div></div>
   <p class="nxs">${x?`<b>${esc(x.v)}</b><small>TFF'ye göre${u.vt?', son kontrol '+esc(KTS(u.vt)):''}</small>`:`<b>Saha bilgisi henüz sitede yok</b>${tl?'<small>Güncel bilgi TFF maç sayfasında</small>':''}`}</p>
   <div class="iki">${x?`<button class="btn pri" data-yol="${esc(x.v)}" aria-haspopup="dialog">${NAVI}Yol tarifi</button>`:''}<button class="btn" data-cal="${k}">${CALI}Takvime ekle</button></div>
   <div class="nxa">${tl?`<a class="lnk" href="${tl}" target="_blank" rel="noopener">TFF maç sayfası</a>`:''}<button class="lnk" data-t="maclar">Tüm maçlar</button></div></section>`;
}
function recent(c){
  const ms=allM(c).filter(m=>m.fb!=null).slice(-5).reverse();
  return`<section class="card rcc"><h2>Son maçlar</h2><div class="chips">${ms.map(m=>{const hm=m.h?'Fenerbahçe':m.o,aw=m.h?m.o:'Fenerbahçe';return`<button class="rc" ${m.uyl?'data-u':'data-m'}="${m.id}" aria-label="${esc(hm)} ${m.h?m.fb:m.op} - ${m.h?m.op:m.fb} ${esc(aw)}" title="${esc(hm)} – ${esc(aw)}"><span class="rcm">${tb(hm,'mini')}<span class="sc ${res(m)}">${m.h?m.fb+' - '+m.op:m.op+' - '+m.fb}</span>${tb(aw,'mini')}</span><span class="rcx">${HA(m.h)}${KT(m.d)}</span><span class="rcx rcy">${m.h?'İç saha':'Deplasman'}</span><span class="rcl">${CL(m,'cl xs')}${c==='ALL'?'<small>'+m.c+'</small>':''}</span></button>`}).join('')}</div></section>`;
}
function difficulty(c){
  const L=UPS.filter(u=>u.c===c&&!u.uyl&&macSon(u)>Date.now()).slice(0,3);if(!L.length)return'';
  return`<section class="card"><h2>Fikstür zorluğu <button class="lnk" data-t="maclar">Hepsi</button></h2><div>${L.map(u=>`<button class="zrs" data-opp="${esc(u.o)}">${tb(u.o,'mini')}<span><b>${esc(u.o)}</b><small>${day(u.d)} ${KT(u.d)}, ${u.h?'iç saha':TRE('deplasman','away')}</small></span><span class="zrd">${level(c,u.o)}${pos(c,u.o)?`<small>Ligde ${pos(c,u.o)}.</small>`:''}</span></button>`).join('')}</div><p class="note">Zorluk rakibin TFF puan durumundaki sırasına göre.</p></section>`;
}
function seasonPlayers(c){
  const P=players(c,GC(c)).filter(p=>p.mp).sort((a,b)=>b.g-a.g||b.min-a.min).slice(0,10);
  return`<section class="card"><h2>Sezon istatistikleri ${GC(c)==='all'?'<span style="font-size:12px;color:var(--mute);font-weight:500">lig + UEFA</span>':''}<button class="lnk" data-t="oyuncu">Tümü</button></h2><div class="pcs">${P.map(p=>`<button class="pc" data-p="${esc(p.n)}">${avi(p.n,p.no,'num')}<div class="nm">${esc(p.n)}</div><div class="st"><span><b>${p.g}</b> gol</span><span><b>${p.mp}</b> maç</span></div></button>`).join('')}</div></section>`;
}
function tableHTML(c,snip){
  const R=ST[c].r,i=R.findIndex(r=>r[0]==='Fenerbahçe');let rows=R.map((r,k)=>[k+1,...r]);
  if(snip){const s=Math.max(0,Math.min(i-2,R.length-5));rows=rows.slice(s,s+5)}
  return`<div class="scroll"><table class="${snip?'snip':'pdt'}"><thead><tr><th>#</th><th>Takım</th><th>${KIS('O')}</th><th class="hide-s">${KIS('G')}</th><th class="hide-s">${KIS('B')}</th><th class="hide-s">${KIS('M')}</th><th${snip?' class="hide-s"':''}>${KIS('A')}</th><th>${KIS('V')}</th><th>${KIS('P')}</th></tr></thead><tbody>${rows.map(([p,t,o,g,b,m,a,y,pt])=>`<tr class="${t==='Fenerbahçe'?'us':''}"><td>${p}</td><td>${t==='Fenerbahçe'?`<span class="tnm">${tb(t,'mini')}${esc(t)}</span>`:`<button class="tnm tbtn" data-opp="${esc(t)}">${tb(t,'mini')}${esc(t)}</button>`}</td><td>${o}</td><td class="hide-s">${g}</td><td class="hide-s">${b}</td><td class="hide-s">${m}</td><td${snip?' class="hide-s"':''}>${a}-${y}</td><td>${a-y>0?'+':''}${a-y}</td><td><b>${pt}</b></td></tr>`).join('')}</tbody></table></div><p class="note">${esc(ST[c].n)}${ST[c].ek?` · ${ST[c].ek} Fenerbahçe maçı sitedeki sonuçla eklendi, diğer maçlar TFF güncelleyince`:''}.</p>`;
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
  return`<section class="card"><h2>Teknik sorumlu</h2><div class="kv"><span>Teknik sorumlu</span><b>${TD0[c]}</b></div><div class="kv"><span>Galibiyet yüzdesi</span><b>${s.n?Math.round(s.w/s.n*100):0}%</b></div><div class="kv"><span>Maç başına puan</span><b>${s.n?(s.pts/s.n).toFixed(2):'–'}</b></div><div class="kv"><span>Ligde</span><b>${s.n} maç (${s.w}${TRE('G','W')} ${s.d}${TRE('B','D')} ${s.l}${TRE('M','L')})</b></div>${U.length?`<div class="kv"><span>UEFA Gençlik Ligi</span><b>${U.length} maç (${uw}${TRE('G','W')} ${ud}${TRE('B','D')} ${ul}${TRE('M','L')})</b></div><div class="kv"><span>Toplam</span><b>${s.n+U.length} maç (${s.w+uw}${TRE('G','W')} ${s.d+ud}${TRE('B','D')} ${s.l+ul}${TRE('M','L')})</b></div>`:''}</section>`;
}
function venue(){return`<section class="card vyer"><h2>İç sahadaki lig maçlarımız burada</h2><p class="tsp">Dereağzı Lefter Küçükandonyadis Tesisleri, İstanbul</p><button class="btn pri wide tsy" data-yol="Dereağzı Lefter Küçükandonyadis Tesisleri" aria-haspopup="dialog">${NAVI}Yol tarifi</button><p class="note">Saha değişebilir; yola çıkmadan önce maç sayfasına bak.</p></section>`}
/* ana sayfa: iç sahadaki önümüzdeki dört maç. Saha yalnızca TFF'nin yazdığıdır; yazmıyorsa genel kart kalır */
function evMac(){const D=UPS.filter(u=>u.h&&/^Dereağzı/.test(u.v||'')&&macSon(u)>Date.now()).slice(0,4);if(!D.length)return venue();
  return`<section class="card vyer vym"><h2>${TRE(D.length>1?"Dereağzı'nda önümüzdeki maçlar":"Dereağzı'nda önümüzdeki maç",D.length>1?'Next matches at Dereağzı':'Next match at Dereağzı')}</h2><p>${esc(D[0].v)}</p><div>${D.map((u,i)=>{const x=pd(u.d);return`<button data-up="${UPS.indexOf(u)}" aria-label="${gunYaz(u.d)}, ${u.c}, ${esc(u.o)}, ${esc(TT(u.d,u.t))||'–'}"><span class="g">${i&&D[i-1].d===u.d?'':`${x.getDate()} ${AYK[x.getMonth()].slice(0,3)}`}</span><b>${u.c}</b>${tb(u.o,'mini')}<b>${TN(u.o)}</b><b class="t">${esc(TT(u.d,u.t))||'–'}</b></button>`}).join('')}</div><span class="vya"><small>Saha değişebilir; yola çıkmadan önce maç sayfasına bak.</small><button class="btn pri" data-yol="${esc(D[0].v)}" aria-haspopup="dialog">Yol tarifi</button></span></section>`}
function genel(){
  if(cat==='ALL'){
    const tc=todayCard();return introCard()+skorSerit()+hfChips()+`<div id="hfx" data-f="${HF}">`+hg('<div class="ana2"><div>'+tc+'<div id="s-oy" data-g="oy"></div>'+haftaKart()+h11Kart()+fikListe()+evSira()+takimKart()+'</div><div class="ana3">'+followCard()+tekrarlar()+home(!!tc))+evMac().replace('<section','<section data-g="fik"')+'</div>';
  }
  return`<div class="grid"><div>${nextCard(cat)}${recent(cat)}${difficulty(cat)}${lineupCard(cat)}</div>
  <div>${board(cat,'g','Golcüler'+(GC(cat)==='all'?' <small style="font-size:12px;color:var(--mute);font-weight:500">lig + UEFA</small>':''),p=>p.g,p=>p.g>0,'',3,GC(cat))}${board(cat,'min','En çok dakika',p=>p.min,p=>p.min>0,'',3,GC(cat))}${board(cat,'xi','En çok ilk 11',p=>p.xi,p=>p.xi>0,'',3,GC(cat))}${coach(cat)}${venue()}</div></div>`;
}
function puan(){const cs=cat==='ALL'?CATS:[cat];return cs.map(c=>{const t=`<section class="card"><h2>${LIG[c]}${fBtn('l',c)}</h2>${tableHTML(c,false)}</section>`;return c==='U19'?`<div class="ptwin">${t}<section class="card"><h2>UEFA Gençlik Ligi 2026/27 <span style="font-size:12px;color:var(--mute);font-weight:500">${TRE(`lig aşaması · ${UHF()}. hafta sonu`,`league phase · after matchday ${UHF()}`)}</span>${fBtn('l','UYL')}</h2>${uylTable(false,ST.U19.r.length)}</section></div>`:t}).join('')}
/* oynanan maç: tek satır, skor ortada */
function macSat(m,sol){const hm=m.h?'Fenerbahçe':m.o,aw=m.h?m.o:'Fenerbahçe';
  return`<button class="osat" ${m.uyl?'data-u':'data-m'}="${m.id}" aria-label="${m.c} · ${esc(KT(m.d))} · ${esc(hm)} ${SKR(m)} ${esc(aw)}"><span class="osl">${sol}</span><span class="osn h">${TN(hm)}</span>${tb(hm,'mini')}<b class="oss ${res(m)}">${m.fb==null?'?':SKT(m)}</b>${tb(aw,'mini')}<span class="osn">${TN(aw)}</span></button>`}
function mrow(m,up){
  const h=m.h?'Fenerbahçe':m.o,a=m.h?m.o:'Fenerbahçe';
  const mid=up?'<span class="vs">-</span>':`<span class="sc ${res(m)}">${m.fb==null?'?':m.h?m.fb+' - '+m.op:m.op+' - '+m.fb}</span>`;
  const bg=BUGUNMU(m.d),ust=up?(bg?'Bugün':KT(m.d)):(bg&&m.t?TT(m.d,m.t):KT(m.d)),alt=up?(SAH(m)||'-'):'';
  return`<button class="mrow" ${up?`data-up="${UPS.indexOf(m)}"`:`${m.uyl?'data-u':'data-m'}="${m.id}"`}><span class="dt" title="${day(m.d)} ${KT(m.d)}${m.w?' · '+m.w+'. hafta':''}">${cat==='ALL'?`<span class="hcat mcat${m.uyl?' uy':''}">${m.c}</span>`:CL(m)}<span class="dd"><b>${esc(ust)}</b><small>${up?esc(alt):`<i class="ms">MS</i>`}</small></span></span><span class="h ${m.h?'me':''}"><span class="mn">${TN(h)}</span>${tb(h,'mlg')}</span><span class="mid">${mid}</span><span class="a ${m.h?'':'me'}">${tb(a,'mlg')}<span class="mn">${TN(a)}</span></span>${up&&!m.uz&&(m.n||macSon(m)<Date.now())?`<em class="ert">${macSon(m)<Date.now()?DURUM(m):esc(m.n)}</em>`:''}</button>`;
}
/* takım sayfası: sıradaki maç büyük, kalanlar ince satır; oynananlar ayrı kartta */
const tmAd=m=>`<span class="tma"><b>${TN(m.o)}</b>${HA(m.h)}${m.uyl?CL(m,'cl xs'):''}</span>`,
 tmSat=(m,at,sag,not='')=>`<button class="tms" ${at}><b class="tmd">${KT(m.d)}</b>${tb(m.o,'mini')}${tmAd(m)}${sag}${not}</button>`;
/* uzak maç (uz): günü ve saati değişebilir, saat yerine hafta yazılır */
document.addEventListener('toggle',e=>{if(e.target.classList?.contains('tmd2'))open.uz=e.target.open},true);
const SAH=u=>u.uz?TRE(`${u.w}. hafta`,`Matchday ${u.w}`):TT(u.d,u.t),KALAN=()=>`<h3 class="tmx">Sezonun kalanı<small>Tarihler değişebilir</small></h3>`;
function tmGel(U){if(!U.length)return'<section class="card"><h2>Gelecek maçlar</h2><p class="note">Planlanmış maç yok.</p></section>';
  const at=m=>`data-up="${UPS.indexOf(m)}"`,not=m=>macSon(m)<Date.now()?DURUM(m):m.n?esc(m.n):'';
  const u=U.find(x=>macSon(x)>Date.now())||U[0],R=U.filter(x=>x!==u&&!x.uz),UZ=U.filter(x=>x!==u&&x.uz),dt=pd(u.d),b0=new Date();b0.setHours(0,0,0,0);const fr=Math.round((dt-b0)/864e5),v=CNB(u),x=VEN(u),
    ne=v?CDURUM(u):fr>1?TRE(fr+' gün kaldı',fr+' days to go'):fr===1?TRE('Yarın','Tomorrow'):fr===0?TRE('Bugün','Today'):'',tk=n=>`<span>${tb(n,'mini')}<b>${TN(n)}</b></span>`;
  return`<section class="card tmg"><h2 class="gzl">Gelecek maçlar</h2><div class="tmb"><button ${at(u)}><span class="tmu"><b>${TRE(`${dt.getDate()} ${AYK[dt.getMonth()]} ${GUNU[dt.getDay()]}`,`${GUNU[dt.getDay()]}, ${dt.getDate()} ${AYK[dt.getMonth()]}`)}</b><span>${ne}</span></span><span class="tmk">${tk(u.h?'Fenerbahçe':u.o)}<span class="tmt">${v?`<b class="t" data-lv="${u.id}">${CNS(u,v)}</b>`:u.t?`<b class="t">${esc(TT(u.d,u.t))}</b>`:'<small>Saat henüz belli değil</small>'}${u.uyl?CL(u,'cl sm'):''}</span>${tk(u.h?u.o:'Fenerbahçe')}</span><span class="tmv">${not(u)?`<em>${not(u)}</em>`:''}${x?esc(x.v):'Saha bilgisi henüz sitede yok'}</span></button>${saatChip()}</div>${R.map(m=>tmSat(m,at(m),`<span class="tmz">${esc(TT(m.d,m.t))||'–'}</span>`,not(m)?`<em>${not(m)}</em>`:'')).join('')}${UZ.length?KALAN()+UZ.map(m=>tmSat(m,at(m),`<span class="tmz">${SAH(m)}</span>`)).join(''):''}</section>`}
const tmOyn=P=>`<section class="card tmo"><h2>Oynanan maçlar</h2>${P.map(m=>tmSat(m,`${m.uyl?'data-u':'data-m'}="${m.id}" aria-label="${esc(KT(m.d))} · ${esc(m.h?'Fenerbahçe':m.o)} ${SKR(m)} ${esc(m.h?m.o:'Fenerbahçe')}"`,`<b class="oss ${res(m)}">${m.fb==null?'?':SKT(m)}</b>`)).join('')||'<p class="note">Henüz oynanan maç yok.</p>'}</section>`;
function maclar(){
  const f=x=>cat==='ALL'||x.c===cat;
  const HFT=d=>{const x=pd(d);const k=(x.getDay()+6)%7;const a=new Date(x);a.setDate(x.getDate()-k);a.setHours(0,0,0,0);return a};
const HFTAD=a=>{const b=new Date(a);b.setDate(a.getDate()+6);const t=new Date();t.setHours(0,0,0,0);const c=HFT(`${String(t.getDate()).padStart(2,'0')}.${String(t.getMonth()+1).padStart(2,'0')}.${t.getFullYear()}`);const w=Math.round((a-c)/604800000);
  const r=a.getMonth()===b.getMonth()?`${a.getDate()} – ${b.getDate()} ${AY[b.getMonth()]}`:`${a.getDate()} ${AY[a.getMonth()]} – ${b.getDate()} ${AY[b.getMonth()]}`;
  const e=w===0?'Bu hafta':w===1?'Gelecek hafta':w===-1?'Geçen hafta':'';return e?`<b>${e}</b> · ${r}`:r};
const byMon=(L,up)=>{if(cat!=='ALL')return L.map(m=>mrow(m,up)).join('');let out='',cur=-1;L.forEach(m=>{const a=HFT(m.d),k=a.getTime();if(k!==cur){out+=`<div class="mon hft">${HFTAD(a)}</div>`;cur=k}out+=mrow(m,up)});return out};
  const fc=x=>mcomp==='all'||(mcomp==='uyl'?!!x.uyl:!x.uyl),hasU=cat==='U19'||cat==='ALL';
  const U=UPS.filter(f).filter(x=>!hasU||fc(x)),P=allM(cat).slice().reverse().filter(x=>!hasU||fc(x));
  const mchips=hasU?`<div class="ctab">${[['all','Tümü'],['lig',cat==='ALL'?'Ligler':'U19 PAF Ligi'],['uyl','UEFA Gençlik Ligi']].map(([k,l])=>`<button class="cat${mcomp===k?' on':''}" data-mcomp="${k}" aria-pressed="${mcomp===k}">${k==='uyl'?'<img class="cl xs" src="logos/c-uyl.webp" alt="" width="128" height="128">':k==='lig'?'<img class="cl xs" src="logos/c-tff.webp" alt="" width="128" height="128">':''}${l}</button>`).join('')}</div>`:'';
  const UN=U.filter(x=>!x.uz),UZ=U.filter(x=>x.uz),gl=`<section class="card"><h2>Gelecek maçlar${saatChip()}</h2>${UN.length?byMon(UN,true):UZ.length?'':'<p class="note">Planlanmış maç yok.</p>'}${UZ.length?`<details class="tmd2"${open.uz?' open':''}><summary>Sezonun kalanı<small>${TRE(`${UZ.length} maç, tarihler değişebilir`,`${UZ.length} matches, dates may change`)}</small></summary>${byMon(UZ,true)}</details>`:''}</section>`;
  if(cat!=='ALL')return`${mchips}<div class="grid"><div>${tmGel(U)}${tmOyn(P)}</div><div>${recent(cat)}<section class="card"><h2>Puan durumu <button class="lnk" data-t="puan">Tam tablo</button></h2>${tableHTML(cat,true)}</section></div></div>`;
  PSHEET={L:()=>byMon(P,false),n:P.length,k:mcomp};const opA=`<section class="card opc"><h2>Oynanan maçlar<span>${P.length} maç</span></h2><div class="opl">${byMon(P.slice(0,30),false)}</div>${P.length>4?`<button class="btn wide opm" data-allp>Daha fazla göster · ${P.length} maç</button>`:''}</section>`;return`${mchips}<div class="hgrid2 mall"><div>${gl}</div><div class="opw">${opA}</div></div>`
}
let sk='no',sd=1;
const SORTS={no:p=>p.no||999,n:p=>p.n,mp:p=>p.mp,xi:p=>p.xi,min:p=>p.min,g:p=>p.g,k:p=>p.y+p.r*2};
const BIN=n=>(+n).toLocaleString(DILNOW==='en'?'en':'tr');
const PG=[['KL','Kaleciler'],['DF','Defans'],['OS','Orta saha'],['FV','Forvet'],['AY','Takımdan ayrılanlar']];
/* bilgisayarda iki sütun, fotoğraflı */
const KIKI=matchMedia('(min-width:1200px)');KIKI.addEventListener('change',()=>{if(tab==='kadro'&&!pg)render()});
function kadroV(){
  const f=SORTS[sk],P=players(cat,cpx()).sort((a,b)=>{const x=f(a),y=f(b);const c=typeof x==='string'?x.localeCompare(y,'tr'):x-y;return c*sd||b.min-a.min||a.n.localeCompare(b.n,'tr')});
  const th=(k,l,cls='')=>`<th class="${cls}"${sk===k?` aria-sort="${sd===1?'ascending':'descending'}"`:''}><button class="srt${sk===k?' on':''}" data-sort="${k}" aria-label="${l} sütununa göre sırala"><span>${l}</span><i class="sa" aria-hidden="true">${sk===k?(sd===1?'▲':'▼'):''}</i></button></th>`;
  const G2=KIKI.matches,row=p=>`<tr data-p="${esc(p.n)}"><td>${p.no||''}</td><td><span class="kfo">${avi(p.n,'')}<span><button class="satb"><b>${esc(p.n).replace('Küçükosmanoğlu','Küçük\u00adosman\u00adoğlu')}</b></button>${cat==='ALL'?` <span class="kct">${[...p.cats].sort().join(', ')}</span>`:''}</span></span></td><td>${p.mp}</td><td>${p.xi}</td><td>${BIN(p.min)}</td><td><b>${p.g||''}</b></td><td class="hide-s">${'<span class="yc"></span>'.repeat(p.y)}${'<span class="rcd"></span>'.repeat(p.r)}</td><td class="rc0"><button class="repb" data-rep="pos|${esc(p.n)}|${cat==='ALL'?[...p.cats].sort().join(', '):cat}" aria-label="${esc(p.n)} için mevki düzeltmesi öner" title="Mevki düzeltmesi öner">${KALI}</button></td></tr>`;
  const body=Q=>PG.filter(x=>Q.includes(x[0])).map(([k,l])=>{const L=P.filter(p=>(POS[p.n]||'OS')===k);return L.length?`<tbody><tr class="pgh pg-${k}"><td colspan="8"><span class="pgt"><i></i>${l}<b>${L.length}</b></span></td></tr>${L.map(row).join('')}</tbody>`:''}).join('');
  const tablo=Q=>`<div class="scroll"><table class="kad"><colgroup><col class="c-no"><col><col class="c-n"><col class="c-n2"><col class="c-n2"><col class="c-n"><col class="c-k hide-s"><col class="c-e"></colgroup><thead><tr>${th('no','#')}${th('n','Oyuncu')}${th('mp',TRE('Maç','Apps'))}${th('xi',TRE('İlk 11','Starts'))}${th('min','Dk')}${th('g','Gol')}${th('k','Kart','hide-s')}<th></th></tr></thead>${body(Q)}</table></div>`;
  return`${compChips()}<section class="card"><h2>Kadro <span style="font-size:12px;color:var(--mute);font-weight:500">${P.length} oyuncu · sıralamak için başlığa dokun</span></h2>${G2?`<div class="kad2">${tablo(['KL','DF','AY'])}${tablo(['OS','FV'])}</div>`:tablo(['KL','DF','OS','FV','AY'])}<p class="note">Mevkiler UEFA.com kadrosu, FutureKanarya ilk 11'leri ve maç verisinden tahmin. Sıralama her mevkinin içinde geçerli. Numara: bu kategoride en çok giyilen forma. Kart sıralamasında kırmızı kart iki sarı sayılır. Yanlış bir mevki görürsen oyuncunun yanındaki kaleme basıp bize öner.</p></section>`;
}
const compChips=()=>cat==='U19'||cat==='ALL'?`<div class="ctab">${[['lig',cat==='ALL'?'Ligler':'U19 PAF Ligi'],['uyl','UEFA Gençlik Ligi'],['all','Toplam']].map(([k,l])=>`<button class="cat${comp===k?' on':''}" data-comp="${k}">${l}</button>`).join('')}</div>`:'';
const cpx=()=>cat==='U19'||cat==='ALL'?comp:'lig';
function gkSay(c,cp){const R={},get=n=>R[n]||(R[n]={n,y:0,cs:0,mp:0,min:0}),okC=m=>c==='ALL'||m.c===c;
  if(cp!=='uyl')for(const a of DATA.A){if(!a[7]||POS[a[1]]!=='KL')continue;const m=MID[a[0]];if(!m||m.op==null||!okC(m))continue;const r=get(a[1]);r.mp++;r.min+=+a[6]||0;
    const full=a[3]&&!a[5];const y=full?m.op:DATA.G.filter(g=>g.m===m.id&&!g.fb&&g.n!=null&&g.n>(a[3]?0:(+a[4]||0))&&g.n<=(a[5]?+a[5]:200)).length;r.y+=y;if(gkTemiz(full,+a[6]||0,y,m.op,gkBil(m.id)))r.cs++}
  if(cp!=='lig'&&(c==='U19'||c==='ALL')&&typeof UYL!=='undefined')for(const m of UYL.M){if(m.op==null)continue;for(const n of new Set([...(m.xi||[]),...(m.sub||[]).map(x=>x[2])])){if(POS[n]!=='KL')continue;
    const xi=(m.xi||[]).includes(n),inS=(m.sub||[]).find(x=>x[2]===n),outS=(m.sub||[]).find(x=>x[1]===n),s0=xi?0:inS[0],e0=outS?outS[0]:90,full=xi&&!outS;const r=get(n);r.mp++;r.min+=Math.max(0,Math.min(90,e0)-s0);
    const y=full?m.op:(m.g||[]).filter(g=>!g[2]&&g[0]>s0&&g[0]<=e0).length;r.y+=y;if(gkTemiz(full,Math.min(90,e0)-s0,y,m.op,(m.g||[]).filter(g=>!g[2]).length))r.cs++}}
  const P=Object.fromEntries(players(c,cp).map(p=>[p.n,p]));return Object.values(R).filter(r=>P[r.n]).map(r=>({...r,p:P[r.n],y90:r.min?r.y*90/r.min:0}))}
function gkBoard(c,k,t,cap,L,fmt){const all=open[k+c],show=all?Math.min(L.length,20):5;
  return`<section class="card lb gkb"><h2>${t} <span style="font-size:12px;color:var(--mute);font-weight:500">${cap}</span></h2>${L.slice(0,show).map((r,i)=>`<button class="row" data-p="${esc(r.n)}"><span class="rk">${i+1}</span>${avi(r.n,r.p.no)}<span class="nm">${esc(r.n)}<small>${[...r.p.cats].sort().join(', ')} · ${r.mp} maç</small></span><span class="vv">${fmt(r)}</span></button>`).join('')||'<p class="note">Veri yok.</p>'}${L.length>5?`<button class="lnk" data-more="${k+c}">${all?'Daha az':'Tümünü gör ('+L.length+')'}</button>`:''}</section>`}
function gkBoards(cp){const K=gkSay(cat,cp);if(!K.length)return'';
  const cs=K.filter(r=>r.cs>0).sort((a,b)=>b.cs-a.cs||a.y90-b.y90),ort=K.filter(r=>r.mp>=3&&r.min>=180).sort((a,b)=>a.y90-b.y90||b.mp-a.mp);
  return gkBoard(cat,'gky90','Maç başına en az gol yeme','90 dk\'ya göre · en az 3 maç',ort,r=>r.y90.toFixed(2))+gkBoard(cat,'gkcs','Gol yemedi','en az 60 dakika oynadığı maçlar',cs,r=>r.cs)}
function oyuncu(){return`${compChips()}<div class="boards">${BOARDS.map(([k,t,f,ok,cap])=>board(cat,k,t,f,ok,cap||(cpx()==='uyl'?'UEFA Gençlik Ligi':cpx()==='all'?'lig + UEFA':cat==='ALL'?'tüm kategoriler':cat),0,cpx())).join('')}${gkBoards(cpx())}</div>`}
function takim(){
  const cs=cat==='ALL'?CATS:[cat],s=summary(cat),dur=c=>(c==='U14'||c==='U15')?80:90;
  const bins=[0,0,0,0,0,0],binsA=[0,0,0,0,0,0];
  DATA.G.forEach(g=>{if(g.n==null||!cs.includes(g.c))return;const b=Math.min(5,Math.floor((g.n-1)/(dur(g.c)/6)));(g.fb?bins:binsA)[Math.max(0,b)]++});
  const lab=cat==='U14'||cat==='U15'?['1-13','14-26','27-40','41-53','54-66','67-80+']:['1-15','16-30','31-45','46-60','61-75','76-90+'];
  const mx=Math.max(1,...bins,...binsA),bar=(B,cls)=>`<div class="bars ${cls}">${B.map((v,i)=>`<div${!cls&&v&&v===Math.max(...B)?' class="enc"':''}><b>${v}</b><i style="height:${Math.round(v/mx*104)}px"></i>${cat==='ALL'?['1.','2.','3.','4.','5.','6.'][i]:lab[i]}</div>`).join('')}</div>`;
  const home=s.ms.filter(m=>m.h),away=s.ms.filter(m=>!m.h),pts=L=>L.reduce((a,m)=>a+(m.fb>m.op?3:m.fb==m.op?1:0),0);
  const bw=s.ms.filter(m=>m.fb>m.op).sort((a,b)=>(b.fb-b.op)-(a.fb-a.op)||b.fb-a.fb)[0];
  return`<section class="card"><h2>Sezon özeti <span style="font-size:12px;color:var(--mute);font-weight:500">skoru bilinen ${s.n} maç</span></h2>${s.n?`<div class="szs" aria-hidden="true">${[['W',s.w],['D',s.d],['L',s.l]].filter(x=>x[1]).map(([k,v])=>`<i class="${k}" style="flex:${v}"></i>`).join('')}</div>`:''}<div class="szg">${[[s.w,'galibiyet'],[s.d,'beraberlik'],[s.l,'mağlubiyet']].map(([v,l])=>`<span${v?'':' class="sf"'}><b>${v}</b> ${l}</span>`).join('')}</div>
  <div class="szn">${[[s.gf,'attığımız gol'],[s.ga,'yediğimiz gol'],[s.cs,'gol yenmeyen maç'],[s.n?(s.gf/s.n).toFixed(1):0,'maç başına attığımız'],[s.n?(s.ga/s.n).toFixed(1):0,'maç başına yediğimiz'],[(s.n?Math.round(s.w/s.n*100):0)+'%','galibiyet oranı']].map(([v,l])=>`<span><b>${v}</b>${l}</span>`).join('')}</div></section>
  <div class="grid"><div><section class="card"><h2>Gollerimiz hangi dakikalarda?</h2>${bar(bins,'')}<h2 style="margin-top:18px;font-size:15px">Yediğimiz goller</h2>${bar(binsA,'ga')}<p class="note">${cat==='ALL'?'Maç altıya bölündü (1. = ilk altıda bir).':'Dakikası bilinen goller.'} Kendi kalesine goller dahil.</p></section></div>
  <div><section class="card"><h2>İç saha / deplasman</h2><div class="kv"><span>İç saha</span><b>${home.length} maç · ${pts(home)} puan</b></div><div class="kv"><span>Deplasman</span><b>${away.length} maç · ${pts(away)} puan</b></div><div class="kv"><span>En farklı galibiyet</span><b>${bw?`${HA(bw.h)}${esc(bw.o)} ${SKT(bw)}${cat==='ALL'?' ('+bw.c+')':''}`:'–'}</b></div><div class="kv"><span>Forma giyen oyuncu</span><b>${players(cat).filter(p=>p.mp).length}</b></div></section></div></div>`;
}

const ures=m=>m.fb>m.op?'W':m.fb==m.op?'D':'L';
/* tablodaki en çok oynanan maç sayısı = hafta */
const UHF=()=>Math.max(...UYL.ST.map(r=>r[1]));
function uylTable(snip,cut){
  const R=UYL.ST,i=R.findIndex(r=>r[0]==='Fenerbahçe');let rows=R.map((r,k)=>[k+1,...r]);
  if(snip){const st=Math.max(0,Math.min(i-2,R.length-5));rows=rows.slice(st,st+5)}
  else if(cut&&R.length>cut){if(i<cut)rows=rows.slice(0,cut);else{const top=8,w=cut-top,st=Math.min(R.length-w,i-(w-3));rows=[...rows.slice(0,top),null,...rows.slice(st,st+w)]}}
  const cols=snip?9:9;
  return`<div class="scroll"><table class="${snip?'snip':'pdt'}"><thead><tr><th>#</th><th>Takım</th><th>${KIS('O')}</th><th class="hide-s">${KIS('G')}</th><th class="hide-s">${KIS('B')}</th><th class="hide-s">${KIS('M')}</th><th>${KIS('A')}</th><th>${KIS('V')}</th><th>${KIS('P')}</th></tr></thead><tbody>${rows.map(r=>{if(!r)return`<tr class="gap"><td colspan="${cols}">⋯</td></tr>`;const[p,t,o,g,b,m,a,y,pt]=r;return`<tr class="${t==='Fenerbahçe'?'us':''}"${p===22&&!snip?' style="box-shadow:inset 0 -2px var(--yel)"':''}><td>${p}</td><td>${t==='Fenerbahçe'?`<span class="tnm">${tb(t,'mini')}${esc(t)}</span>`:`<button class="tnm tbtn" data-opp="${esc(t)}">${tb(t,'mini')}${esc(t)}</button>`}</td><td>${o}</td><td class="hide-s">${g}</td><td class="hide-s">${b}</td><td class="hide-s">${m}</td><td>${a}-${y}</td><td>${a-y>0?'+':''}${a-y}</td><td><b>${pt}</b></td></tr>`}).join('')}</tbody></table></div>${cut&&R.length>cut?`<button class="btn wide tall" data-uylt>Tümünü göster · ${R.length} takım</button>`:`<p class="note">${esc(UYL.note)}${snip?'':' Sarı çizgi: tur atlama sınırı.'} ${TRE(`Kaynak: fr12.nl, ${UHF()}. hafta sonu.`,`Source: fr12.nl, after matchday ${UHF()}.`)}</p>`}`;
}
function uylRow(m){const h=m.h?'Fenerbahçe':m.o,a=m.h?m.o:'Fenerbahçe';return`<button class="mrow" data-u="${m.id}"><span class="dt"><span class="dd"><b>${KT(m.d)}</b><small>MS</small></span></span><span class="h ${m.h?'me':''}">${esc(h)}</span><span class="mid"><span class="sc ${ures(m)}">${m.h?m.fb+' - '+m.op:m.op+' - '+m.fb}</span></span><span class="a ${m.h?'':'me'}">${esc(a)}</span></button>`}
function uylScorers(){const k={};UYL.M.forEach(m=>m.g.forEach(g=>{if(g[2])k[g[1]]=(k[g[1]]||0)+1}));return Object.entries(k).sort((a,b)=>b[1]-a[1])}
function uyl(){
  const M=UYL.M,w=M.filter(m=>ures(m)=='W').length,d=M.filter(m=>ures(m)=='D').length,l=M.length-w-d,gf=M.reduce((s,m)=>s+m.fb,0),ga=M.reduce((s,m)=>s+m.op,0);
  const pos=UYL.ST.findIndex(r=>r[0]==='Fenerbahçe')+1,u=UYL.UP[0];
  const nx=u?`<section class="card"><h2>Sıradaki maç <span style="font-size:12px;color:var(--mute);font-weight:500">${u.w}. hafta · son maç</span></h2><div class="lg">UEFA Gençlik Ligi · Deplasman</div><div class="nx"><div class="tm">${tb(u.h?'Fenerbahçe':u.o)}${esc(u.h?'Fenerbahçe':u.o)}</div><div>${u.t?`<div class="t">${esc(TT(u.d,u.t))}</div>`:'<div class="stb">Saat henüz belli değil</div>'}<div class="d">${day(u.d)} ${KT(u.d)} · TSİ</div></div><div class="tm">${tb(u.h?u.o:'Fenerbahçe')}${esc(u.h?u.o:'Fenerbahçe')}</div></div></section>`:'';
  const sc=uylScorers();
  return`<section class="card"><h2>UEFA Gençlik Ligi 2026/27 <span style="font-size:12px;color:var(--mute);font-weight:500">lig aşaması</span></h2><div class="big"><div><b>${pos}.</b><span>36 takım içinde</span></div><div><b>${w}-${d}-${l}</b><span>G-B-M</span></div><div><b>${w*3+d}</b><span>Puan</span></div><div><b>${gf}</b><span>Attığımız gol</span></div><div><b>${ga}</b><span>Yediğimiz gol</span></div></div></section>
  <div class="grid"><div>${nx}<section class="card"><h2>Maçlar</h2>${M.slice().reverse().map(uylRow).join('')}</section><section class="card"><h2>Puan durumu</h2>${uylTable(false)}</section></div>
  <div><section class="card lb"><h2>Avrupa'da gollerimiz</h2>${sc.map(([n,g],i)=>`<button class="row" data-p="${esc(n)}"><span class="rk">${i+1}</span>${avi(n,'')}<span class="nm">${esc(n)}<small>UEFA Gençlik Ligi</small></span><span class="vv">${g}</span></button>`).join('')}</section>
  <section class="card"><h2>Kaynak</h2><p class="note" style="margin:0">${esc(UYL.src)}. Kadrolar yalnızca kaynağı olan maçlarda gösteriliyor.</p></section></div></div>`;
}
const IG_SVG='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none"/></svg>';
const PN={KL:'Kaleci',DF:'Defans',OS:'Orta saha',FV:'Forvet',AY:'Takımdan ayrıldı'};
const PNF=n=>(PN[POS[n]]||'')+(typeof POS2!=='undefined'&&POS2[n]&&PN[POS2[n]]?' / '+PN[POS2[n]]:'');
const MAILTO=['futurekanarya','gmail.com'].join('@');
function report(ctx){
  stack.push(['r',ctx]);const[k,a,b]=ctx.split('|');let title='Öneri / sorun bildir',subj='',extra='';
  if(k==='pos'){const cur=POS[a]||'OS';title='Mevki düzeltmesi öner';subj=`${b} · ${a} · Şu an: ${PN[cur]}`;
    extra=`<label class="fl">Doğru mevki<select id="rpPos">${Object.entries(PN).map(([c,l])=>`<option value="${c}"${c===cur?' selected':''}>${l}</option>`).join('')}</select></label>`}
  else if(k==='player'){title='Oyuncu bilgisini düzelt';subj=`${a}`}
  else if(k==='match'){const m=MID[a];title='Maçta hata bildir';subj=`${m.c} · ${m.d} · ${m.h?'Fenerbahçe - '+m.o:m.o+' - Fenerbahçe'} (${m.fb==null?'?':m.h?m.fb+'-'+m.op:m.op+'-'+m.fb})`}
  else if(k==='uyl'){const m=UYL.M.find(x=>x.id===a);title='Maçta hata bildir';subj=`UEFA Gençlik Ligi · ${m.d} · ${m.h?'Fenerbahçe - '+m.o:m.o+' - Fenerbahçe'}`}
  else if(k==='soru'){title='Bize soru sor';subj=''}
  else if(k==='kaldir'){title='Kaldırma talebi';subj=a?a:'';
    extra=`${a?'':`<label class="fl">Oyuncunun adı<input id="rpOy" maxlength="80" autocomplete="off" placeholder="Ad soyad"></label>`}<fieldset class="fl kalf"><legend>Neyin kaldırılmasını istiyorsun?</legend>${['Fotoğraf','Doğum yılı','Kariyer yolu','Oyuncu sayfasının tamamı'].map((x,i)=>`<label class="kalc"><input type="checkbox" name="kal" value="${x}"${i?'':' checked'}><span>${x}</span></label>`).join('')}</fieldset><label class="fl">Oyuncuyla bağın<select id="rpRel"><option>Oyuncunun kendisiyim</option><option>Velisiyim</option><option>Diğer</option></select></label>`}
  else{title='Bize yaz';subj=a&&a!=='Site geneli'?a:''}
  openSheet(`<div class="ph"><button class="back" id="bk">← Geri</button><h3 class="rph">${esc(title)}</h3><p class="rps">${k==='kaldir'?(subj?esc(subj)+'<br>':'')+'Oyuncunun kendisi ya da velisiysen bilgi ya da fotoğraf kaldırmamızı isteyebilirsin. Kimlik sormuyoruz.':subj?esc(subj):k==='soru'?'Site, maçlar ya da oyuncular hakkında merak ettiğini yaz; en kısa sürede cevaplayalım.':'Bir hata mı gördün, bir önerin mi var? Yaz, hemen bize ulaşsın.'}</p></div>
  <div class="pb"><form class="rp rpg" id="rpForm" novalidate>${extra}
  ${k==='gen'?`<label class="fl">Konu<select id="rpType"><option>Hatalı bilgi</option><option>Eksik maç / gol</option><option>Öneri</option><option>Diğer</option></select></label>`:''}
  ${k==='kaldir'?`<label class="fl">Sana nasıl ulaşalım? <em>isteğe bağlı</em><input id="rpName" maxlength="120" autocomplete="off" autocapitalize="off" placeholder="Instagram adın ya da e-postan"></label>`:k==='soru'?`<label class="fl">Instagram adın <em>cevap verebilmemiz için</em><input id="rpName" maxlength="80" autocomplete="off" autocapitalize="off" placeholder="@kullaniciadin"></label>`:`<label class="fl">Adın <em>isteğe bağlı</em><input id="rpName" maxlength="80" autocomplete="name" placeholder="Adın ya da Instagram adın"></label>`}
  <label class="fl">Mesaj${k==='kaldir'?' <em>isteğe bağlı</em>':''}<textarea id="rpNote" rows="5" maxlength="1500" placeholder="${k==='match'||k==='uyl'?'Örn. 2. golü X değil Y attı':k==='pos'?'Örn. sol bek oynuyor':k==='soru'?'Sorun…':k==='kaldir'?'Eklemek istediğin bir şey varsa yaz':'Mesajın…'}"></textarea></label>
  <label class="hpot" aria-hidden="true">Web sitesi<input id="rpWeb" tabindex="-1" autocomplete="off"></label>
  </form>
  <div class="rpb"><button class="btn pri rpsend" id="rpSend" type="submit" form="rpForm">Gönder</button><span class="rpst" id="rpMsg" role="status"></span></div>
  <p class="note rpn">Mesajın doğrudan FutureKanarya ekibine e-posta olarak gider; senden e-posta adresi istemiyoruz. ${k==='kaldir'?'İletişim bilgini yalnızca talebinle ilgili sana dönmek için kullanırız.':k==='soru'?'Instagram adını yalnızca sana cevap vermek için kullanırız.':'Adını yazarsan yalnızca sana teşekkür etmek için kullanırız.'}<br>Ya da doğrudan e-posta gönder: <a class="lnk" href="mailto:${MAILTO}">${MAILTO}</a></p></div>`);
  const f=document.getElementById('rpForm'),sb=document.getElementById('rpSend'),msg=document.getElementById('rpMsg');
  f.addEventListener('submit',async e=>{e.preventDefault();
    const note=document.getElementById('rpNote').value.trim(),pos=document.getElementById('rpPos'),ty=document.getElementById('rpType');
    const posCh=pos&&pos.value!==(POS[a]||'OS');
    if(k==='kaldir'){const kl=[...document.querySelectorAll('[name=kal]:checked')].map(x=>x.value),oy=document.getElementById('rpOy'),ov=a||(oy&&oy.value.trim());
      if(!ov){msg.textContent='Lütfen oyuncunun adını yaz.';msg.className='rpst err';oy.focus();return}
      if(!kl.length){msg.textContent='Lütfen neyin kaldırılmasını istediğini seç.';msg.className='rpst err';return}
      const data={tur:'Kaldırma talebi',konu:ov,mesaj:`Oyuncu: ${ov}\nKaldırılacak: ${kl.join(', ')}\nBağı: ${document.getElementById('rpRel').value}${note?'\n'+note:''}`,iletisim:document.getElementById('rpName').value.trim(),sayfa:location.href,website:document.getElementById('rpWeb').value};
      return gonder(data,data.mesaj)}
    if(!note&&!posCh){msg.textContent='Lütfen kısaca ne yazmak istediğini yaz.';msg.className='rpst err';document.getElementById('rpNote').focus();return}
    const mesaj=`${subj?subj+'\n':''}${posCh?'Önerilen mevki: '+PN[pos.value]+'\n':''}${note}`;
    const data={tur:title+(ty?' · '+ty.value:''),konu:subj,mesaj,ad:document.getElementById('rpName').value.trim(),sayfa:location.href,website:document.getElementById('rpWeb').value};
    gonder(data,mesaj)});
  async function gonder(data,mesaj){
    const posta=`<a class="lnk" href="mailto:${MAILTO}?subject=${encodeURIComponent('FK Maç Merkezi · '+data.tur)}&body=${encodeURIComponent(mesaj+'\n\nSayfa: '+location.href)}">E-posta ile gönder</a>`;
    /* gönderme servisi yalnızca fkmac.com'da çalışır */
    if(/\.pages\.dev$/.test(location.hostname)){msg.className='rpst err';msg.innerHTML=`Test sitesinden mesaj gitmiyor. ${posta}`;return}
    sb.disabled=true;sb.innerHTML='Gönderiliyor…';msg.textContent='';msg.className='rpst';
    try{
      if(!ROUTED){await new Promise(r=>setTimeout(r,600))}else{const r=await fetch('/api/bildir',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});const j=await r.json().catch(()=>({}));if(!r.ok||!j.ok)throw 0}
      panel.querySelector('.pb').innerHTML=`<section class="card rp rpok"><span class="rpck" aria-hidden="true">✓</span><h2>Teşekkürler!</h2><p class="note" style="margin:0">${k==='kaldir'?'Talebin bize ulaştı. 1 gün içinde kaldırmak için elimizden geleni yapacağız; iletişim bilgisi bıraktıysan sana haber veririz.':k==='soru'?'Sorun bize ulaştı. Instagram adını yazdıysan oradan cevap vereceğiz; çok sorulan sorular bu sayfaya da eklenir.':'Mesajın bize ulaştı. Kontrol edip siteyi güncelleyeceğiz.'}${ROUTED?'':' <b>(Test sürümü: gerçek gönderim yapılmadı.)</b>'}</p><button class="btn" id="rpBack">Siteye dön</button></section>`;
      document.getElementById('rpBack').addEventListener('click',()=>shut());
    }catch(err){sb.disabled=false;sb.textContent='Tekrar dene';msg.className='rpst err';msg.innerHTML=`Gönderilemedi. ${posta}`}
  }
}

/* ===== Takip: oyuncu / takım / lig (bu cihazda saklanır) ===== */
const FKEY='fk_takip_v1';
let FOL=(()=>{try{const v=JSON.parse(localStorage.getItem(FKEY)||'{}');return{p:v.p||[],t:v.t||[],l:v.l||[]}}catch(e){return{p:[],t:[],l:[]}}})();
function fsave(){try{localStorage.setItem(FKEY,JSON.stringify(FOL))}catch(e){}try{bilTakip()}catch(e){}}
const isF=(k,id)=>FOL[k].includes(id);
const STAR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 5.8 6.4.9-4.6 4.5 1.1 6.3L12 17.3l-5.7 3 1.1-6.3L2.8 9.5l6.4-.9z"/></svg>';
let FYENI='';/* az önce takip edilen: yıldızı bir kez dolar */
function fBtn(k,id){const on=isF(k,id);return`<button class="fol${on?' on':''}${on&&FYENI===k+'|'+id?' dol':''}" data-fol="${k}|${esc(id)}" aria-pressed="${on}" title="${on?'Takibi bırak':'Takip et'}">${STAR}<span>${on?'Takiptesin':'Takip et'}</span></button>`}
/* yazısı değişen düğme: iki yazının uzun olanı kadar yer tutar, dokununca genişlemez */
function enGenis(a,b){return`<span class="eng"><span>${a}</span><span aria-hidden="true">${b}</span></span>`}
const LNAME=id=>id==='UYL'?'UEFA Gençlik Ligi':LIG[id];
/* açık pencerenin arkasında kalmasın diye bildirim en üst katmanda gösterilir */
function onAl(e){try{e.popover='manual';if(e.matches(':popover-open'))e.hidePopover();e.showPopover();void e.offsetWidth}catch(x){}}
function ftoast(t){let d=document.getElementById('ftoast');if(!d){d=document.createElement('div');d.id='ftoast';d.setAttribute('role','status');document.body.appendChild(d)}d.textContent=t;document.getElementById('fktoast')?.classList.remove('on');onAl(d);d.classList.add('on');clearTimeout(ftoast.t);ftoast.t=setTimeout(()=>d.classList.remove('on'),2200)}
function toggleF(b){const[k,id]=b.dataset.fol.split('|');const on=isF(k,id);FOL[k]=on?FOL[k].filter(x=>x!==id):[...FOL[k],id];FYENI=on?'':b.dataset.fol;fsave();takipGonder();
  document.querySelectorAll('[data-fol]').forEach(x=>{if(x.dataset.fol===b.dataset.fol)x.outerHTML=fBtn(k,id)});
  ftoast(on?'Takipten çıkarıldı':'Takip ediliyor · ana sayfada görünecek');if(cat==='ALL'&&tab==='genel'&&!sheet.open)render();FYENI=''}
function fPlayer(n){const P=players('ALL').find(p=>p.n===n);if(!P)return'';
  const L=[...A.filter(a=>a.p===n).map(a=>({m:MID[a.m],a,u:0})),...UA.filter(a=>a.p===n).map(a=>({m:UM.find(x=>x.id===a.m),a,u:1}))].filter(x=>x.m&&x.m.fb!=null).sort((x,y)=>dk(x.m.d).localeCompare(dk(y.m.d)));
  const q=L.pop();let last='';
  if(q){const m=q.m,g=(q.u?UG:DATA.G).filter(x=>x.m===m.id&&x.pid===n).length;last=`<small class="fil">Son maç ${KT(m.d)} · ${HA(m.h)}${esc(m.o)} <span class="sc ${q.u?ures(m):res(m)}">${SKT(m)}</span>${q.a.pl?' · '+q.a.min+"'":' · oynamadı'}${g?' · '+golAd(g):''}</small>`}
  const cats=[...P.cats].sort((a,b)=>CATS.indexOf(a)-CATS.indexOf(b));
  return`<button class="fi" data-p="${esc(n)}">${avi(n,P.no)}<span class="fin"><b>${esc(n)}</b><small>${cats.join(' · ')}${POS[n]&&PNF(n)?' · '+PNF(n):''}</small><small class="fis"><b>${P.mp}</b> maç · <b>${P.min}</b> dk · <b>${P.g}</b> gol</small>${last}</span></button>`}
function fTeam(c){const u=SIRADAKI(c),l=allM(c).filter(m=>m.fb!=null).pop();
  const nx=u?`<button class="fl2" data-up="${UPS.indexOf(u)}"><small>Sıradaki</small><b>${day(u.d)} ${KT(u.d)} · ${esc(TT(u.d,u.t))}</b><span>${tb(u.o,'mini')}${HA(u.h)}${esc(u.o)}</span></button>`:'<p class="note" style="margin:0">Yeni maç yok.</p>';
  const ls=l?`<button class="fl2" ${l.uyl?'data-u':'data-m'}="${l.id}"><small>Son maç</small><b><span class="sc ${l.uyl?ures(l):res(l)}">${SKT(l)}</span></b><span>${tb(l.o,'mini')}${l.h?'':'@ '}${esc(l.o)}</span></button>`:'';
  return`<div class="fi ft"><span class="fth"><span class="hcat">${c}</span><b>Fenerbahçe ${c}</b><button class="lnk" data-go="${c}">Takım sayfası ›</button></span><span class="ftr">${nx}${ls}</span></div>`}
function fLeague(id){const R=id==='UYL'?UYL.ST:(ST[id]||{}).r||[];const i=R.findIndex(r=>r[0]==='Fenerbahçe');if(i<0)return'';const r=R[i];
  return`<button class="fi flg" data-fgo="${id==='UYL'?'U19':id}"><span class="fpos"><b>${i+1}</b><small>sıra</small></span><span class="fin"><b>${esc(LNAME(id))}</b><small>${r[1]} maç · <b>${r[7]}</b> puan · ${r[5]-r[6]>0?'+':''}${r[5]-r[6]} averaj</small><small class="fil">${R.length} takım içinde · tabloyu aç ›</small></span></button>`}
function followCard(){const n=FOL.p.length+FOL.l.length;
  if(!n)return'';
  const items=[...FOL.p.map(fPlayer),...FOL.l.map(fLeague)].join('');
  return`<section class="card fcard" data-g="tak"><h2>Takip ettiklerim<span>${n} · ${TOK?'her cihazda':'bu cihazda'}</span></h2><div class="fgrid">${items}</div></section>`}

/* ===== Ana sayfa yenilikleri (test): skor şeridi, takım kartı, filtre çipleri, son anlar ===== */
const KAD=n=>{const w=String(n).trim().split(/\s+/);return w.length<2?n:w.slice(0,-1).map(x=>x[0].toLocaleUpperCase('tr')+'.').join('')+' '+w[w.length-1]};
const CANLI='Canlı';
const SKR=m=>m.h?m.fb+' - '+m.op:m.op+' - '+m.fb,SKT=m=>SKR(m).replace(/ /g,'');
function golL(m){if(m.uyl){const u=UYL.M.find(x=>x.id===m.id);return u?u.g.filter(g=>g[2]).map(g=>({n:g[1],mi:String(g[0])})):[]}
  return DATA.G.filter(g=>g.m===m.id&&g.fb&&g.pid).map(g=>({n:g.pid,mi:g.mi||'',own:g.own}))}
function skorSerit(){
  const CS=['U19','U17','U16','U15','U14'],lv=UPS.filter(u=>CNB(u)),son=CS.map(c=>allM(c).filter(m=>m.fb!=null).pop()).filter(Boolean).sort((a,b)=>dk(b.d).localeCompare(dk(a.d)));
  const at=m=>m.uyl?'data-u':'data-m';
  const pill=m=>{const hm=m.h?'Fenerbahçe':m.o,aw=m.h?m.o:'Fenerbahçe';return`<button class="ssi" ${at(m)}="${m.id}"${LOGO[hm]&&LOGO[aw]?'':` aria-label="${m.c} ${esc(hm)} ${SKT(m)} ${esc(aw)}"`}><span class="ssc">${m.c}</span>${tb(hm,'mini')}<b class="sc ${res(m)}">${SKR(m).replace(/ /g,'')}</b>${tb(aw,'mini')}</button>`};
  const lpill=u=>{const v=CNB(u),hm=u.h?'Fenerbahçe':u.o,aw=u.h?u.o:'Fenerbahçe';return`<button class="ssi lv" data-up="${UPS.indexOf(u)}"><span class="ssc">${v.ms?'':'<i class="ssd"></i>'}${u.c} · <em class="ssv">${v.ms?'Maç sonu':`<span data-ldk="${u.id}">${CDK(u,v)||CANLI}</span>`}</em></span>${tb(hm,'mini')}<b class="sc lv" data-lv="${u.id}">${CNS(u,v).replace(/ /g,'')}</b>${tb(aw,'mini')}</button>`};
  const kart=m=>{const hm=m.h?'Fenerbahçe':m.o,aw=m.h?m.o:'Fenerbahçe',G=golL(m),dt=pd(m.d);
    return`<button class="ssk" ${at(m)}="${m.id}"><span class="ssh"><span class="hcat">${m.c}</span>${CL(m,'cl xs')}<small>${dt.getDate()} ${AYK[dt.getMonth()].slice(0,3)} · Maç sonu</small></span><span class="ssm">${tb(hm,'mini')}<b class="sc ${res(m)}">${SKR(m)}</b>${tb(aw,'mini')}</span><span class="ssn" aria-hidden="true"><span>${TN(hm)}</span><span>${TN(aw)}</span></span>${G.length?`<span class="ssg">${G.map(g=>`<span><img src="img/gol.webp" alt="" width="12" height="12">${esc(KAD(g.n))}${g.mi?` <small>${esc(g.mi)}'</small>`:''}</span>`).join('')}</span>`:''}</button>`};
  if(!son.length&&!lv.length)return'';
  return`<div class="ssr" data-g="son"><div class="ssb"><span class="ssl">Skorlar</span><div class="ssx">${lv.map(lpill).join('')}${son.map(pill).join('')}</div><button class="ssa" data-ssa aria-expanded="${SSA}" aria-label="Skorları aç"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button></div><div class="ssp"${SSA?'':' hidden'}><div class="ssks">${son.map(kart).join('')}</div><button class="ssall" data-t="maclar">Tüm maçlar ›</button></div></div>`}
let SSA=false,HF='all';
function hfChips(){const L=[['all','Tümü'],['tak','Takip ettiklerim'],['son','Sonuçlar'],['fik','Fikstür'],['ist','İstatistikler']];
  return`<nav class="hfc" aria-label="Filtre">${L.map(([k,l])=>`<button data-hf="${k}" aria-pressed="${HF===k}"${HF===k?' class="on"':''}>${l}</button>`).join('')}</nav>`}
const HG={'s-bugun':'fik','s-hafta':'fik','s-sonuc':'son','s-gol':'ist','s-yaris':'ist','s-yeni':'ist','s-rekor':'ist','s-sor':'ist'};
const hg=h=>h.replace(/id="(s-[a-z]+)"/g,(x,id)=>HG[id]?`${x} data-g="${HG[id]}"`:x);
function fikListe(){const L=UPS.filter(u=>macSon(u)>Date.now()).slice(0,12);if(!L.length)return'';const D={};L.forEach(u=>(D[u.d]=D[u.d]||[]).push(u));
  return`<section class="card fkl" data-g="fik" data-yalniz><h2>Gelecek maçlar</h2>${Object.keys(D).map(d=>{const x=pd(d);return`<div class="fkd">${GUNU[x.getDay()]} ${x.getDate()} ${AYK[x.getMonth()]}</div>${D[d].map(u=>{const h=u.h?'Fenerbahçe':u.o,a=u.h?u.o:'Fenerbahçe';return`<button class="fkr" data-up="${UPS.indexOf(u)}"><span class="hcat">${u.c}</span><span class="fkt h">${TN(h)}</span>${tb(h,'mini')}<b class="tim">${esc(TT(u.d,u.t))||'–'}</b>${tb(a,'mini')}<span class="fkt">${TN(a)}</span></button>`}).join('')}`}).join('')}</section>`}
/* telefonda ana sayfada üstteki sekmeler yok (alt menüyle aynı işi görüyordu); sıralama kartı ve kısayollar onların yerine */
const evSira=()=>`<div class="tlf" data-g="ist">${siraKart('fgo')}</div><div class="tlf kis" data-g="ist" data-yalniz><button class="btn" data-t="oyuncu">Oyuncu istatistikleri</button><button class="btn" data-t="takim">Takım istatistikleri</button></div><div class="tlf kis" data-g="son fik" data-yalniz><button class="btn" data-t="maclar">Tüm maçlar ›</button></div>`;
function takimKart(){const T=FOL.t.filter(c=>CATS.includes(c)).sort((a,b)=>CATS.indexOf(a)-CATS.indexOf(b));
  if(!T.length){TKE=false;}if(!T.length)return`<section class="card tkb${FOL.p.length+FOL.l.length?'':' bos'}" data-g="tak"><h2 class="tk1">Takımını seç<span>form, sıralama ve sıradaki maç burada görünür</span></h2><h2 class="tk2">Henüz takip ettiğin yok</h2><p class="tk2">Bir takım ya da oyuncu seç; maçları, sonuçları ve sırası burada toplansın.</p><div class="tkbs">${CATS.map(c=>`<button class="fol" data-fol="t|${c}" aria-pressed="false" aria-label="${c} ${TRE('takımını takip et','follow')}"><span>${c}</span></button>`).join('')}</div><button class="btn wide tk2" data-araac>Oyuncu ara</button></section>`;
  const one=c=>{const u=SIRADAKI(c),F=allM(c).filter(m=>m.fb!=null).slice(-5),R=(ST[c]||{}).r||[],i=R.findIndex(r=>r[0]==='Fenerbahçe'),r=R[i],lv=u&&CNB(u),f=!r||R.length<2?0:i?R[0][7]-r[7]:r[7]-R[1][7];
    const du=!r?'':`${r[7]} ${TRE('puan','points')}, `+(i?(f?TRE(`liderin ${f} puan arkasında`,`${f} behind the leaders`):TRE('liderle eşit','level with the leaders')):(f?TRE(`ikincinin ${f} puan önünde`,`${f} clear at the top`):TRE('ikinciyle eşit','level with second place')));
    const nx=u?`<button class="tkw" data-up="${UPS.indexOf(u)}" aria-label="${lv&&!lv.ms?CANLI:'Sıradaki maç'}: ${esc(u.o)}, ${u.h?'İç saha':'Deplasman'}, ${KT(u.d)} ${esc(TT(u.d,u.t))}"><small>${lv?(lv.ms?'Maç sonu':`<span data-ldk="${u.id}">${CDK(u,lv)||CANLI}</span>`):TRE('Sıradaki','Next')}</small>${tb(u.o,'mini')}<b>${TN(u.o)}</b><span>${lv?`<b class="sc lv${lv.ms?' bt':''}" data-lv="${u.id}">${CNS(u,lv)}</b>`:`${KT(u.d)}${u.t?` <b>${esc(TT(u.d,u.t))}</b>`:''}`}</span></button>`:'<p class="note">Yeni maç yok.</p>';
    return`<div class="tkc"><button class="tku" data-go="${c}">${r?`<b class="n">${i+1}.</b>`:''}<span><b>Fenerbahçe ${c}</b>${du?`<small>${du}</small>`:''}</span>${OKI}</button>${F.length?`<div class="tkq"><small>${TRE(`Son ${F.length} maç`,`Last ${F.length}`)}</small><span>${F.map(m=>`<button ${m.uyl?'data-u':'data-m'}="${m.id}" aria-label="${esc(m.o)} ${SKR(m)}">${tb(m.o,'mini')}<b class="${res(m)}">${SKT(m)}</b></button>`).join('')}</span></div>`:''}${nx}</div>`};
  const ed=`<div class="tkbs tked"${TKE?'':' hidden'}>${CATS.map(c=>{const on=FOL.t.includes(c);return`<button class="fol${on?' on':''}${on&&FYENI==='t|'+c?' dol':''}" data-fol="t|${c}" aria-pressed="${on}">${STAR}<span>${c}</span></button>`}).join('')}</div>`;
  return`<section class="tks" data-g="tak"><div class="tkh"><span>Takımlarım</span><button class="tke" data-tke aria-expanded="${TKE}">${TKE?'Tamam':'Düzenle'}</button></div>${ed}<div class="tkx${T.length>1?' cok':''}">${T.map(one).join('')}</div></section>`}
let TKE=false;
document.addEventListener('click',e=>{if(e.target.closest('[data-araac]')){const i=document.getElementById('q');scrollTo({top:0,behavior:'instant'});i.focus()}});
function tekrarlar(){if(typeof TEK==='undefined')return'';const L=[];
  Object.entries(TEK).forEach(([k,v])=>{const d=k.slice(0,10),o=k.slice(11),m=[...M,...UM].find(x=>x.d===d&&x.o===o);if(m&&Array.isArray(v)&&/^https:\/\//.test(v[1]||''))L.push({m,kn:v[0]||'',u:v[1]})});
  if(!L.length)return'';L.sort((a,b)=>dk(b.m.d).localeCompare(dk(a.m.d)));
  return`<section class="card ani" data-g="son"><h2>Maç tekrarları<span>tam maç videoları</span></h2><div class="anx">${L.map(({m,kn,u})=>{const hm=m.h?'Fenerbahçe':m.o,aw=m.h?m.o:'Fenerbahçe',dt=pd(m.d);
    return`<a class="tkk" href="${esc(u)}" target="_blank" rel="noopener"><span class="tki"><img src="img/og/m/${m.id}.jpg" alt="" loading="lazy"><i class="tkpl" aria-hidden="true"></i>${kn?`<span class="anl">${esc(kn)}</span>`:''}</span><span class="ana"><span class="hcat">${m.c}</span>${tb(hm,'mini')}<b>${m.fb==null?'':SKR(m)}</b>${tb(aw,'mini')}<small>${dt.getDate()} ${AYK[dt.getMonth()].slice(0,3)}</small></span></a>`}).join('')}</div></section>`}
addEventListener('scroll',()=>{const h=document.querySelector('.hfc');if(h)h.classList.toggle('stuck',h.getBoundingClientRect().top<=parseFloat(getComputedStyle(h).top)+1)},{passive:true});
document.addEventListener('click',e=>{const f=e.target.closest('[data-hf]');if(f){if(f.closest('#alt'))return altK?altKc(0):altGit(f.dataset.hf);HF=f.dataset.hf;const x=document.getElementById('hfx');if(x)x.dataset.f=HF;document.querySelectorAll('[data-hf]').forEach(b=>{const on=b.dataset.hf===HF;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});return}
  const rt=e.target.closest('[data-rtg]');if(rt){ROPEN=!ROPEN;rt.setAttribute('aria-expanded',ROPEN);const sp=rt.closest('section').querySelector('.rsp');sp.hidden=!ROPEN;if(ROPEN&&sp.animate)sp.animate([{opacity:0,transform:'translateY(-6px)'},{opacity:1,transform:'none'}],HRK(220));return}
  const s=e.target.closest('[data-ssa]');if(s){SSA=!SSA;s.setAttribute('aria-expanded',SSA);const p=s.closest('.ssr').querySelector('.ssp');if(!SSA&&!RM()&&p.animate){p.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateY(-6px)'}],HRK(140)).onfinish=()=>{if(!SSA)p.hidden=true};return}p.getAnimations?.().forEach(a=>a.cancel());p.hidden=!SSA;if(SSA&&p.animate)p.animate([{opacity:0,transform:'translateY(-6px)'},{opacity:1,transform:'none'}],HRK(220))}});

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
  else{b.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg><span class="hl">Giriş yap</span>`;b.title='Giriş yap'}
  b.setAttribute('aria-label',TOK&&UYE&&UYE.ad?'Hesabın: '+UYE.ad:b.title)}
const GIZ=`<div class="gzk"><b>Kısaca</b><p>Hesap açmak isteğe bağlı</p><p>E-postanı, adını ve şifreni saklamıyoruz</p><p>Reklam ya da izleme çerezi yok</p><p>Kaldırma talebini 1 gün içinde yapmaya çalışırız</p></div><p>FK Maç Merkezi'nde hesap açmak isteğe bağlıdır. Hesapsız da her şeyi görebilir, takip ettiklerini o cihazda saklayabilirsin.</p>
<p><b>Ne saklıyoruz?</b> Google ile giriş yaptığında Google bize senin kim olduğunu doğrular. Biz bundan sadece <b>tek yönlü şifrelenmiş bir kimlik numarası</b> üretip saklarız. Bunun yanında seçtiğin <b>kullanıcı adı</b> ve <b>takip listen</b> durur. Kendin bir <b>profil fotoğrafı</b> eklersen onu da küçültülmüş hâliyle saklarız; fotoğraf telefonunda küçültülürken içindeki konum ve cihaz bilgileri silinir.</p>
<p><b>Ne saklamıyoruz?</b> E-posta adresin, adın, Google profil fotoğrafın ve şifren. Şifreni zaten hiçbir zaman görmeyiz; giriş Google'ın kendi sayfasında olur.</p>
<p><b>Kim görebilir?</b> Takip listeni, kullanıcı adını ve profil fotoğrafını sadece sen görürsün; başkalarına gösterilmez. Veriler Cloudflare'in sunucularında tutulur.</p>
<p><b>Silme:</b> Profil fotoğrafını istediğin zaman kaldırabilirsin. "Hesabımı sil" düğmesi hesabını, takip listeni ve profil fotoğrafını kalıcı olarak hemen siler. Verdiğin oylar ve kurduğun 11’ler isimsiz olarak kalır.</p>
<p><b>Telefon bildirimleri</b> isteğe bağlıdır ve hesap gerektirmez. Açarsan sadece tarayıcının verdiği <b>bildirim adresi</b> ve seçimlerin (takımlar, bildirim türleri, takip ettiğin oyuncular, sessiz saatler) saklanır; adın ya da hesabınla bağlantısı yoktur. “Bildirimleri kapat” dediğin anda silinir.</p>
<p><b>Maçın oyuncusu, haftanın 11’i ve ilk yarının en iyi 11’i</b> hesap gerektirir. Seçimin kullanıcı adınla birlikte saklanır ve sitede gösterilmez; ziyaretçiler yalnızca sonucu görür. Kayıtlara yalnızca site yönetimi erişebilir; bunun nedeni bot oylarını ve aynı kişinin birden çok hesapla oy vermesini önleyip oylamayı adil tutmaktır. Şüpheli oylar geçersiz sayılabilir. Hesabını silersen seçimlerin isimsiz kalır.</p>
<h4>Oyuncu bilgileri ve fotoğraflar</h4>
<p>Maç kadroları, goller, kartlar ve dakikalar TFF ve UEFA'nın herkese açık maç sayfalarından gelir; doğum yılı ve kariyer yolu TFF'nin oyuncu sayfasından alınır. 18 yaşından küçük oyuncular için yalnızca doğum yılını yazarız. Fotoğraflar kulübün resmî paylaşımlarından ya da oyuncuların ve ailelerinin bize gönderdiklerinden gelir.</p>
<p><b>Kaldırma talebi:</b> Oyuncunun kendisi ya da velisiysen fotoğrafın, doğum yılının, kariyer yolunun ya da oyuncu sayfasının tamamının kaldırılmasını isteyebilirsin. Kimlik sormuyoruz; 1 gün içinde kaldırmak için elimizden geleni yaparız. <button class="lnk" data-rep="kaldir|">Kaldırma talebi gönder ›</button></p>
<h4>Ziyaret sayımı</h4>
<p>Reklam ya da izleme çerezi kullanmıyoruz. Kaç kişinin hangi sayfaya girdiğini görmek için çerezsiz Cloudflare Web Analytics kullanıyoruz; seni tanıyacak bir bilgi saklamaz.</p>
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
  if(!TOK){openSheet(`<div class="ph"><button class="back" data-hkapat>✕ Kapat</button><h3 style="margin:14px 0 4px">Giriş yap</h3><p>Takip ettiğin oyuncular, takımlar ve ligler telefonunda ve bilgisayarında aynı olsun.</p></div><div class="pb"><section class="card hsc"><div id="gbtn" class="gbtn">${GCID?'<p class="note">Google yükleniyor…</p>':'<p class="note">Google ile giriş çok yakında açılacak.</p>'}</div><p class="rpst" id="hst" role="status"></p><p class="hguv">${KILI}Google'daki e-postanı, adını ve fotoğrafını kaydetmiyoruz. Şifren hiçbir zaman bize gelmez.</p><button class="lnk" data-gizlilik>Gizlilik: neyi saklıyoruz? ›</button></section></div>`);
    if(GCID)gsiYukle().then(()=>{google.accounts.id.initialize({client_id:GCID,callback:gCred,auto_select:false,itp_support:true,use_fedcm_for_button:true});const g=document.getElementById('gbtn');if(!g)return;g.innerHTML='';google.accounts.id.renderButton(g,{theme:'filled_black',size:'large',shape:'pill',text:'continue_with',locale:TRE('tr','en'),width:Math.max(200,Math.min(280,g.clientWidth||280))})}).catch(()=>{const g=document.getElementById('gbtn');if(g)g.innerHTML='<p class="note">Google yüklenemedi. Reklam/izleyici engelleyici açıksa bu site için kapatıp tekrar dene.</p>'});
    return}
  const n=FOL.p.length+FOL.t.length+FOL.l.length;
  openSheet(`<div class="ph"><button class="back" data-hkapat>✕ Kapat</button><div class="hhd"><button class="havb" data-hfoto aria-label="Profil fotoğrafı ${UYE&&UYE.foto?'değiştir':'ekle'}">${avH(1)}<span class="hcam">${CAM}</span></button><div><h3 style="margin:0">${esc((UYE&&UYE.ad)||'Hesabın')}</h3><p>Google ile giriş yapıldı</p></div></div></div>
  <div class="pb"><section class="card hsc"><h2>Takip ettiklerim</h2><p>${n?`<b>${FOL.t.length}</b> takım · <b>${FOL.p.length}</b> oyuncu · <b>${FOL.l.length}</b> lig. Telefonunda ve bilgisayarında aynı.`:'Henüz bir şey takip etmiyorsun. Oyuncu, takım ve lig sayfalarındaki “Takip et” düğmesine bas.'}</p><button class="btn sm" data-go="ALL">Ana sayfada gör</button></section>
  <section class="card hsc"><h2>Bildirimler</h2><p class="note" style="margin:0 0 10px">Seçtiğin takımların golleri, ilk 11'i, skorları ve maç hatırlatmaları telefonuna gelsin.</p><button class="btn sm" data-bilac>Bildirim ayarları</button></section>
  <section class="card hsc"><h2>Hesap</h2><div class="hbt"><button class="btn sm" data-hfoto>${UYE&&UYE.foto?'Fotoğrafı değiştir':'Profil fotoğrafı ekle'}</button>${UYE&&UYE.foto?'<button class="btn sm" data-hfsil>Fotoğrafı kaldır</button>':''}<button class="btn sm" data-hadi>${KALI}Kullanıcı adını değiştir</button><button class="btn sm" data-gizlilik>Gizlilik</button><button class="btn sm" data-hcikis>Çıkış yap</button><button class="btn sm hsil" data-hsil>Hesabımı sil</button></div><p class="rpst" id="hst" role="status"></p></section></div>`)}
function gizAc(){openSheet(`<div class="ph"><button class="back" data-hgeri>← Geri</button><h3 style="margin:14px 0 0">Gizlilik</h3></div><div class="pb"><section class="card hsc gz">${GIZ}</section></div>`)}
async function hCikis(){await hapi('cikis','POST').catch(()=>{});tokYaz('');UYE=null;hBtn();shut();ftoast('Çıkış yapıldı · takiplerin bu cihazda kaldı')}
async function hSil(b){if(!b.dataset.emin){b.dataset.emin=1;b.textContent='Emin misin? Kalıcı olarak silinecek — tekrar bas';return}
  const r=await hapi('','DELETE').catch(()=>({}));if(r.ok){tokYaz('');UYE=null;hBtn();shut();ftoast('Hesabın ve verilerin silindi')}else{const st=document.getElementById('hst');st.className='rpst err';st.textContent='Silinemedi, tekrar dener misin?'}}
/* Profil fotoğrafı: telefonda kare kırpılır, 192 px'e küçültülür (EXIF/konum silinir), en çok ~46 KB */
let FK=null;
function fotoSec(){let i=document.getElementById('hfin');if(!i){i=document.createElement('input');i.type='file';i.accept='image/*';i.id='hfin';i.hidden=true;i.addEventListener('change',()=>{const f=i.files&&i.files[0];i.value='';if(f)fotoAc(f)});document.body.appendChild(i)}i.click()}
async function fotoAc(file){
  if(file.type&&!/^image\//.test(file.type))return ftoast('Bu bir fotoğraf dosyası değil');
  if(file.size>30e6)return ftoast('Fotoğraf çok büyük. En fazla 30 MB olabilir.');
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
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='hadi')hAdKaydet();
  if(e.key==='Escape'){const m=document.querySelector('.shm:not([hidden])');if(m){m.hidden=true;const b=m.previousElementSibling;b.setAttribute('aria-expanded','false');b.focus()}}});
async function hesapBasla(){hBtn();if(!TOK)return;const r=await hapi('ben').catch(()=>null);if(r&&r.ok){UYE=r.uye;const yerel=FOL;FOL=temizF(r.uye.takip);fsave();hBtn();if(JSON.stringify(yerel)!==JSON.stringify(FOL))render()}}
/* karşılaştırmaya oyuncu ekleme: öneriler kutunun altında (tarayıcının hazır listesi iPhone'da yalnızca klavye şeridinde görünüyordu) */
const yokAra=(Q,st)=>`<p class="note yokara"${st}>${TRE(`“${esc(Q.trim())}” için sonuç yok. Oyuncunun yalnızca adını ya da soyadını yazmayı dene.`,`No results for “${esc(Q.trim())}”. Try just the player's first name or surname.`)}</p>`;
function kAra(){const i=document.getElementById('kadd'),k=document.getElementById('kres');if(!i||!k)return;const v=norm(i.value.trim()),L=v?isimAra(players('ALL').filter(p=>!KAR.includes(p.n)),v).slice(0,8):[];
  k.innerHTML=L.map(p=>`<button type="button" role="option" aria-selected="false" data-kek="${esc(p.n)}">${avi(p.n,p.no,'mini')}<span>${esc(p.n)}</span><small>${[...p.cats].sort().join(', ')}${POS[p.n]?' · '+PNF(p.n):''}</small></button>`).join('')||yokAra(i.value,'');k.hidden=!v;
  if(L.length)k.setAttribute('role','listbox');else k.removeAttribute('role');i.setAttribute('aria-expanded',String(!!L.length));
  const d=document.getElementById('kdur');if(d)d.textContent=!v?'':L.length?TRE(`${L.length} öneri`,`${L.length} suggestion${L.length>1?'s':''}`):TRE('Sonuç yok','No results')}
function kEkle(n){if(!KAR.includes(n)&&KAR.length<4)KAR.push(n);ksave();render();const t=document.querySelector('.kscroll');if(t)t.scrollLeft=t.scrollWidth;if(matchMedia('(hover:hover)').matches)document.getElementById('kadd')?.focus()}
document.addEventListener('input',e=>{if(e.target.id==='kadd')kAra()});
document.addEventListener('focusin',e=>{if(e.target.id==='kadd'&&e.target.value.trim())kAra()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-kek]');if(b)return kEkle(b.dataset.kek);const k=document.getElementById('kres');if(k&&!k.hidden&&!e.target.closest('.kadd')){k.hidden=true;document.getElementById('kadd').setAttribute('aria-expanded','false')}});
document.addEventListener('keydown',e=>{const k=e.target.closest&&e.target.closest('.kadd')&&document.getElementById('kres');if(!k||k.hidden||e.isComposing)return;const i=document.getElementById('kadd'),L=[...k.querySelectorAll('button')],x=L.indexOf(document.activeElement);
  if(e.key==='Escape'){e.preventDefault();i.focus();k.hidden=true;i.setAttribute('aria-expanded','false')}
  else if(e.key==='Enter'&&e.target===i&&L[0]){e.preventDefault();i.blur();kEkle(L[0].dataset.kek)}
  else if(e.key==='ArrowDown'&&L.length){e.preventDefault();L[Math.min(x+1,L.length-1)].focus()}
  else if(e.key==='ArrowUp'&&x>=0){e.preventDefault();(L[x-1]||i).focus()}});
const TIT={ALL:'FK Maç Merkezi · Fenerbahçe altyapısı maçları ve istatistikleri'};
/* DZ: çizilen sayfayı seçilen düzene çevirir (dosyanın sonundaki Düzen bölümü) */
let DZ=null;
function render(){cizim();if(DZ)DZ()}
function cizim(){const hc=document.querySelector('.card.head'),v0=document.getElementById('view');kbar();
  if(pg){hc.style.display='none';if(pg.k==='m'){v0.innerHTML=matchPage(pg);document.title=matchTitle(pg);kbar();return}if(pg.k==='h'){v0.innerHTML=haftaPage(pg.w);document.title='Haftanın özeti | FK Maç Merkezi';kbar();return}if(pg.k==='s'){v0.innerHTML=sssPage();document.title='Sık sorulan sorular | FK Maç Merkezi';kbar();return}v0.innerHTML=pg.k==='p'?playerPage(pg.n):cmpPage();document.title=pg.k==='p'?(pg.n?pg.n+' · Fenerbahçe '+[...(players('ALL').find(p=>p.n===pg.n)||{cats:new Set()}).cats].join(', ')+' | FK Maç Merkezi':'Oyuncu bulunamadı | FK Maç Merkezi'):'Oyuncu karşılaştır | FK Maç Merkezi';kbar();return}
  hc.style.display='';document.title=cat==='ALL'?TIT.ALL:'Fenerbahçe '+cat+' · maçlar, puan durumu, kadro | FK Maç Merkezi';head();scrollHints();const v=document.getElementById('view');v.innerHTML=tab==='genel'?genel():tab==='puan'?puan():tab==='maclar'?maclar():tab==='kadro'?kadroV():tab==='oyuncu'?oyuncu():tab==='uyl'?uyl():takim()}
const sheet=document.getElementById('sheet'),panel=document.getElementById('panel'),stack=[];
/* kapatma düğmesi her pencerede sağ üstte; "Geri" yalnızca önceki pencereye dönülecekse */
const KPX='<button class="kpx" data-kapat aria-label="Kapat"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>';
/* boş ekranlardaki saha çizimi (saha.js) yalnızca gerekince yüklenir */
const SAHAK='<div class="bsaha" data-saha></div>';let sahaP=null;
function sahaKur(){const L=[...document.querySelectorAll('[data-saha]:empty')];if(!L.length)return;if(window.FKSAHA)return L.forEach(window.FKSAHA);if(sahaP)return;
  sahaP=document.createElement('script');sahaP.src='/saha.js'+((document.querySelector('script[src*="app."]')?.src.match(/\?v=\w+/)||[''])[0]);sahaP.onerror=()=>{sahaP=null};document.head.appendChild(sahaP)}
{const v=document.getElementById('view');if(v){new MutationObserver(sahaKur).observe(v,{childList:true});queueMicrotask(sahaKur)}}
function openSheet(h){panel.innerHTML=h;sahaKur();const p=panel.querySelector('.ph');
  if(p){p.querySelector('[data-hkapat]')?.remove();if(stack.length<2)p.querySelector('#bk')?.remove();p.insertAdjacentHTML('beforeend',KPX);p.classList.add('kpv');p.classList.toggle('gvar',!!p.querySelector('.back'))}
  if(!sheet.open)sheet.showModal();sheet.scrollTop=0;panel.querySelector('.back,.kpx')?.focus({preventScroll:true});
  /* telefonda uzun pencerenin sonunda da büyük kapatma düğmesi: başparmak yukarıdaki çarpıya uzanmasın */
  if(innerWidth<=820&&sheet.scrollHeight>sheet.clientHeight*1.15&&!panel.querySelector('.h11r,input,.pb .btn.wide'))panel.insertAdjacentHTML('beforeend','<div class="kpal"><button class="btn wide" data-kapat>Kapat</button></div>')}
function shut(){stack.length=0;if(sheet.open)sheet.close()}
function back(){stack.pop();if(stack.length){const[t,x]=stack.pop();t==='m'?showMatch(x):t==='u'?showUyl(x):t==='t'?showUylTable():t==='x'?showUp(x):t==='r'?report(x):t==='o'?showOpp(x):t==='c'?(x==='a2hs'?a2hsSheet():x==='info'?catInfo():x==='allp'?allPlayed():/^\d+$/.test(x)?calSheet(x):shut()):showPlayer(x)}else shut()}

function snipRows(T,a,b,o){const keep=new Set();[a,b].forEach(i=>{for(let k=i-1;k<=i+1;k++)if(k>=0&&k<T.length)keep.add(k)});const ix=[...keep].sort((x,y)=>x-y);let prev=-1,h='';ix.forEach(i=>{if(prev>=0&&i>prev+1)h+=`<tr class="gap"><td colspan="5">⋯</td></tr>`;prev=i;const rr=T[i],me=norm(rr[0])===norm('Fenerbahçe'),ot=norm(rr[0])===norm(o);h+=`<tr class="${me?'me':''}${ot?' ot':''}"><td>${i+1}</td><td><span class="tn">${tb(rr[0],'mini')}${esc(rr[0])}</span></td><td>${rr[1]}</td><td>${rr[5]-rr[6]>0?'+':''}${rr[5]-rr[6]}</td><td><b>${rr[7]}</b></td></tr>`});return h}
function stRow(u){const T=u.uyl?UYL.ST:(ST[u.c]||{}).r||[];const f=n=>{const i=T.findIndex(r=>norm(r[0])===norm(n));return i<0?null:{i,r:T[i]}};return{T,fb:f('Fenerbahçe'),op:f(u.o)}}
const BR={uyl1:'FB TV',uyl4:'FB TV'};
function oppForm(c,uyl,team,beforeW){const R=(uyl?FORM.UYL:FORM[c])||[];const t=norm(team);return R.filter(r=>(norm(r[1])===t||norm(r[2])===t)&&(beforeW==null||r[0]<beforeW)).sort((a,b)=>a[0]-b[0]).slice(-5).map(r=>{const hm=norm(r[1])===t,ts=hm?r[3]:r[4],os=hm?r[4]:r[3];return{o:hm?r[2]:r[1],s:r[3]+'-'+r[4],r:ts>os?'W':ts<os?'L':'D',w:r[0]}})}
function formCard(fbL,opp,opL,sub){const fbH=fbL.map(m=>`<button class="fm ${res(m)}" ${m.uyl?'data-u':'data-m'}="${m.id}" title="${esc(m.o)} · ${KT(m.d)}">${tb(m.o,'mini')}<span>${m.h?m.fb+'-'+m.op:m.op+'-'+m.fb}</span></button>`).join('');
  const opH=opL.map(x=>`<span class="fm ${x.r}" title="${esc(x.o)} · ${x.w}. hafta">${tb(x.o,'mini')}<span>${x.s}</span></span>`).join('');
  const row=(t,h)=>`<div class="frow"><span class="frt">${tb(t,'mini')}<b>${esc(t)}</b></span>${h?`<div class="fmr">${h}</div>`:'<p class="note" style="margin:0">Maç yok.</p>'}</div>`;
  return`<section class="card"><h2>Form<span>${sub}</span></h2>${row('Fenerbahçe',fbH)}${row(opp,opH)}</section>`}
const YAYB=(d,o)=>{const v=typeof YAY!=='undefined'&&d&&o&&YAY[d+' '+o];return Array.isArray(v)&&v[0]?{k:String(v[0]),u:/^https:\/\/[^\s"'<>]+$/.test(v[1]||'')?v[1]:''}:null};
function yayinCard(key,uyl,h,played,d,o){const y=YAYB(d,o),ch=y?y.k:BR[key];if(played&&!ch&&!(uyl&&h))return'';
  if(!ch&&!played&&!(uyl&&h))return`<p class="yay1"><span class="yayi" aria-hidden="true"></span>Yayın bilgisi maç gününe yakın açıklanır</p>`;
  return`<section class="card yay"><span class="yayi" aria-hidden="true"></span><div><b>${ch?esc(ch):played?'Yayın bilgisi yok':'Yayın bilgisi henüz açıklanmadı'}</b><small>${ch?(played?'Maç bu kanaldan canlı yayınlandı.':'Canlı yayın'):uyl&&h?'İç saha UEFA Gençlik Ligi maçlarımız FB TV’den yayınlandı.':'Akademi maçlarının yayın bilgisi genelde maç gününe yakın açıklanır.'}</small></div>${y&&y.u?`<a class="yayl" href="${esc(y.u)}" target="_blank" rel="noopener">${played?'Yayın sayfası ›':'Canlı izle ›'}</a>`:''}</section>`}
function showUp(k){const u0=UPS[+k];if(!u0)return;if(u0.id&&!u0.uyl)return goPage({k:'m',kind:'x',id:u0.id});stack.push(['x',k]);openSheet(upHTML(u0))}
const CNB=u=>{const v=typeof CN!=='undefined'&&u&&CN[u.id];return v&&Array.isArray(v.s)?v:null};
const CNS=(u,v)=>u.h?v.s[0]+' - '+v.s[1]:v.s[1]+' - '+v.s[0];
/* canlı maç dakikası: panelde "Maç başladı" ve "2. yarı başladı" anlarından */
const CDK=(u,v)=>{if(!v||v.ms)return'';const hl=(u.c==='U14'||u.c==='U15')&&!u.uyl?40:45,n=Date.now();if(v.b2){const m=hl+Math.floor((n-v.b2)/60000)+1;return(m>hl*2?`${hl*2}+${Math.min(m-hl*2,15)}`:m)+"'"}if(v.iy)return'Devre arası';if(v.bas){const m=Math.floor((n-v.bas)/60000)+1;return(m>hl?`${hl}+${Math.min(m-hl,15)}`:m)+"'"}return''};
setInterval(()=>document.querySelectorAll('[data-ldk]').forEach(e=>{const u=UP.find(x=>x.id===e.dataset.ldk);if(u&&typeof CN!=='undefined'&&CN[u.id]){const t=CDK(u,CN[u.id]);if(t)e.textContent=t}}),20000);
/* Panelden girilen canlı skor: /api/canli (D1). Maç saatine yakınken 30 sn'de bir sorulur, değişince sayfa yenilenir. */
const CN0=typeof CN!=='undefined'?{...CN}:{};let CNL={},CNS0='';
function canliCek(zorla){if(typeof CN==='undefined')return;const n=Date.now();if(!zorla&&!UP.some(u=>{if(!u.id||!u.t)return false;const t=ist(u.d,u.t).getTime();return n>t-30*60000&&n<t+4*3600000}))return;
  fetch('/api/canli',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(o=>{if(!o||typeof o!=='object')return;const j=JSON.stringify(o);if(j===CNS0)return;const ilk=!CNS0;CNS0=j;
    for(const k of Object.keys(CNL))if(!(k in o)){delete CN[k];if(CN0[k])CN[k]=CN0[k]}CNL=o;Object.assign(CN,o);
    if(ilk&&!Object.keys(o).length)return;if(!sheet.open)render()}).catch(()=>{})}
setTimeout(()=>canliCek(true),400);setInterval(()=>canliCek(),30000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)canliCek()});
const IKNO=n=>{let r='';for(const a of (DATA.A||[]))if(a[1]===n&&a[2])r=a[2];return r};
function ikCard(u){const k=typeof IK!=='undefined'&&IK[u.id];if(!k||!Array.isArray(k.dz))return'';const sn=n=>{const w=n.split(' ');return w.length>1?w[0][0]+'. '+w[w.length-1]:n};
  const v=CNB(u)||{},G=n=>(v.g||[]).filter(x=>x[1]===n).length,AS=n=>(v.g||[]).filter(x=>x[2]===n).length,K=n=>(v.k||[]).filter(x=>x[1]===n).pop(),O=n=>(v.d||[]).find(x=>x[1]===n),I=n=>(v.d||[]).find(x=>x[2]===n);
  const pt=(n,kind)=>{const g=G(n),c=K(n),x=kind==='in'?I(n):O(n);return`<button class="pt" data-p="${esc(n)}" title="${esc(n)}"><span class="pta">${avi(n,'','av')}${g?`<i class="ptg" role="img" aria-label="${g} gol">${g>1?`<b>${g}</b>`:''}</i>`:''}${AS(n)?`<i class="pas" role="img" aria-label="${AS(n)} asist">${AS(n)>1?`<b>${AS(n)}</b>`:''}</i>`:''}${c?`<i class="ptc ${c[2]==='sarı'?'yc':'rcd'}" role="img" aria-label="${esc(c[2])} kart"></i>`:''}${x?`<i class="pts ${kind}">${esc(x[0])}'</i>`:''}</span><span class="ptn"><em>${IKNO(n)}</em>${esc(sn(n))}</span>${kind==='in'&&x?`<small>↔ ${esc(sn(x[1]))}</small>`:''}</button>`};
  const ins=(v.d||[]).map(d=>d[2]);
  return`<section class="card"><h2>İlk 11<span>${esc(k.k||'Instagram')}</span></h2><div class="mpitch"><i class="pbx"></i><i class="pcc"></i>${k.dz.map(r=>`<div class="prow">${r.map(n=>pt(n,'out')).join('')}</div>`).join('')}</div>${ins.length?`<h3 class="subh">Oyuna girenler</h3><div class="pbench">${ins.map(n=>pt(n,'in')).join('')}</div>`:''}${(yd=>yd.length?`<p class="note ydt"><b>Yedekler:</b> ${yd.map(n=>`<span data-p="${esc(n)}">${esc(KAD(n))}</span>`).join(' · ')}</p>`:'')((k.yd||'').split(/\s*,\s*/).filter(n=>n&&!ins.includes(n)))}</section>`}
/* canlı maç olayları: bitmiş maçtaki "Maç olayları" kartıyla aynı görünüm (panelden gelen CN verisi) */
function liveEv(u){const v=CNB(u);if(!v)return'';const hm=!!u.h,hl=(u.c==='U14'||u.c==='U15')&&!u.uyl?40:45,kisa=n=>{const w=String(n).trim().split(/\s+/);return w.length<2?n:w.slice(0,-1).map(x=>x[0].toLocaleUpperCase('tr')+'.').join('')+' '+w[w.length-1]};
  const nk=x=>{const m=String(x||'').match(/^(\d+)(?:\+(\d+))?/);return m?+m[1]+(m[2]?+m[2]/100:0):null};
  const nm=(p,fb)=>{const t=String(p).trim().split(/\s+/).length>=3?kisa(p):p;return fb?`<button class="txp" data-p="${esc(p)}" title="${esc(p)}">${esc(t)}</button>`:`<span class="txp">${esc(t)}</span>`};
  const side=fb=>fb===hm?'L':'R',row=(mi,sd,body,cls='')=>`<div class="txr ${cls}">${sd==='L'?`<div class="txl">${body}</div>`:'<div></div>'}<span class="txm">${mi?esc(mi)+"'":'–'}</span>${sd==='R'?`<div class="txv">${body}</div>`:'<div></div>'}</div>`;
  const ev=[];(v.g||[]).forEach(g=>ev.push({n:nk(g[0]),t:'g',g}));(v.k||[]).forEach(k=>ev.push({n:nk(k[0]),t:'c',k}));
  const sg={};(v.d||[]).forEach(d=>{const k=String(d[0]||'');(sg[k]=sg[k]||[]).push(d)});Object.keys(sg).forEach(k=>ev.push({n:nk(k)==null?null:nk(k)+.001,t:'s',mi:k,l:sg[k]}));
  if(!ev.length)return'';const zl=ev.filter(e=>e.n!=null).sort((a,b)=>a.n-b.n||(a.t==='g'?-1:1)),zs=ev.filter(e=>e.n==null);
  let hh=0,aa=0,out='',ht=false;const htR=()=>{if(ht||!v.iy)return'';ht=true;const a=hm?v.iy[0]:v.iy[1],b=hm?v.iy[1]:v.iy[0];return`<div class="txs"><span>Devre arası · ${a} - ${b}</span></div>`};
  [...zl,...zs].forEach(e=>{if(e.n!=null&&e.n>=hl+1)out+=htR();
    if(e.t==='g'){const g=e.g,fb=g[1]!=='rakip';fb===hm?hh++:aa++;const own=g[1]==='kk',p=fb?(own?u.o:g[1]):u.o;
      out+=row(g[0],side(fb),`<span class="txi gl" role="img" aria-label="gol"></span><span class="txb">${nm(p,fb&&!own)}<small class="txsl"><b class="txsc">${hh} - ${aa}</b>${g[2]?`<span class="txas" title="asist: ${esc(g[2])}">${esc(kisa(g[2]))}</span>`:''}${own?'<span>kendi kalesine</span>':''}</small></span>`,'g')}
    else if(e.t==='c'){const k=e.k,fb=k[1]!=='rakip',red=k[2]!=='sarı';out+=row(k[0],side(fb),`<span class="${red?'rcd':'yc'}" aria-hidden="true"></span><span class="txb">${nm(fb?k[1]:u.o,fb)}<small>${k[2]==='çift sarı'?'ikinci sarıdan kırmızı':red?'kırmızı kart':'sarı kart'}</small></span>`)}
    else{const l=e.l,body=l.length>1?`<span class="txsub top"><span class="in" data-e="${TRE('Girdi','In')}">${l.map(d=>nm(d[2],1)).join('')}</span><span class="out" data-e="${TRE('Çıktı','Out')}">${l.map(d=>nm(d[1],1)).join('')}</span><small>aynı anda ${l.length} değişiklik</small></span>`:`<span class="txsub"><span class="in">${nm(l[0][2],1)}</span><span class="out">${nm(l[0][1],1)}</span></span>`;out+=row(e.mi,side(true),`<span class="txb" role="group" aria-label="oyuncu değişikliği">${body}</span>`,'s')}});
  if(v.y2||v.ms)out+=htR();const sk=hm?v.s[0]+' - '+v.s[1]:v.s[1]+' - '+v.s[0];
  return`<section class="card"><h2>Maç olayları<span>${hm?'Fenerbahçe solda':'Fenerbahçe sağda'}</span></h2><div class="tx">${out}<div class="txs"><span>${v.ms?'Maç sonu':'Şu an'} · ${sk}</span></div></div></section>`}
function upHTML(u){
  const h=u.h?'Fenerbahçe':u.o,a=u.h?u.o:'Fenerbahçe',dt=pd(u.d),lig=u.uyl?'UEFA Gençlik Ligi':LIG[u.c];
  const form=allM(u.c).filter(m=>m.fb!=null).slice(-5);
  const formHTML=form.map(m=>`<button class="fm ${res(m)}" ${m.uyl?'data-u':'data-m'}="${m.id}" title="${esc(m.o)} · ${KT(m.d)}">${tb(m.o,'mini')}<span>${m.h?m.fb+'-'+m.op:m.op+'-'+m.fb}</span></button>`).join('');
  const {T,fb,op}=stRow(u);
  let cmp='',tab='';
  if(fb&&op){
    const pm=(x,i)=>x.r[1]?(x.r[i]/x.r[1]).toFixed(2):'–';
    const rows=[['Sıra',fb.i+1+'.',op.i+1+'.',fb.i<op.i?1:fb.i>op.i?-1:0],['Puan',fb.r[7],op.r[7],Math.sign(fb.r[7]-op.r[7])],['Galibiyet',fb.r[2],op.r[2],Math.sign(fb.r[2]-op.r[2])],['Beraberlik',fb.r[3],op.r[3],0],['Mağlubiyet',fb.r[4],op.r[4],Math.sign(op.r[4]-fb.r[4])],['Maç başına gol',pm(fb,5),pm(op,5),Math.sign(fb.r[5]/fb.r[1]-op.r[5]/op.r[1])],['Maç başına yenen gol',pm(fb,6),pm(op,6),Math.sign(op.r[6]/op.r[1]-fb.r[6]/fb.r[1])],['Averaj',(fb.r[5]-fb.r[6]>0?'+':'')+(fb.r[5]-fb.r[6]),(op.r[5]-op.r[6]>0?'+':'')+(op.r[5]-op.r[6]),Math.sign((fb.r[5]-fb.r[6])-(op.r[5]-op.r[6]))]];
    cmp=`<section class="card"><h2>Sezon karşılaştırması<span>${u.uyl?'UEFA Gençlik Ligi':'lig'} · ${fb.r[1]} ve ${op.r[1]} maç</span></h2><div class="cmp"><div class="cmph">${tb('Fenerbahçe','mini')}<span></span>${tb(u.o,'mini')}</div>${rows.map(([l,x,y,w],i)=>{const p=Math.max(0,parseFloat(x)||0),q=Math.max(0,parseFloat(y)||0),mx=Math.max(p,q)||1;return`<div class="cmq"><div><b${w<0?' class="az"':''}>${x}</b><span>${l}</span><b${w>0?' class="az"':''}>${y}</b></div>${i?`<p aria-hidden="true"><i><u style="width:${Math.round(p/mx*100)}%"></u></i><i><u style="width:${Math.round(q/mx*100)}%"></u></i></p>`:''}</div>`}).join('')}</div></section>`;
    tab=`<section class="card"><h2>Puan durumu<span>${esc(lig)}</span></h2><div class="scroll"><table class="snip"><thead><tr><th>#</th><th>Takım</th><th>${KIS('O')}</th><th>${KIS('V')}</th><th>${KIS('P')}</th></tr></thead><tbody>${snipRows(T,fb.i,op.i,u.o)}</tbody></table></div></section>`;
  }
  const vs=allM('ALL').filter(m=>m.fb!=null&&norm(m.o)===norm(u.o)).reverse();
  const vsHTML=vs.length?vs.map(m=>{const hm=m.h?'Fenerbahçe':m.o,aw=m.h?m.o:'Fenerbahçe';return`<button class="hr" ${m.uyl?'data-u':'data-m'}="${m.id}"><span class="hcat">${m.c}</span>${CL(m,'cl xs')}<span class="hrt">${tb(hm,'mini')}<span class="sc ${res(m)}">${m.h?m.fb+' - '+m.op:m.op+' - '+m.fb}</span>${tb(aw,'mini')}</span><span class="hro"></span><span class="hrd">${KT(m.d)}</span></button>`}).join(''):`<p class="note" style="margin:0">Bu sezon akademi takımlarımız ${esc(u.o)} ile henüz karşılaşmadı.</p>`;
  return(`<div class="ph"><button class="back" id="bk">← Geri</button>
   <div class="uph"><span class="upm"><span class="hcat">${u.c}</span>${CL(u,'cl sm')}<span>${esc(lig)}${u.w?' · '+u.w+'. hafta':''}</span></span>
   <div class="upt"><div class="tm">${tb(h)}<b>${esc(h)}</b></div><div class="upc">${CNB(u)?`<span class="upk${CNB(u).ms?'':' lv'}" data-lv="${u.id}">${CNS(u,CNB(u))}</span>${CNB(u).ms?'<b class="msn">Maç sonu</b>':`<b class="onl">● <span data-ldk="${u.id}">${CDK(u,CNB(u))||'Canlı'}</span></b>`}`:`${u.t?`<span class="upk">${esc(TT(u.d,u.t))}</span>`:'<span class="stb">Saat henüz belli değil</span>'}`}<span>${GUNU[dt.getDay()]}, ${dt.getDate()} ${AYK[dt.getMonth()]}</span>${DURUM(u)?`<span class="upd">${DURUM(u)}</span>`:''}<small>${u.h?'İç saha':'Deplasman'}</small></div><div class="tm">${tb(a)}<b>${esc(a)}</b></div></div>
   ${u.n?`<p class="upn">${esc(u.n)}</p>`:''}</div></div>
   <div class="pb">
   ${venueBox(u,!!(u.id&&!u.uyl))}
   ${DURUM(u)&&!YAYB(u.d,u.o)&&!BR[u.uyl?'u:'+u.o:u.id]?'':yayinCard(u.uyl?'u:'+u.o:u.id,u.uyl,u.h,macSon(u)<Date.now(),u.d,u.o)}
   ${ucKart(u)}
   ${liveEv(u)}
   ${ikCard(u)}
   ${formCard(form,u.o,oppForm(u.c,u.uyl,u.o),(u.uyl?'UEFA Gençlik Ligi · ':'')+'son 5 maç')}
   ${cmp}${tab}
   <section class="card"><h2>Bu sezon ${esc(u.o)} maçları<span>tüm akademi</span><button class="lnk" data-opp="${esc(u.o)}">Tümü ›</button></h2><div class="hrs">${vsHTML}</div></section>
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
    G:DATA.G.filter(g=>g.m===id).map(g=>({mi:g.mi||'',n:g.n??mnum(g.mi),p:g.p,pid:g.pid,fb:g.fb,own:g.own,pen:g.k==='P',ig:g.ig,as:g.as||''})).sort((a,b)=>(a.n??999)-(b.n??999)),
    C,ap,S}
}
function showUylTable(){stack.push(['t','uyl']);openSheet(`<div class="ph"><button class="back" id="bk">← Geri</button><div class="uph"><span class="upm">${CL({uyl:1},'cl sm')}<span>UEFA Gençlik Ligi 2026/27 · lig aşaması</span></span><h3 class="rph" style="margin:0">Puan durumu</h3></div></div><div class="pb"><section class="card">${uylTable(false)}</section></div>`)}
function showPlayed(kind,id){goPage({k:'m',kind,id})}
function playedHTML(kind,id){
  const D=playedData(kind,id);if(!D){return''}
  const{m,G,C,ap,S,dur}=D,half=dur/2,hm=m.h,H=hm?'Fenerbahçe':m.o,AW=hm?m.o:'Fenerbahçe',hs=hm?m.fb:m.op,as=hm?m.op:m.fb,dt=pd(m.d),r=res(m);
  const side=fb=>fb===hm?'L':'R';
  // değişiklik eşleşmeleri
  const sIn={},sOut={};S.forEach(s=>{if(s.pairs)s.pairs.forEach(([o,i])=>{sIn[i]={n:s.n,w:o};sOut[o]={n:s.n,w:i}});else{s.grp.i.forEach(i=>sIn[i]={n:s.n,g:s.grp.o});s.grp.o.forEach(o=>sOut[o]={n:s.n,g:s.grp.i})}});
  // başlık golcüleri
  const kisaAd=n=>{if(n==='Rakip oyuncu')return n;const w=String(n).trim().split(/\s+/);return w.length<2?n:w.slice(0,-1).map(x=>x[0].toLocaleUpperCase('tr')+'.').join('')+' '+w[w.length-1]};
  const scl=fb=>{const k=[];G.filter(g=>g.fb===fb).forEach(g=>{const nm=g.p+(g.own?' (k.k.)':'');let e=k.find(x=>x.p===nm);if(!e)k.push(e={p:nm,d:kisaAd(g.p)+(g.own?' (k.k.)':''),t:[],c:0,a:[]});e.c++;if(g.mi)e.t.push(g.mi+"'"+(g.pen?' P':''));if(g.as&&!e.a.includes(g.as))e.a.push(g.as)});return k.map(e=>`<li title="${esc(e.p)}">${esc(e.d)}${e.t.length?` <span>${e.t.join(', ')}</span>`:e.c>1?` <span>×${e.c}</span>`:''}</li>`).join('')};
  const gL=scl(hm),gR=scl(!hm);
  // olay akışı
  const allT=G.every(g=>g.n!=null)&&m.fb!=null&&G.filter(g=>g.fb).length===m.fb&&G.filter(g=>!g.fb).length===m.op;let hh=0,aa=0;
  const ev=[];G.filter(g=>g.n!=null).forEach(g=>ev.push({n:g.n,t:'g',g}));C.filter(c=>c.n!=null).forEach(c=>ev.push({n:c.n,t:'c',c}));S.forEach(s=>ev.push({n:s.n+.001,t:'s',s}));
  ev.sort((a,b)=>a.n-b.n||(a.t==='g'?-1:1));
  const nm=(p,fb)=>{const t=String(p).trim().split(/\s+/).length>=3?kisaAd(p):p;return fb?`<button class="txp" data-p="${esc(p)}" title="${esc(p)}">${esc(t)}</button>`:`<span class="txp" title="${esc(p)}">${esc(t)}</span>`};
  const row=(n,mi,sd,body,cls='')=>`<div class="txr ${cls}">${sd==='L'?`<div class="txl">${body}</div>`:'<div></div>'}<span class="txm">${esc(mi)}'</span>${sd==='R'?`<div class="txv">${body}</div>`:'<div></div>'}</div>`;
  let htDone=false,out='';const ht=()=>{if(htDone)return'';htDone=true;const gh=G.filter(g=>g.n!=null&&g.n<=half+.5);const a=gh.filter(g=>g.fb===hm).length,b=gh.length-a;return`<div class="txs"><span>Devre arası${allT?` · ${a} - ${b}`:''}</span></div>`};
  ev.forEach(e=>{if(e.n>=half+1)out+=ht();
    if(e.t==='g'){const g=e.g;g.fb===hm?hh++:aa++;const tags=[g.pen?'penaltı':'',g.own?'kendi kalesine':'',g.note||''].filter(Boolean).join(' · '),sc=allT?`<b class="txsc">${hh} - ${aa}</b>`:'';
      out+=row(e.n,g.mi,side(g.fb),`<span class="txi gl" role="img" aria-label="gol"></span><span class="txb">${nm(g.pid||g.p,g.fb&&!g.own)}${sc||tags||g.as?`<small class="txsl">${sc}${g.as?`<span class="txas" title="asist: ${esc(g.as)}">${esc(kisaAd(g.as))}</span>`:''}${tags?`<span>${esc(tags)}</span>`:''}</small>`:''}</span>`,'g')}
    else if(e.t==='c'){const c=e.c,red=c.k!=='sarı';out+=row(e.n,c.mi,side(c.fb),`<span class="${red?'rcd':'yc'}" aria-hidden="true"></span><span class="txb">${nm(c.p,c.fb)}<small>${red?(/ikinci|2/.test(c.k)?'ikinci sarıdan kırmızı':'kırmızı kart'):'sarı kart'}</small></span>`)}
    else{const s=e.s;const body=s.pairs?s.pairs.map(([o,i])=>`<span class="txsub"><span class="in">${nm(i,1)}</span><span class="out">${nm(o,1)}</span></span>`).join(''):`<span class="txsub top"><span class="in" data-e="${TRE('Girdi','In')}">${s.grp.i.map(i=>nm(i,1)).join('')}</span><span class="out" data-e="${TRE('Çıktı','Out')}">${s.grp.o.map(o=>nm(o,1)).join('')}</span><small>aynı anda ${s.grp.i.length} değişiklik</small></span>`;
      out+=row(s.n,String(s.n),side(true),`<span class="txb" role="group" aria-label="oyuncu değişikliği">${body}</span>`,'s')}});
  if(ev.length)out+=ht();
  const untimed=G.filter(g=>g.n==null);
  const evHTML=ev.length?`<div class="tx">${out}<div class="txs"><span>Maç sonu · ${hs} - ${as}</span></div></div>${untimed.length?`<p class="note">Dakikası bilinmeyen gol: ${untimed.map(g=>esc(g.p)+(g.fb?'':' ('+esc(m.o)+')')+(g.as?' · asist: '+esc(g.as):'')).join(', ')}</p>`:''}`:untimed.length?`<div class="ugl">${untimed.map(g=>`<div class="ugr"><span class="ugi" aria-hidden="true"><img src="img/gol.webp" alt="" width="20" height="20"></span><span><span class="txgl"><b>${esc(g.fb?g.p:m.o)}</b>${g.as?`<span class="txas" title="asist">${esc(g.as)}</span>`:''}</span>${g.own?'<small>kendi kalesine</small>':''}</span></div>`).join('')}</div><p class="note" style="margin:10px 0 0">Dakikalar TFF verisi gelince eklenecek.</p>`:'<p class="note" style="margin:0">Bu maçın olayları yayımlanmadı.</p>';
  const miss=m.fb!=null&&G.filter(g=>!g.fb).length<m.op?'<p class="note">Rakip golcülerinin bir kısmı kaynakta yok.</p>':'';
  // kadro
  const gOf=n=>G.filter(g=>g.fb&&!g.own&&(g.pid||g.p)===n).length,cOf=n=>C.filter(c=>c.fb&&c.p===n);
  const xi=ap.filter(a=>a.xi).sort((a,b)=>(+a.no||99)-(+b.no||99)),sb=ap.filter(a=>!a.xi&&a.pl).sort((a,b)=>a.in-b.in),un=ap.filter(a=>!a.xi&&!a.pl);
  const pr=(a,sub)=>{const g=gOf(a.p);return`<button data-p="${esc(a.p)}"><span class="no">${a.no||''}</span>${avi(a.p,'','av')}<span class="lun"><span>${esc(a.p)}${g?` <span title="gol"><i class="ball"></i>${g>1?'×'+g:''}</span>`:''}${cOf(a.p).map(k=>` <span class="${k.k==='sarı'?'yc':'rcd'}" title="${esc(k.k)} ${esc(k.mi)}'"></span>`).join('')}</span>${sub||''}</span></button>`};
  const subL=(arr,x,lbl)=>x?`<small class="lus ${arr}"><b>${arr==='in'?'↑':'↓'} ${x.n}'</b>${x.w?` ${lbl}: ${esc(x.w)}`:x.g&&x.g.length?` aynı anda ${lbl}${x.g.length>1?'ler':''}: ${x.g.map(esc).join(', ')}`:''}</small>`:'';
  const sn=n=>{const w=n.split(' ');return w.length>1?w[0][0]+'. '+w[w.length-1]:n};
  const sn2=n=>{const w=n.split(' ');return w.length>1?`<i>${esc(w[0][0])}.</i> <b>${esc(w[w.length-1])}</b>`:`<b>${esc(n)}</b>`};
  const pl=(a,kind)=>{const g=gOf(a.p),as=G.filter(q=>q.fb&&q.as===a.p).length,cs=cOf(a.p),x=kind==='in'?sIn[a.p]:sOut[a.p];const card=cs.length?cs[cs.length-1]:null;
    return`<button class="pt" data-p="${esc(a.p)}" title="${esc(a.p)}"><span class="pta">${avi(a.p,'','av')}${g?`<i class="ptg" role="img" aria-label="${g} gol">${g>1?`<b>${g}</b>`:''}</i>`:''}${as?`<i class="pas" role="img" aria-label="${as} asist">${as>1?`<b>${as}</b>`:''}</i>`:''}${card?`<i class="ptc ${card.k==='sarı'?'yc':'rcd'}" role="img" aria-label="${esc(card.k)} kart"></i>`:''}${x?`<i class="pts ${kind}" role="img" aria-label="${kind==='in'?'oyuna girdi':'oyundan çıktı'} ${x.n}. dakika">${x.n}'</i>`:''}</span><span class="ptn"><em>${a.no||''}</em>${sn2(a.p)}</span>${kind==='in'&&x?`<small>${x.w?'↔ '+esc(sn(x.w)):x.g?'toplu değişiklik':''}</small>`:''}</button>`};
  const DZ=Array.isArray(m.dz)&&m.dz.flat().every(n=>xi.some(a=>a.p===n))&&m.dz.flat().length===xi.length?m.dz:null;const rowsP=DZ?DZ.map(r=>r.map(n=>xi.find(a=>a.p===n))):['KL','DF','OS','FV'].map(k=>xi.filter(a=>{const q=POS[a.p]||'OS';return(q==='AY'?'OS':q)===k})).filter(r=>r.length);const rowsQ=[];rowsP.forEach(r=>{if(r.length>5){const h=Math.ceil(r.length/2);rowsQ.push(r.slice(0,h),r.slice(h))}else rowsQ.push(r)});
  const kad=ap.length?`<section class="card"><h2>Kadro<span>${esc(D.td||'')}</span></h2><div class="mpitch"><i class="pbx"></i><i class="pcc"></i>${rowsQ.map(r=>`<div class="prow">${r.map(a=>pl(a,'out')).join('')}</div>`).join('')}</div>
   <h3 class="subh">Oyuna girenler</h3>${sb.length?`<div class="pbench">${sb.map(a=>pl(a,'in')).join('')}</div>`:m.ka==='ig'?'<p class="note" style="margin:0">Yedekler ve değişiklikler TFF verisi gelince eklenecek.</p>':'<p class="note" style="margin:0">Değişiklik yok.</p>'}${un.length?`<p class="note">Yedekte kalanlar: ${un.map(a=>esc(a.p)).join(', ')}</p>`:''}<p class="pleg"><span><i class="ptg"></i>gol</span><span><i class="pas"></i>asist</span><span><i class="yc"></i>sarı</span><span><i class="rcd"></i>kırmızı</span><span><i class="pts out">dk</i>çıktı</span><span><i class="pts in">dk</i>girdi</span><span>${DZ?'Dizilim, oyuncuların bu maçtaki yerlerine göre.':'Dizilim, oyuncuların sezon mevkisine göre.'}</span></p></section>`:`<section class="card"><p class="note" style="margin:0">Bu maçın kadrosu kaynakta yayımlanmadı.</p></section>`;
  // puan durumu + rakiple maçlar
  const {T,fb,op}=stRow({uyl:D.uyl,c:D.c,o:m.o});let tab='';
  if(fb&&op){    tab=`<section class="card"><h2>Puan durumu<span>${esc(D.lig)} · güncel</span></h2><div class="scroll"><table class="snip"><thead><tr><th>#</th><th>Takım</th><th>${KIS('O')}</th><th>${KIS('V')}</th><th>${KIS('P')}</th></tr></thead><tbody>${snipRows(T,fb.i,op.i,m.o)}</tbody></table></div></section>`}
  const vs=allM('ALL').filter(x=>x.fb!=null&&norm(x.o)===norm(m.o)&&!(x.id===m.id&&!!x.uyl===!!D.uyl)).reverse();
  const vsHTML=vs.length?`<section class="card"><h2>Bu sezon ${esc(m.o)} maçları<span>tüm akademi</span><button class="lnk" data-opp="${esc(m.o)}">Tümü ›</button></h2><div class="hrs">${vs.map(x=>{const a1=x.h?'Fenerbahçe':x.o,a2=x.h?x.o:'Fenerbahçe';return`<button class="hr" ${x.uyl?'data-u':'data-m'}="${x.id}"><span class="hcat">${x.c}</span>${CL(x,'cl xs')}<span class="hrt">${tb(a1,'mini')}<span class="sc ${res(x)}">${x.h?x.fb+' - '+x.op:x.op+' - '+x.fb}</span>${tb(a2,'mini')}</span><span class="hro"></span><span class="hrd">${KT(x.d)}</span></button>`}).join('')}</div></section>`:'';
  return(`<div class="ph"><button class="back" id="bk">← Geri</button>
   <div class="uph bsk"><span class="upm"><span class="hcat">${D.c}</span>${CL(m.uyl!=null?m:{uyl:D.uyl},'cl sm')}<span>${esc(D.lig)}${m.w?' · '+m.w+'. hafta':''}</span></span>
   <div class="upt"><div class="tm">${tb(H)}<b>${esc(H)}</b></div><div class="upc"><span class="upk ups">${m.fb==null?'–':`${hs}<i> - </i>${as}`}</span><span class="rsb ${r}">${m.fb==null?'Sonuç yok':{W:TRE('Galibiyet','Win'),D:TRE('Beraberlik','Draw'),L:TRE('Mağlubiyet','Loss')}[r]}</span><span>${GUNU[dt.getDay()]}, ${dt.getDate()} ${AYK[dt.getMonth()]}</span>${m.t?`<span>${esc(TT(m.d,m.t))}</span>`:''}</div><div class="tm">${tb(AW)}<b>${esc(AW)}</b></div></div>
   ${(gL||gR)&&!(ev.some(e=>e.t==='g')&&!untimed.length)?`<div class="upg"><ul>${gL}</ul><span class="upgi" aria-hidden="true"></span><ul>${gR}</ul></div>`:''}</div></div>
   <div class="pb">
   ${yayinCard(D.uyl?id:id,D.uyl,m.h,true,m.d,m.o)}
   <div class="yan${ev.length&&ap.length?' iks':''}">${ev.length?`<section class="card"><h2>Maç olayları<span>${hm?'Fenerbahçe solda':'Fenerbahçe sağda'}</span></h2>${evHTML}${miss}</section>`:''}
   ${kad}</div>${(()=>{const before=allM(D.c).filter(x=>x.fb!=null&&dk(x.d)<dk(m.d)).slice(-5);return formCard(before,m.o,oppForm(D.c,D.uyl,m.o,m.w),'maç öncesi son 5 maç')})()}<div class="mcift">${tab}<div>${vsHTML}<section class="card"><h2>Maç bilgisi</h2><div class="kv"><span>Saha</span><b>${esc(m.v)||'–'}</b></div>${D.ref?`<div class="kv"><span>Hakem</span><b>${esc(D.ref)}</b></div>`:''}<div class="kv"><span>Teknik sorumlu</span><b>${esc(D.td)||'–'}</b></div><div class="kv"><span>Kaynak</span><b><a class="lnk" href="${D.src[1]}" target="_blank" rel="noopener">${D.src[0]} ↗</a></b></div></section></div></div><button class="btn wide" data-rep="${D.rep}">${BAYI}Bu maçta hata mı var? Bildir</button></div>`);
}
function showUyl(id){showPlayed('u',id)}
function showMatch(id){showPlayed('m',id)}
function showPlayer(n){if(!players('ALL').some(p=>p.n===n))return;fotoBuyu(n,()=>goPage({k:'p',n}))}
function pMatches(n){
  const ap=A.filter(a=>a.p===n),ms=new Set(ap.map(a=>a.m));DATA.G.forEach(g=>{if(g.pid===n)ms.add(g.m)});
  const opp=(o,h,sc,r)=>`<button class="mvs satb" title="${h?'':'Deplasman · '}${esc(o)}">${HA(h)}${tb(o,'tb tbs')}<span class="mvo">${esc(o)}</span><span class="sc ${r}">${sc}</span></button>`;
  const rows=M.filter(m=>ms.has(m.id)).reverse().map(m=>{const a=ap.find(x=>x.m===m.id),g=DATA.G.filter(x=>x.m===m.id&&x.pid===n).length,c=DATA.C.filter(x=>x.m===m.id&&x.fb&&x.p===n);
    return`<tr data-m="${m.id}"><td>${m.c}</td><td>${KT(m.d)}</td><td>${opp(m.o,m.h,m.fb==null?'?':SKT(m),res(m))}</td><td class="hide-s">${!a?'kadro yok':a.xi?'İlk 11':a.pl?'Girdi '+a.in+"'":'Yedek'}</td><td>${a&&a.pl?a.min:''}</td><td><b>${g||''}</b></td><td>${c.map(k=>`<span class="${k.k==='sarı'?'yc':'rcd'}"></span>`).join(' ')}</td></tr>`}).join('');
  const urows=UYL.M.filter(m=>UA.some(a=>a.m===m.id&&a.p===n)).slice().reverse().map(m=>{const a=UA.find(x=>x.m===m.id&&x.p===n),g=UG.filter(x=>x.m===m.id&&x.pid===n).length,c=UC.filter(x=>x.m===m.id&&x.p===n);return`<tr data-u="${m.id}"><td>UYL</td><td>${KT(m.d)}</td><td>${opp(m.o,m.h,SKT(m),ures(m))}</td><td class="hide-s">${a.xi?'İlk 11':a.pl?'Girdi '+a.in+"'":'Yedek'}</td><td>${a.pl?a.min:''}</td><td><b>${g||''}</b></td><td>${c.map(k=>`<span class="${k.k==='sarı'?'yc':'rcd'}"></span>`).join(' ')}</td></tr>`}).join('');
  return`<section class="card"><h2>Maçlar</h2>${MILL(n)?PSEG():''}<div class="ppn" data-pp="l"><div class="scroll"><table class="pmt pml"><thead><tr><th>Kat.</th><th>Tarih</th><th>Rakip · Skor</th><th class="hide-s">Durum</th><th>Dk</th><th>Gol</th><th>Kart</th></tr></thead><tbody>${rows}${urows}</tbody></table></div></div>${milliRows(n)}</section>`}
// gol yenmeyen maç: maçın tamamında ya da en az 60 dakika sahada kalıp o sürede gol yemeyen kaleci (dakikası bilinmeyen rakip golü varsa sayılmaz)
const gkTemiz=(full,dk,y,op,bilinen)=>!y&&(full||dk>=60)&&(!op||(!full&&bilinen>=op));
const gkBil=id=>DATA.G.filter(g=>g.m===id&&!g.fb&&g.n!=null).length;
function gkSt(n,u){const r={y:0,cs:0,mp:0};
  if(!u)for(const a of DATA.A){if(a[1]!==n||!a[7])continue;const m=DATA.M.find(x=>x.id===a[0]);if(!m||m.op==null)continue;r.mp++;
    const full=a[3]&&!a[5];let y;if(full)y=m.op;else{const s=a[3]?0:(+a[4]||0),e=a[5]?+a[5]:200;y=DATA.G.filter(g=>g.m===m.id&&!g.fb&&g.n!=null&&g.n>s&&g.n<=e).length}
    r.y+=y;if(gkTemiz(full,+a[6]||0,y,m.op,gkBil(m.id)))r.cs++}
  if(u&&typeof UYL!=='undefined')for(const m of UYL.M){const xi=(m.xi||[]).includes(n),inS=(m.sub||[]).find(x=>x[2]===n),outS=(m.sub||[]).find(x=>x[1]===n);if(!xi&&!inS)continue;r.mp++;
    const full=xi&&!outS;const s=xi?0:inS[0],e=outS?outS[0]:200,y=full?m.op:(m.g||[]).filter(g=>!g[2]&&g[0]>s&&g[0]<=e).length;
    r.y+=y;if(gkTemiz(full,Math.min(90,e)-s,y,m.op,(m.g||[]).filter(g=>!g[2]).length))r.cs++}
  return r}
const MILL=n=>{const L=typeof MIL!=='undefined'&&MIL[n];return Array.isArray(L)&&L.length?L:null};
const MTR=x=>/^T[üu]rkiye$/i.test(x);
const MRES=m=>{const p=String(m[4]).split('-').map(x=>parseInt(x));if(p.length<2||isNaN(p[0])||isNaN(p[1]))return'N';const [a,b]=MTR(m[3])?p:[p[1],p[0]];return a>b?'W':a<b?'L':'D'};
const MSC=m=>String(m[4]);
const PSEG=()=>`<div class="pseg" role="tablist"><button class="on" data-pt="l" role="tab">Lig</button><button data-pt="m" role="tab">Milli takım</button></div>`;
function milliStat(n){const L=MILL(n);if(!L)return'';const kat={};let g=0,w=0,d=0,l=0;
  for(const m of L){const k=m[1]||'Milli';kat[k]=kat[k]||{m:0,g:0};kat[k].m++;const c=(m[7]||[]).length;kat[k].g+=c;g+=c;const r=MRES(m);if(r==='W')w++;else if(r==='D')d++;else if(r==='L')l++}
  return`<div class="ppn" data-pp="m" hidden><h2>Milli takım</h2><div class="big"><div><b>${L.length}</b><span>Maç</span></div><div><b>${g}</b><span>Gol</span></div><div><b>${w}-${d}-${l}</b><span>G-B-M</span></div></div><div class="scroll" style="margin-top:12px"><table><thead><tr><th>Kategori</th><th>Maç</th><th>Gol</th></tr></thead><tbody>${Object.entries(kat).map(([k,v])=>`<tr><td><b>${esc(k)}</b></td><td>${v.m}</td><td><b>${v.g||''}</b></td></tr>`).join('')}</tbody></table></div><p class="note">Kaynak: TFF oyuncu sayfası, Milli Maçlar.</p></div>`}
function milliRows(n){const L=MILL(n);if(!L)return'';
  return`<div class="ppn" data-pp="m" hidden><div class="scroll"><table class="pmt"><thead><tr><th>Kat.</th><th>Tarih</th><th><span class="mvs ml mh"><i></i><span>Rakip</span><span>Skor</span></span></th><th class="hide-s">Turnuva</th><th>Gol</th></tr></thead><tbody>${L.map(m=>{const t=MTR(m[3]),o=t?m[5]:m[3],gl=m[7]||[];return`<tr><td>${esc(String(m[1]||'').replace(/\s*Milli/i,''))}</td><td class="mltr">${esc(KT(m[0])).replace(/ (\d{4})$/,'<small>$1</small>')}</td><td><span class="mvs ml" title="${t?'':'Deplasman · '}${esc(o)}">${HA(t)}<span class="mop">${esc(o)}</span><span class="sc ${MRES(m)}">${esc(MSC(m))}</span></span></td><td class="hide-s">${esc(m[2])}</td><td><b>${gl.length||''}</b></td></tr>`}).join('')}</tbody></table></div></div>`}
function playerPage(n){
  const P=n&&players('ALL').find(p=>p.n===n);
  if(!P)return`<div class="pgnav"><button class="back" data-pback>← Geri</button></div><section class="card bosk">${SAHAK}<h2>Oyuncu bulunamadı</h2><p class="note">Bu bağlantıdaki oyuncuyu bulamadık. Üstteki aramayı kullanabilirsin.</p></section>`;
  const cats=[...P.cats].sort((a,b)=>CATS.indexOf(a)-CATS.indexOf(b)),inK=KAR.includes(n);
  const q=players('U19','uyl').find(p=>p.n===n);
  return`<div class="pgnav"><button class="back" data-pback>← Geri</button></div>
  <section class="card phd"><div class="phi">${avi(n,P.no,'av','width:84px;height:84px;font-size:28px')}<div><h1>${esc(n)}</h1><p>Fenerbahçe ${cats.map(c=>{const x=players(c).find(p=>p.n===n);return c+(x&&x.no?' <span class="pno">#'+x.no+'</span>':'')}).join(' · ')}${POS[n]?' · '+PNF(n):''}</p>${ustYas(cats,n)}</div>${P.no?`<b class="phn" aria-hidden="true">${P.no}</b>`:''}</div>
  <div class="rpl pdg">${fBtn('p',n)}<button class="btn sm kbtn${inK?' on':''}" data-kar="${esc(n)}" aria-pressed="${inK}">${inK?'✓ Eklendi':'Karşılaştır'}</button><div class="shrw"><button class="btn sm" data-shr aria-expanded="false" aria-haspopup="menu">${SHRI}Paylaş</button><div class="shm" role="menu" hidden><button role="menuitem" data-pshare>${SHRI}Linki paylaş</button><button role="menuitem" data-gorsel="p">${IMGI}Görsel olarak paylaş</button></div></div>${PH[n]?'':`<button class="btn sm" data-fgon="${esc(n)}">${CAMI}Fotoğraf gönder</button>`}</div></section>
  <section class="card">${MILL(n)?PSEG():''}<div class="ppn" data-pp="l"><h2>Lig · 2026-27</h2><div class="big"><div><b>${P.mp}</b><span>Maç</span></div><div><b>${P.xi}</b><span>İlk 11</span></div><div><b>${P.min}</b><span>Dakika</span></div>${POS[n]==='KL'?(k=>`<div><b>${k.y}</b><span>Yenen gol</span></div><div><b>${k.cs}</b><span>Gol yenmeyen maç</span></div><div><b>${k.mp?(k.y/k.mp).toFixed(2):'–'}</b><span>Maç başına yenen</span></div>`)(gkSt(n,0)):`<div><b>${P.g}</b><span>Gol</span></div><div><b>${P.min?P.g90.toFixed(2):'–'}</b><span>90 dk'da gol</span></div>`}<div><b>${P.y}/${P.r}</b><span>Sarı/kırmızı</span></div></div>${q&&(q.mp||q.g)?`<h2 style="margin:16px 0 8px;font-size:15px">UEFA Gençlik Ligi</h2><div class="big"><div><b>${q.mp}</b><span>Maç</span></div><div><b>${q.xi}</b><span>İlk 11</span></div><div><b>${q.min}</b><span>Dakika</span></div>${POS[n]==='KL'?(k=>`<div><b>${k.y}</b><span>Yenen gol</span></div><div><b>${k.cs}</b><span>Gol yenmeyen maç</span></div>`)(gkSt(n,1)):`<div><b>${q.g}</b><span>Gol</span></div>`}<div><b>${q.y}/${q.r}</b><span>Sarı/kırmızı</span></div></div><p class="note">Üstteki rakamlar lig maçları; Avrupa ayrı sayılıyor.</p>`:''}
  ${cats.length>1?`<div class="scroll" style="margin-top:12px"><table><thead><tr><th>#</th><th>Kategori</th><th>Maç</th><th>Dk</th><th>Gol</th></tr></thead><tbody>${cats.map((c,i)=>{const r=players(c).find(p=>p.n===n);return`<tr><td>${i+1}</td><td><b>${c}</b></td><td>${r.mp}</td><td>${r.min}</td><td><b>${r.g}</b></td></tr>`}).join('')}</tbody></table></div>`:''}</div>${milliStat(n)}</section>
  <div id="kmk">${careerHTML(n)}</div>${pMatches(n)}<div class="rpl palt"><button class="btn sm" data-rep="pos|${esc(n)}|${cats.join(', ')}">${KALI}Mevki öner</button><button class="btn sm" data-rep="player|${esc(n)}">${BAYI}Hata bildir</button></div><p class="note kalp">Oyuncunun kendisi ya da velisi misin? Fotoğrafın ya da bir bilginin kaldırılmasını isteyebilirsin. <button class="lnk" data-rep="kaldir|${esc(n)}">Kaldırma talebi ›</button></p>`}
/* Karşılaştırma */
const KKEY='fk_kars_v1';let KAR=(()=>{try{const v=JSON.parse(localStorage.getItem(KKEY));return Array.isArray(v)?v.filter(x=>typeof x==='string').slice(0,4):[]}catch(e){return[]}})();
function ksave(){try{localStorage.setItem(KKEY,JSON.stringify(KAR))}catch(e){}if(pg&&pg.k==='k'&&ROUTED)history.replaceState(history.state,'','/karsilastir/'+(KAR.length?'?o='+KAR.map(slugOf).join(','):''))}
function toggleK(n){const i=KAR.indexOf(n);if(i>=0){KAR.splice(i,1);ftoast(n+' karşılaştırmadan çıkarıldı')}else{if(KAR.length>=4)return ftoast('En fazla 4 oyuncu karşılaştırılabilir');KAR.push(n);ftoast(KAR.length>1?n+' eklendi · aşağıdan karşılaştır':n+' eklendi · bir oyuncu daha seç')}ksave();render()}
function kbar(){let b=document.getElementById('kbar');if(!b){b=document.createElement('div');b.id='kbar';document.body.appendChild(b)}
  const on=KAR.length&&!(pg&&pg.k==='k');b.classList.toggle('on',!!on);document.body.classList.toggle('kb',!!on);if(!on){b.innerHTML='';return}
  b.innerHTML=`<div class="kbi"><span class="kav">${KAR.map(n=>avi(n,'','av','width:34px;height:34px;font-size:12px')).join('')}</span><span class="kt1">${KAR.length===1?'1 oyuncu seçildi':KAR.length+' oyuncu seçildi'}</span><button class="btn sm pri" data-kgo>Karşılaştır</button><button class="kx" data-kclr aria-label="Karşılaştırmayı temizle">✕</button></div>`}
function cmpPage(){
  if(pg.q&&pg.q.length){KAR=pg.q.slice(0,4);pg.q=null;ksave()}
  const PA=players('ALL'),U=players('U19','uyl'),L=KAR.map(n=>({n,P:PA.find(p=>p.n===n),U:U.find(p=>p.n===n)})).filter(x=>x.P);
  const add=KAR.length<4?`<div class="kadd"><input id="kadd" placeholder="Oyuncu ekle (adını yaz)…" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="done" role="combobox" aria-autocomplete="list" aria-haspopup="listbox" aria-label="Karşılaştırmaya oyuncu ekle" aria-expanded="false" aria-controls="kres"><div id="kres" class="kres" role="listbox" aria-label="${TRE('Oyuncu önerileri','Player suggestions')}" hidden></div><span id="kdur" class="srg" role="status"></span></div>`:'';
  const top=`<div class="pgnav"><button class="back" data-pback>← Geri</button></div><h1 class="gzl">Oyuncu karşılaştır</h1><section class="card"><h2>Oyuncu karşılaştır<span>${L.length?L.length+' / 4 oyuncu':'en fazla 4 oyuncu'}</span></h2>${add}`;
  if(!L.length){const S=PA.filter(p=>p.g>0&&POS[p.n]!=='AY').sort((a,b)=>b.g-a.g||a.min-b.min),E=[];for(const a of S){if(E.length>1)break;if(E.flat().includes(a.n))continue;const b=S.find(x=>x.n!==a.n&&!E.flat().includes(x.n)&&[...x.cats].some(c=>a.cats.has(c)));if(b)E.push([a.n,b.n])}
    return top+`${E.length?`<h3 class="orb">Örneğin</h3>${E.map(([a,b])=>`<button class="ors" data-kor="${esc(a)}|${esc(b)}"><span>${esc(a)} <i>${TRE('ve','and')}</i> ${esc(b)}</span><b>Karşılaştır</b></button>`).join('')}`:''}</section>`}
  if(L.length<2)return top+`<p class="note" style="margin-top:12px">${L.length?'Bir oyuncu daha ekle.':'Karşılaştırmak istediğin oyuncuları ekle.'} Oyuncu sayfalarındaki “Karşılaştır” düğmesiyle de ekleyebilirsin.</p>${L.length?`<div class="kone">${avi(L[0].n,L[0].P.no,'av','width:44px;height:44px')}<b>${esc(L[0].n)}</b><button class="kx" data-krm="${esc(L[0].n)}" aria-label="Çıkar">✕</button></div>`:''}</section>`;
  const R_=[['Kategori',x=>[...x.P.cats].sort((a,b)=>CATS.indexOf(a)-CATS.indexOf(b)).join(' · ')],['Mevki',x=>POS[x.n]?PNF(x.n):'–'],['Maç',x=>x.P.mp,1],['İlk 11',x=>x.P.xi,1],['Dakika',x=>x.P.min,1],['Maç başına dk',x=>x.P.mp?Math.round(x.P.min/x.P.mp):0,1],['Gol',x=>x.P.g,1],["90 dk'da gol",x=>x.P.min?+x.P.g90.toFixed(2):0,1,x=>x.P.min?x.P.g90.toFixed(2):'–'],['Sarı kart',x=>x.P.y],['Kırmızı kart',x=>x.P.r]];
  if(L.some(x=>x.U&&x.U.mp))R_.push(['UEFA maç',x=>x.U?x.U.mp:0,1],['UEFA gol',x=>x.U?x.U.g:0,1]);
  const body=R_.map(([lb,f,best,fmt])=>{const v=L.map(f),mx=best?Math.max(...v):null,tie=best&&v.every(x=>x===mx);
    return`<tr><th>${lb}</th>${L.map((x,i)=>`${best&&!tie&&v[i]===mx&&mx>0?`<td class="best"><b>${esc(String(fmt?fmt(x):v[i]))}</b></td>`:`<td>${esc(String(fmt?fmt(x):v[i]))}</td>`}`).join('')}</tr>`}).join('');
  return top+`<div class="scroll kscroll"><table class="kt${L.length<4?' kt'+L.length:''}"><thead><tr><th></th>${L.map(x=>`<td><button class="kx" data-krm="${esc(x.n)}" aria-label="${esc(x.n)} çıkar">✕</button><button class="kpl" data-p="${esc(x.n)}">${avi(x.n,x.P.no,'av','width:56px;height:56px;font-size:18px')}<b>${esc(x.n)}</b></button></td>`).join('')}</tr></thead><tbody>${body}</tbody></table></div><p class="note">Sarıyla işaretli değer o satırdaki en yüksek. Rakamlar lig maçlarından; UEFA ayrı satırda.</p><div class="rpl"><button class="btn sm" data-kshare>${BAGI}Bağlantıyı paylaş</button><button class="btn sm" data-kclr>Temizle</button></div></section>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-tfm]');if(!b)return;const l=b.closest('.tfl');const o=l.classList.toggle('open');b.setAttribute('aria-expanded',o);const n=l.querySelectorAll('.hs.tf').length;b.textContent=o?'Daha az göster':TRE(`${n} oyuncunun hepsi`,`All ${n} players`)});
document.addEventListener('click',e=>{
  if(e.target.closest('[data-pback]')){if(ROUTED&&history.state&&history.state.fk)history.back();else{const st=PGH.pop();if(st)back2(st);else{goHome();render();window.scrollTo({top:0})}}return}
  const ko=e.target.closest('[data-kor]');if(ko){KAR=ko.dataset.kor.split('|');ksave();render();return}
  const kb=e.target.closest('[data-kar]');if(kb){e.preventDefault();return toggleK(kb.dataset.kar)}
  if(e.target.closest('[data-kgo]'))return goPage({k:'k'});
  if(e.target.closest('[data-kclr]')){KAR=[];ksave();ftoast('Karşılaştırma temizlendi');return render()}
  const krm=e.target.closest('[data-krm]');if(krm){KAR=KAR.filter(x=>x!==krm.dataset.krm);ksave();return render()}
  {const b=e.target.closest('[data-kshare]');if(b)return shareURL(location.origin+'/karsilastir/?o='+KAR.map(slugOf).join(','),'Oyuncu karşılaştırma · FK Maç Merkezi',b)}
  if(e.target.closest('[data-tke]')){TKE=!TKE;return render()}
  const fo=e.target.closest('[data-fol]');if(fo){e.preventDefault();e.stopPropagation();return toggleF(fo)}
  const fg=e.target.closest('[data-fgo]');if(fg){shut();tab='puan';go(fg.dataset.fgo);render();window.scrollTo({top:0});return}
  const r=e.target.closest('[data-rep]');if(r){e.stopPropagation();document.getElementById('res').hidden=true;return report(r.dataset.rep)}
  const wkb=e.target.closest('[data-wk]');if(wkb){const v=+wkb.dataset.wk,o=wk;wk=v===0?0:wk+v;return yonRender(wk>o?1:-1,'hafta')}
  if(e.target.closest('[data-uylt]')){showUylTable();return}
  if(e.target.closest('a.bl')){e.preventDefault();shut();goHome();render();window.scrollTo({top:0});return}
  const g=e.target.closest('[data-go]');if(g){shut();tab='genel';go(g.dataset.go);render();window.scrollTo({top:0});return}
  const up=e.target.closest('[data-up]');if(up){e.stopPropagation();showUp(up.dataset.up);return}
  const t=e.target.closest('[data-mcomp],[data-comp],[data-sort],[data-c],[data-t],[data-u],[data-m],[data-p],[data-more],#bk');if(!t)return;
  if(t.id==='bk')return back();
  if(t.dataset.mcomp){mcomp=t.dataset.mcomp;return render()}
  if(t.dataset.comp){comp=t.dataset.comp;return render()}
  if(t.dataset.sort){const k=t.dataset.sort;if(sk===k)sd=-sd;else{sk=k;sd=(k==='no'||k==='n')?1:-1}return siraKay(render)}
  if(t.dataset.more){open[t.dataset.more]=!open[t.dataset.more];return render()}
  if(t.dataset.c){e.preventDefault();go(t.dataset.c);render();window.scrollTo({top:0});return}
  if(t.dataset.t){shut();const bs=[...document.querySelectorAll('#tabs .tab')],a=bs.findIndex(b=>b.classList.contains('on')),b=bs.indexOf(t);tab=t.dataset.t;if(a>=0&&b>=0&&a!==b)yonRender(b>a?1:-1,'sekme');else render();window.scrollTo({top:0});return}
  if(t.dataset.u){kartAc(t);return showUyl(t.dataset.u)}
  if(t.dataset.m){kartAc(t);return showMatch(t.dataset.m)}
  if(t.dataset.p){document.getElementById('res').hidden=true;return showPlayer(t.dataset.p)}
});
sheet.addEventListener('cancel',e=>{e.preventDefault();back()});
sheet.addEventListener('close',()=>{stack.length=0});
if(!('closedBy' in HTMLDialogElement.prototype))sheet.addEventListener('click',e=>{if(e.target!==sheet)return;const r=sheet.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)shut()});

const q=document.getElementById('q'),rs=document.getElementById('res'),ALLP=players('ALL');
const norm=s=>s.toLocaleLowerCase('tr').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/ı/g,'i');
const adPuan=(n,v)=>{const t=norm(n);if(t.startsWith(v))return 0;if(t.split(/\s+/).some(w=>w.startsWith(v)))return 1;return t.includes(v)?2:9};
const isimAra=(P,v)=>P.map(p=>[adPuan(p.n,v),p]).filter(x=>x[0]<9).sort((a,b)=>a[0]-b[0]||b[1].min-a[1].min).map(x=>x[1]);
/* Puan durumu: TFF Fenerbahçe'nin son maçlarını henüz işlemediyse sitedeki sonuçları (FB ve rakip satırına) ekle */
(function(){if(typeof ST==='undefined')return;for(const c in ST){const R=ST[c]&&ST[c].r;if(!R)continue;const F=R.find(r=>r[0]==='Fenerbahçe');if(!F)continue;
  const L=DATA.M.filter(m=>m.c===c&&m.fb!=null).sort((a,b)=>dk(a.d).localeCompare(dk(b.d))),k=L.length-F[1];if(k<=0||k>3)continue;
  const ad=(r,gf,ga)=>{r[1]++;r[5]+=gf;r[6]+=ga;if(gf>ga){r[2]++;r[7]+=3}else if(gf===ga){r[3]++;r[7]++}else r[4]++};
  L.slice(-k).forEach(m=>{ad(F,m.fb,m.op);const n=norm(m.o),o=R.find(r=>norm(r[0])===n)||R.find(r=>r[0]!=='Fenerbahçe'&&(norm(r[0]).startsWith(n)||n.startsWith(norm(r[0]))));if(o)ad(o,m.op,m.fb)});
  R.sort((a,b)=>b[7]-a[7]||(b[5]-b[6])-(a[5]-a[6])||b[5]-a[5]);ST[c].ek=k}})();
q.addEventListener('input',()=>{const v=norm(q.value.trim());if(v.length<2){rs.hidden=true;return}
  const rk=n=>adPuan(n,v);
  const L=isimAra(ALLP,v).slice(0,5);
  const TM=TEAMS().map(t=>[rk(t),t]).filter(x=>x[0]<9).sort((a,b)=>a[0]-b[0]).slice(0,3).map(x=>x[1]);
  const MS=TM.length?allM('ALL').filter(m=>m.fb!=null&&TM.some(t=>norm(t)===norm(m.o))).reverse().slice(0,4):[];
  const US=TM.length?UPS.filter(u=>macSon(u)>Date.now()&&TM.some(t=>norm(t)===norm(u.o))).slice(0,2):[];
  const sec=(t,h)=>h?`<h5>${t}</h5>${h}`:'';
  const ms=m=>{const hm=m.h?'Fenerbahçe':m.o,aw=m.h?m.o:'Fenerbahçe';return`<button ${m.uyl?'data-u':'data-m'}="${m.id}"><span><span class="hcat">${m.c}</span> ${esc(hm)} ${m.h?m.fb+'-'+m.op:m.op+'-'+m.fb} ${esc(aw)}</span><span class="rmu">${KT(m.d)}</span></button>`};
  const us=u=>`<button data-up="${UPS.indexOf(u)}"><span><span class="hcat">${u.c}</span> ${esc(u.h?'Fenerbahçe':u.o)} – ${esc(u.h?u.o:'Fenerbahçe')}</span><span class="rmu">${KT(u.d)} ${esc(SAH(u))}</span></button>`;
  const BZ=/^(u|fener)/.test(v)?CATS.filter(c=>adPuan('Fenerbahçe '+c,v.replace(/^u[\s-]+/,'u'))<9):[];
  const html=sec('Takımlar',BZ.map(c=>`<button data-tkm="${c}"><span class="rtm">${tb('Fenerbahçe','mini')}Fenerbahçe ${c}</span></button>`).join('')+TM.map(t=>{const n=allM('ALL').filter(m=>m.fb!=null&&norm(m.o)===norm(t)).length;return`<button data-opp="${esc(t)}"><span class="rtm">${tb(t,'mini')}${esc(t)}</span><span class="rmu">${n?n+' maç':'henüz maç yok'}</span></button>`}).join(''))
   +sec('Oyuncular',L.map(p=>`<button data-p="${esc(p.n)}"><span class="rtm">${avi(p.n,p.no,'mini')}${esc(p.n)}</span><span class="rmu">${[...p.cats].sort().join(', ')}${POS[p.n]?' · '+PNF(p.n):''}</span></button>`).join(''))
   +sec('Maçlar',US.map(us).join('')+MS.map(ms).join(''));
  rs.innerHTML=html||yokAra(q.value,' style="padding:10px"');rs.hidden=false});
document.addEventListener('click',e=>{if(!e.target.closest('.search'))rs.hidden=true});
rs.addEventListener('click',e=>{const b=e.target.closest('[data-tkm]');if(b){rs.hidden=true;q.value='';q.blur();document.querySelector(`#cats [data-c="${b.dataset.tkm}"]`).click()}});
document.querySelector('.search').addEventListener('keydown',e=>{if(e.isComposing||rs.hidden)return;const L=[...rs.querySelectorAll('button')],i=L.indexOf(document.activeElement);
  if(e.key==='Escape'){e.preventDefault();rs.hidden=true;q.focus()}
  else if(e.key==='Enter'&&e.target===q&&L[0]){e.preventDefault();q.blur();L[0].click()}
  else if(e.key==='ArrowDown'&&L.length){e.preventDefault();L[Math.min(i+1,L.length-1)].focus()}
  else if(e.key==='ArrowUp'&&i>=0){e.preventDefault();(L[i-1]||q).focus()}});

/* Kartlarda fareyi takip eden parlaklık */
if(matchMedia('(hover:hover) and (pointer:fine)').matches){let raf=0,ev=null;
  document.addEventListener('pointermove',e=>{ev=e;if(raf)return;raf=requestAnimationFrame(()=>{raf=0;const c=ev.target.closest&&ev.target.closest('.hm,.rc,.fdi');if(!c)return;const r=c.getBoundingClientRect();c.style.setProperty('--mx',(ev.clientX-r.left)+'px');c.style.setProperty('--my',(ev.clientY-r.top)+'px')})},{passive:true})}
/* ===== EK (3 Aralık): saha, takvim, bugün, rakip, gol yarışı, maç sayfası, görsel paylaş, kariyer, tanıtım, kaydırma, kategori açıklaması ===== */
const SVG=(d,ex='')=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"${ex}>${d}</svg>`;
const PINI=SVG('<path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.6"/>'),
 CALI=SVG('<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
 OKI=SVG('<path d="m9 6 6 6-6 6"/>'),
 NAVI=SVG('<path d="M3 11l18-8-8 18-2-8z"/>'),
  /* metin içindeki küçük simgeler: emoji yerine sitenin çizgi simgeleri */
  LISI=SVG('<rect x="5" y="4.5" width="14" height="16" rx="2"/><path d="M9 4.5V3h6v1.5M8.5 10h7M8.5 14h5"/>'),
  YILI=SVG('<path d="m12 3.6 2.6 5.3 5.8.85-4.2 4.1 1 5.8-5.2-2.75-5.2 2.75 1-5.8-4.2-4.1 5.8-.85z"/>'),
  ZILI=SVG('<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>'),
  EVI=SVG('<path d="M4 11.2 12 4.5l8 6.7V19a1.5 1.5 0 0 1-1.5 1.5H15V15H9v5.5H5.5A1.5 1.5 0 0 1 4 19z"/>'),
  KALI=SVG('<path d="M4 20l1-4.5L16.5 4l3.5 3.5L8.5 19z"/><path d="M14 6.5 17.5 10"/>'),
  BAYI=SVG('<path d="M5 21V4h11l-2 4 2 4H5"/>'),
  BAGI=SVG('<path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3A4.5 4.5 0 0 0 13 4.6l-1.2 1.2"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3A4.5 4.5 0 0 0 11 19.4l1.2-1.2"/>'),
  DILI=SVG('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18z"/>'),
  KILI=SVG('<rect x="5" y="11" width="14" height="9.5" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'),
  UYAI=SVG('<path d="M12 4 2.8 20h18.4z"/><path d="M12 10v4.5M12 17.3h.01"/>'),
 SHRI=SVG('<circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="M8.2 10.8l7.6-4.1M8.2 13.2l7.6 4.1"/>'),
 IMGI=SVG('<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>'),
 CAMI=SVG('<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>');
/* saat dilimi: varsayılan Türkiye saati; isteyen kendi saatine çevirir (fk_saat) */
const YTZ=(()=>{try{return Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(e){return''}})();
const TZAD=(YTZ.split('/').pop()||'').replace(/_/g,' ');
const TZFARK=(()=>{const n=new Date();return -n.getTimezoneOffset()!==180})();
let TZM=TZFARK&&(()=>{try{return localStorage.getItem('fk_saat')}catch(e){return null}})()==='yerel'?'yerel':'tr';
function TT(d,t){if(!t||TZM!=='yerel'||!d)return t||'';const x=ist(d,t);if(isNaN(x))return t;const p=n=>String(n).padStart(2,'0');const[D,M,Y]=d.split('.');const g=Math.round((new Date(x.getFullYear(),x.getMonth(),x.getDate())-new Date(+Y,+M-1,+D))/864e5);return p(x.getHours())+':'+p(x.getMinutes())+(g>0?' (+1)':g<0?' (−1)':'')}
const saatChip=()=>TZFARK?`<button class="saatc" data-saat title="Saatleri değiştir">${enGenis(...(TZM==='yerel'?[esc(TZAD||'Yerel')+' saati','Türkiye saati']:['Türkiye saati',esc(TZAD||'Yerel')+' saati']))} <span>⇄</span></button>`:'';
const VEN=u=>u.v?{v:u.v,k:1}:null;
const TFFMAC=u=>!u.uyl&&u.id&&/^\d+$/.test(u.id)?'https://www.tff.org/Default.aspx?pageId=29&macId='+u.id:'';
/* Haritanın TFF adıyla bulamadığı sahalar: elle doğrulanan yer (ekranda TFF adı aynen kalır). functions/takvim/[dosya].js'te de aynısı var. */
const YER=[{b:'Ekrem Karaberbero',ad:'Ekrem Karaberberoğlu Altyapı Tesisleri, Serdivan, Sakarya',id:'ChIJR5TMluqyzBQRsv8EQ8JGLjQ',k:'40.767989,30.3676759'}],YERI=v=>YER.find(y=>v.startsWith(y.b));
const mapQ=v=>YERI(v)?.ad||v+(/stad|saha|tesis|arena|park/i.test(v)?'':' Stadı')+', Türkiye';
const mapURL=v=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(mapQ(v))+(YERI(v)?'&query_place_id='+YERI(v).id:'');
const gmapURL=v=>'https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(mapQ(v))+(YERI(v)?'&destination_place_id='+YERI(v).id:'');
const amapURL=v=>'https://maps.apple.com/?daddr='+encodeURIComponent(YERI(v)?.k||mapQ(v))+'&dirflg=d';
function venueBox(u,sayfa){const x=VEN(u),k=UPS.indexOf(u);
  const tl=TFFMAC(u);return`<div class="vbox">${PINI}<div>${x?`<b>${esc(x.v)}</b><small>${u.h?'İç saha':'Deplasman'} · TFF'ye göre${u.vt?', son kontrol '+esc(KTS(u.vt)):''}</small>`:`<b>Saha bilgisi henüz sitede yok</b><small>${u.h?'İç saha':'Deplasman'}${tl?' · güncel bilgi TFF maç sayfasında':''}</small>`}${x||tl?`<span class="vbt">${x?`<button class="btn sm" data-yol="${esc(x.v)}" aria-haspopup="dialog">${NAVI}Yol tarifi</button>`:''}${tl?`<a class="lnk vtff" href="${tl}" target="_blank" rel="noopener">TFF maç sayfası ›</a>`:''}</span>`:''}</div></div>${k>=0&&!u.uz&&!sayfa?`<div class="vact"><button class="btn sm pri" data-cal="${k}">${CALI}Takvime ekle</button></div>`:''}`}
function yolSheet(v){openSheet(`<div class="yolp"><div class="yolh"><span>${PINI}${esc(v)}</span>${KPX}</div>
  <a class="yolo" href="${gmapURL(v)}" target="_blank" rel="noopener">Google Haritalar<i>›</i></a><a class="yolo" href="${amapURL(v)}" target="_blank" rel="noopener">Apple Haritalar<i>›</i></a></div>`)}
/* takvim (.ics) */
const ist=(d,t)=>{const[a,b,c]=d.split('.');const[h,mi]=(t||'12:00').split(':');return new Date(Date.UTC(+c,+b-1,+a,+h-3,+mi))};
/* saati henüz belli olmayan maç bütün gün geçerlidir; saat uydurulmaz */
/* sıradaki maç: skoru girilmemiş olsa da bitmiş maç sayılmaz */
const SIRADAKI=c=>UPS.find(u=>(c==='ALL'||u.c===c)&&macSon(u)>Date.now());
/* başlamış ama skoru olmayan maçın durumu; bir günden sonra "yakında" denmez */
const CDURUM=u=>{const v=CNB(u);return v?(v.ms?'<b class="msn">Maç sonu</b>':`<b class="onl">● <span data-ldk="${u.id}">${CDK(u,v)||CANLI}</span></b>`):DURUM(u)};
const DURUM=u=>{const ts=ist(u.d,u.t).getTime();if(CNB(u)||(u.t?ts:macSon(u))>istNow())return'';if(istNow()-ts>864e5)return TRE('Skor henüz girilmedi','Score not in yet');const du=(u.c==='U14'||u.c==='U15')&&!u.uyl?95:110;return`<span data-cd="${ts}" data-du="${du}">${cdText(ts,du,0,u.id)}</span>`};
const macSon=u=>u.t?ist(u.d,u.t).getTime()+150*60000:ist(u.d,'23:59').getTime();
const icsG=(u,n)=>{const x=new Date(ist(u.d,'12:00').getTime()+n*864e5);return x.toISOString().slice(0,10).replace(/-/g,'')};
const icsT=x=>x.toISOString().replace(/[-:]/g,'').replace(/\.\d+/,'');
const icsE=s=>String(s).replace(/([,;\\])/g,'\\$1');
function icsEv(u){const s=ist(u.d,u.t),e=new Date(s.getTime()+((u.c==='U14'||u.c==='U15')&&!u.uyl?100:110)*60000),h=u.h?'Fenerbahçe':u.o,a=u.h?u.o:'Fenerbahçe',x=VEN(u);
  return['BEGIN:VEVENT',`UID:${(u.id||(u.c+u.d+u.o)).toString().replace(/[^\w]/g,'')}@fkmac.com`,`DTSTAMP:${icsT(new Date())}`,...(u.t?[`DTSTART:${icsT(s)}`,`DTEND:${icsT(e)}`]:[`DTSTART;VALUE=DATE:${icsG(u,0)}`,`DTEND;VALUE=DATE:${icsG(u,1)}`]),`SUMMARY:${icsE(u.c+' · '+h+' – '+a)}`,x&&x.k?`LOCATION:${icsE(YERI(x.v)?.ad||x.v)}`:'',`DESCRIPTION:${icsE((u.uyl?'UEFA Gençlik Ligi':LIG[u.c])+' · FK Maç Merkezi · fkmac.com')}`,...(u.t?['BEGIN:VALARM','TRIGGER:-PT2H','ACTION:DISPLAY','DESCRIPTION:Maç 2 saat sonra','END:VALARM']:[]),'END:VEVENT'].filter(Boolean).join('\r\n')}
const ICS=evs=>['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//FK Mac Merkezi//TR','CALSCALE:GREGORIAN','METHOD:PUBLISH','X-WR-CALNAME:FK Maç Merkezi',...evs,'END:VCALENDAR'].join('\r\n');
function dlFile(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},2000)}
function gcalURL(u){const s=ist(u.d,u.t),e=new Date(s.getTime()+110*60000),h=u.h?'Fenerbahçe':u.o,a=u.h?u.o:'Fenerbahçe',x=VEN(u);return'https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent(u.c+' · '+h+' – '+a)+'&dates='+(u.t?icsT(s)+'/'+icsT(e):icsG(u,0)+'/'+icsG(u,1))+(x&&x.k?'&location='+encodeURIComponent(YERI(x.v)?.ad||x.v):'')+'&details='+encodeURIComponent('FK Maç Merkezi · fkmac.com')}
function calSheet(k){const u=UPS[+k];if(!u)return;const h=u.h?'Fenerbahçe':u.o,a=u.h?u.o:'Fenerbahçe',dt=pd(u.d),x=VEN(u),host=location.host;
  const sub=c=>ROUTED?`webcal://${host}/takvim/${c}.ics`:'';const tk=[...new Set(FOL.t)].filter(c=>CATS.includes(c));
  const opt=(href,ttl,txt,attr='')=>href?`<a class="copt" href="${href}"${attr}><b>${CALI}${ttl}</b><small>${txt}</small></a>`:`<div class="copt off"><b>${CALI}${ttl}</b><small>${txt}<br><i>Test sürümünde çalışmaz; sitede çalışacak.</i></small></div>`;
  stack.push(['c',k]);
  openSheet(`<div class="ph"><button class="back" id="bk">← Geri</button><h3 style="margin:12px 0 4px">Takvime ekle</h3><p>Maç saati değişirse takvimin de kendiliğinden güncellenir. Maçtan 2 saat önce hatırlatır.</p></div><div class="pb">
   <button class="copt on" data-ics="${k}"><b>${CALI}Sadece bu maç</b><small>${GUNU[dt.getDay()]} ${dt.getDate()} ${AYK[dt.getMonth()]} · ${esc(TT(u.d,u.t))||'saat belli değil'} · ${esc(h)} – ${esc(a)} (${u.c})${x&&x.k?'<br>'+esc(x.v):''}</small></button>
   <a class="copt" href="${gcalURL(u)}" target="_blank" rel="noopener"><b>${CALI}Google Takvim'de aç</b><small>Android ve bilgisayar için kolay yol.</small></a>
   ${u.uyl?'':opt(sub(u.c.toLowerCase()),u.c+"'"+({U19:'un',U17:'nin',U16:'nın',U15:'in',U14:'ün'}[u.c]||'')+' bütün maçları','Takvimine abone olursun; yeni maçlar ve saat değişiklikleri otomatik gelir.')}
   ${tk.length?opt(ROUTED?`webcal://${host}/takvim/takip.ics?t=${tk.join(',')}`:'','Takip ettiğim takımlar',tk.join(', ')+' maçları tek takvimde.'):''}
   <p class="note">iPhone, Android ve Google Takvim ile çalışır.</p></div>`)}
/* 5: bugün / yaklaşan maç günü */
const istNow=()=>Date.now();
/* "27 Aralık Pazar" */
const gunYaz=d=>{const x=pd(d),a=`${x.getDate()} ${AYK[x.getMonth()]}`,g=GUNU[x.getDay()];return TRE(`${a} ${g}`,`${g} ${a}`)};
/* gol sayısına göre gruplar: sayı bir kez, eşit olanlar yan yana. L: [gol, satır] */
const golGrup=(L,ad)=>{const G={};L.forEach(([g,h])=>(G[g]=G[g]||[]).push(h));return Object.keys(G).sort((a,b)=>b-a).map(g=>`<div class="ggr" style="--k:${G[g].length}"><span class="ggn" aria-hidden="true"><b>${g}</b>${ad?`<small>${ad}</small>`:''}</span><div>${G[g].join('')}</div></div>`).join('')};
function cdText(st,du,lv,id){if(lv===2)return'<b>Maç sonu</b>';if(lv===1&&id){const u=UP.find(x=>x.id===id),m=u&&typeof CN!=='undefined'&&CDK(u,CN[id]);if(m)return`<b class="onl">● ${m}</b>`}const d=st-istNow();if(d>0){const g=Math.floor(d/86400000),h=Math.floor(d%86400000/3600000),mi=Math.floor(d%3600000/60000);return`<span class="cdn">${g?`<b>${g} gün ${h} sa</b> sonra`:h?`Başlamasına <b>${h} sa ${mi} dk</b>`:`Başlamasına <b>${mi} dk</b>`}</span>`}if(d>-du*60000||lv)return'<b class="onl">● Oynanıyor</b>';return'Maç bitti · skor yakında'}
function todayCard(){const Z=new Date(Date.now()+3*36e5),T=new Date(Date.UTC(Z.getUTCFullYear(),Z.getUTCMonth(),Z.getUTCDate())),f=n=>String(n).padStart(2,'0'),ds=`${f(Z.getUTCDate())}.${f(Z.getUTCMonth()+1)}.${Z.getUTCFullYear()}`;
  /* Türkiye saatiyle 20.00'ye kadar o günün sonuçları kartta kalır, sonra sıradaki maç gününe geçer */
  const plT=allM('ALL').filter(m=>m.d===ds&&m.fb!=null),nx=UPS.find(u=>macSon(u)>Date.now());
  const D=Z.getUTCHours()<20&&(plT.length||UPS.some(u=>u.d===ds))?ds:nx?nx.d:null;if(!D)return'';const dt=pd(D);
  const ups=UPS.filter(u=>u.d===D),pl=D===ds?plT:[];
  const tom=new Date(T.getTime()+864e5);const lab=D===ds?'b':D===`${f(tom.getUTCDate())}.${f(tom.getUTCMonth()+1)}.${tom.getUTCFullYear()}`?'y':'';
  /* saha çizimi: ortada saat ya da skor, solda ev sahibi, sağda konuk */
  const yan=(m,biz)=>biz?`<span class="shk">${tb('Fenerbahçe','mini')}<b>${m.c}${m.uyl?CL(m,'cl xs'):''}</b><small>${m.h?TRE('iç saha','home'):TRE('deplasman','away')}</small></span>`:`<span class="shk">${tb(m.o,'mini')}<b>${TN(m.o)}</b></span>`;
  const kutu=(m,at,orta,alt,sk)=>`<div class="tdq"><button class="tdt" ${at} aria-label="${m.c} · ${esc(m.h?'Fenerbahçe':m.o)} – ${esc(m.h?m.o:'Fenerbahçe')} · ${sk||esc(TT(m.d,m.t))||'saat belli değil'}">${yan(m,m.h)}<span class="sho">${orta}${alt}</span>${yan(m,!m.h)}</button>${sk&&m.fb!=null?'':(y=>y&&y.u?`<a class="tdy" href="${esc(y.u)}" target="_blank" rel="noopener"><i aria-hidden="true"></i><b>${esc(y.k)}</b><span>Canlı izle ›</span></a>`:y?`<span class="tdy"><i aria-hidden="true"></i><b>${esc(y.k)}</b></span>`:'')(YAYB(m.d,m.o))}</div>`;
  const row=u=>{const v=CNB(u),ts=ist(u.d,u.t).getTime(),du=(u.c==='U14'||u.c==='U15')&&!u.uyl?95:110;return kutu(u,`data-up="${UPS.indexOf(u)}"`,v?`<b class="tdz sc lv${v.ms?' bt':''}" data-lv="${u.id}">${CNS(u,v)}</b>`:u.t?`<b class="tdz">${esc(TT(u.d,u.t))}</b>`:'<b class="tdz" aria-hidden="true">–</b>',!u.t&&!v?'<small>Saat henüz belli değil</small>':`<small data-cd="${ts}" data-du="${du}"${v?` data-cl="${v.ms?2:1}" data-id="${u.id}"`:''}>${cdText(ts,du,v?(v.ms?2:1):0,u.id)}</small>`,v?CNS(u,v):'')};
  const prow=m=>kutu(m,`${m.uyl?'data-u':'data-m'}="${m.id}"`,`<b class="tdz ${res(m)}">${SKT(m)}</b>`,'<small>Maç sonu</small>',SKR(m));
  const gn=`${GUNU[dt.getDay()]} ${dt.getDate()} ${AYK[dt.getMonth()]}`,kg=gn.charAt(0).toLocaleLowerCase('tr')+gn.slice(1),L=[...pl.map(prow),...ups.sort((p,q)=>p.t.localeCompare(q.t)).map(row)];
  return`<section class="card today" id="s-bugun"><h2>${lab==='b'?TRE(`Bugün, ${kg}`,`Today, ${gn}`):lab==='y'?TRE(`Yarın, ${kg}`,`Tomorrow, ${gn}`):TRE(`Sıradaki maç günü, ${kg}`,`Next match day, ${gn}`)}${saatChip()}</h2><div class="tdg n${Math.min(L.length,3)}">${L.join('')}</div></section>`}
setInterval(()=>document.querySelectorAll('[data-cd]').forEach(e=>e.innerHTML=cdText(+e.dataset.cd,+e.dataset.du,+e.dataset.cl||0,e.dataset.id)),30000);
/* 13: tanıtım satırı, 15: bölüm menüsü */
const lsG=k=>{try{return localStorage.getItem(k)}catch(e){return null}},lsS=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
function introCard(){return'';if(lsG('fk_intro')==='0')return'';return`<div class="intro" id="intro"><p><b>👋 Fenerbahçe altyapısı tek yerde.</b> U14'ten U19'a bütün maçlar, skorlar ve oyuncu istatistikleri. <button class="lnk" data-a2hs>Ana ekrana ekle ›</button> <a class="lnk" href="/sss/" data-sss>Sık sorulan sorular ›</a></p><button class="ix" data-introx aria-label="Kapat">✕</button></div>`}
function jumpNav(t){const L=[[t?'s-bugun':'','Maç günü'],[t?'':'s-hafta','Bu hafta'],['s-sonuc','Sonuçlar'],['s-gol','Golcüler'],['s-yaris','Gol yarışı'],['s-yeni','Yeni gelenler'],['s-rekor','Rekorlar']].filter(x=>x[0]);
  return`<nav class="jump" aria-label="Bölümler">${L.map(([id,l])=>`<button data-jump="${id}">${l}</button>`).join('')}</nav>`}
let BIP=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();BIP=e});
function a2hsSheet(){stack.push(['c','a2hs']);openSheet(`<div class="ph"><button class="back" id="bk">← Geri</button><h3 style="margin:12px 0 4px">Ana ekrana ekle</h3><p>Site telefonunda uygulama gibi açılır; mağazadan indirmen gerekmez.</p></div><div class="pb">
  ${BIP?`<button class="btn pri wide" data-bip>Şimdi ekle</button>`:''}
  <section class="card"><h2>iPhone · Safari</h2><ol class="steps"><li>Alttaki <b>üç noktaya</b> (•••) dokun.</li><li><b>Paylaş</b>'ı seç.</li><li>Biraz aşağı kaydır, <b>Ana Ekrana Ekle</b>'ye dokun.</li><li>Sağ üstte <b>Ekle</b>.</li></ol><p class="note">Eski iOS sürümlerinde Paylaş düğmesi doğrudan alttaki çubukta.</p></section>
  <section class="card"><h2>Android · Chrome</h2><ol class="steps"><li>Sağ üstteki <b>üç noktaya</b> (⋮) dokun.</li><li><b>Ana ekrana ekle</b> ya da <b>Uygulamayı yükle</b>'yi seç.</li><li><b>Ekle</b>.</li></ol></section></div>`)}
/* 17: kategori açıklaması */
const CATY={U19:2008,U17:2010,U16:2011,U15:2012,U14:2013},EK_={U19:"'da",U17:"'de",U16:"'da",U15:"'te",U14:"'te"};
function catInfo(){stack.push(['c','info']);const L=cat==='ALL'?CATS:[cat];
  openSheet(`<div class="ph"><button class="back" id="bk">← Geri</button><h3 style="margin:12px 0 4px">${cat==='ALL'?'Kategoriler ne demek?':cat+' ne demek?'}</h3><p>2026-27 sezonu</p></div><div class="pb"><section class="card">
  ${L.map(c=>`<div class="kv"><span><b>${c}</b> · ${c.slice(1)} yaş altı</span><b>${c==='U19'?CATY[c]+' ve sonrası doğumlular':CATY[c]+' doğumlular'}</b></div>`).join('')}
  <p class="note">Bir alt yaştan oyuncular üst kategoride de forma giyebilir. Sitede bunlar oyuncu sayfasında “Üst yaş” etiketiyle görünür.</p></section>
  <section class="card"><h2>Ligler</h2>${cat==='ALL'||cat==='U19'?`<div class="kv"><span>U19 PAF Ligi</span><b>Profesyonel kulüplerin U19 takımlarının ligi</b></div><div class="kv"><span>UEFA Gençlik Ligi</span><b>Avrupa'nın U19 kulüp turnuvası</b></div>`:''}${cat!=='U19'?`<div class="kv"><span>Gelişim Ligi</span><b>TFF'nin U14–U17 altyapı ligi; takımlar bölgesel gruplarda oynar</b></div>`:''}</section></div>`)}
/* 3: üst yaş etiketi */
function ustYas(cats,n){const T=typeof TFFG!=='undefined'&&n&&TFFG[n],by=T&&T.y?`<span class="tg">${T.y} doğumlu</span>`:'';if(cats.length<2)return by?`<div class="tags">${by}</div>`:'';const s=[...cats].sort((a,b)=>+a.slice(1)-+b.slice(1));const up=s.slice(1);return`<div class="tags">${by}<span class="tg up">▲ Üst yaş: ${up.join(' ve ')}${EK_[up[up.length-1]]} ${/e/.test(EK_[up[up.length-1]])?'de':'da'} oynuyor</span></div>`}
/* 7: rakiple maçlarımız */
function showOpp(o){const ms=allM('ALL').filter(m=>norm(m.o)===norm(o)),pl=ms.filter(m=>m.fb!=null).reverse(),up=UPS.filter(u=>norm(u.o)===norm(o));
  const w=pl.filter(m=>res(m)==='W').length,d=pl.filter(m=>res(m)==='D').length,l=pl.filter(m=>res(m)==='L').length,gf=pl.reduce((s,m)=>s+m.fb,0),ga=pl.reduce((s,m)=>s+m.op,0);
  const row=m=>`<button class="orow" ${m.uyl?'data-u':'data-m'}="${m.id}"><span class="hcat">${m.c}</span><span class="odt">${KT(m.d)}</span>${HA(m.h)}<span class="ov">${esc(m.v||(m.h?'İç saha':'Deplasman'))}</span><span class="sc ${res(m)}">${SKT(m)}</span></button>`;
  const urow=u=>`<button class="orow" data-up="${UPS.indexOf(u)}"><span class="hcat">${u.c}</span><span class="odt">${KT(u.d)}</span>${HA(u.h)}<span class="ov">${u.uz?'':GUNU[pd(u.d).getDay()]}</span><span class="tim">${esc(SAH(u))}</span></button>`;
  stack.push(['o',o]);
  openSheet(`<div class="ph"><button class="back" id="bk">← Geri</button><div class="oph">${tb(o,'tb')}<div><h3>${esc(o)} ile maçlarımız</h3><p>2026-27 · bütün kategoriler · skorda önce ev sahibi</p></div></div></div><div class="pb">
   ${pl.length?`<div class="orec"><div><b>${w}</b><span>Galibiyet</span></div><div><b>${d}</b><span>Beraberlik</span></div><div><b>${l}</b><span>Mağlubiyet</span></div><div><b>${gf}-${ga}</b><span>Atılan-yenen</span></div></div><section class="card">${pl.map(row).join('')}</section>`:`<div class="bosk">${SAHAK}<p class="note">Bu sezon ${esc(o)} ile henüz oynamadık.</p></div>`}
   ${up.length?`<section class="card"><h2>Sıradaki</h2>${up.map(urow).join('')}</section>`:''}</div>`)}
const TEAMS=(()=>{let L=null;return()=>L||(L=[...new Set([...M.map(m=>m.o),...UPS.map(u=>u.o),...UM.map(m=>m.o),...Object.values(ST).flatMap(s=>(s.r||[]).map(r=>r[0])),...((UYL.ST&&UYL.ST.r)||UYL.ST||[]).map(r=>Array.isArray(r)?r[0]:'')].filter(t=>t&&t!=='Fenerbahçe'))])})();
/* 8: gol krallığı yarışı (lig + UEFA) */
const RSEL=new Set();
function raceCard(){
  const ev=[];DATA.G.forEach(g=>{if(g.fb&&!g.own&&g.pid)ev.push([MID[g.m].d,g.pid])});UYL.M.forEach(m=>m.g.forEach(g=>{if(g[2])ev.push([m.d,g[1]])}));
  const tot={};ev.forEach(e=>tot[e[1]]=(tot[e[1]]||0)+1);const top=Object.entries(tot).sort((a,b)=>b[1]-a[1]).slice(0,8);if(!top.length)return'';
  /* ilk üç (üçüncüyle eşit olanlar dahil) renkli, diğerleri soluk; oyuncu seçilince seçilen kendi renginde */
  const es=(top[2]||top[top.length-1])[1],az=n=>tot[n]<es?' az':'';
  const C=['#FDB91E','#5b8cff','#4cd08a','#ff7a8a','#c99bff','#3fd3e0','#ff9f43','#e8ecff'],x0=Math.min(...ev.map(e=>pd(e[0]).getTime()))-4*864e5,x1=Date.now(),mx=Math.max(4,top[0][1]);
  const W=360,H=250,L=26,Rr=104,T=12,B=24,X=t=>L+(t-x0)/(x1-x0)*(W-L-Rr),Y=v=>H-B-v/mx*(H-T-B);
  let s='';for(let g=0;g<=mx;g+=mx>8?4:2)s+=`<line x1="${L}" x2="${W-Rr}" y1="${Y(g)}" y2="${Y(g)}" stroke="rgba(255,255,255,.08)"/><text x="${L-7}" y="${Y(g)+4}" fill="#b9c4ff" font-size="11.5" text-anchor="end">${g}</text>`;
  for(let d=new Date(x0);d<=x1;d.setMonth(d.getMonth()+1)){const f=new Date(d.getFullYear(),d.getMonth(),1);if(f.getTime()<x0)continue;s+=`<text x="${X(f.getTime())}" y="${H-7}" fill="#b9c4ff" font-size="11.5" text-anchor="middle">${AYK[f.getMonth()].slice(0,3)}</text>`}
  const ends=[],lines=[];top.forEach(([n],i)=>{let k=0;const pts=[[X(x0),Y(0)]];ev.filter(e=>e[1]===n).sort((a,b)=>pd(a[0])-pd(b[0])).forEach(e=>{const x=X(pd(e[0]).getTime());pts.push([x,Y(k)]);k++;pts.push([x,Y(k)])});pts.push([X(x1),Y(k)]);
    lines.push(`<g class="rl${RSEL.has(n)?' sel':''}${az(n)}" data-rn="${esc(n)}"><polyline points="${pts.map(p=>p.map(v=>v.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="${C[i]}" stroke-width="${i?2.2:3.2}" stroke-linejoin="round"/><circle cx="${X(x1)}" cy="${Y(k)}" r="3.5" fill="${C[i]}"/></g>`);ends.push([Y(k),n,C[i],k])});
  const E=[...ends].sort((a,b)=>a[0]-b[0]);let last=-99;const labs=E.map(e=>{const y=Math.max(e[0],last+14);last=y;return`<text class="rl${RSEL.has(e[1])?' sel':''}${az(e[1])}" data-rn="${esc(e[1])}" x="${X(x1)+7}" y="${y+4}" fill="${e[2]}" font-size="12" font-weight="700">${e[3]} ${esc(e[1].split(' ')[0])}</text>`}).join('');
  const sel=[...RSEL].some(n=>tot[n]&&top.some(t=>t[0]===n));
  return`<section class="card" id="s-yaris"><h2>Gol krallığı yarışı<span>lig + UEFA · tüm kategoriler</span></h2><svg class="race${sel?' has-sel':''}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Gol krallığı yarışı">${s}${lines.reverse().join('')}${labs}</svg>
  <div class="rtgw"><button class="rtg" data-rtg aria-expanded="${ROPEN}">Oyuncu seç<i aria-hidden="true">⌄</i></button>${sel?' <button class="lnk" data-rsel="">Temizle</button>':''}</div>
  <div class="rsp"${ROPEN?'':' hidden'}><p class="rhint">Oyuncunun kutusunu işaretle, çizgisi öne çıksın.</p>
  <div class="rlg rsl">${top.map(([n,g],i)=>`<button class="rck${RSEL.has(n)?' on':''}" data-rsel="${esc(n)}" role="checkbox" aria-checked="${RSEL.has(n)}"><span class="cb" style="--c:${C[i]}"></span>${esc(n)} · ${g}</button>`).join('')}</div></div></section>`}
let ROPEN=false;
function raceSel(n){if(!n)RSEL.clear();else if(RSEL.has(n))RSEL.delete(n);else RSEL.add(n);const c=document.getElementById('s-yaris');if(!c)return;const y=c.getBoundingClientRect().top;c.outerHTML=raceCard();const c2=document.getElementById('s-yaris');if(c2){const d=c2.getBoundingClientRect().top-y;if(Math.abs(d)>1)window.scrollBy(0,d);const sv=c2.querySelector('.race');sv.querySelectorAll('g.rl.sel').forEach(g=>sv.insertBefore(g,sv.querySelector('text.rl')))}}
/* 9 + 11: maç sayfası, paylaş, eksik veri, son güncelleme */
const MST=st=>!st||st==='Tam'?'':/Kadro yok/.test(st)?"Kadro TFF'de yayımlanmadı; bu maçın oyuncu dakikaları istatistiklere eklenemedi.":/ilk 11 Instagram/.test(st)?'Skor, golcüler ve ilk 11 kulübün Instagram paylaşımından alındı; yedekler ve dakikalar TFF verisi gelince eklenecek.':/Instagram/.test(st)?'Skor ve golcüler kulübün Instagram paylaşımından alındı; TFF verisi eksik.':st;
function matchObj(x){return x.kind==='x'?UPS.find(u=>u.id===x.id):x.kind==='u'?UM.find(m=>m.id===x.id):MID[x.id]}
function matchTitle(x){const m=matchObj(x);if(!m)return'Maç bulunamadı | FK Maç Merkezi';const h=m.h?'Fenerbahçe':m.o,a=m.h?m.o:'Fenerbahçe';return`${m.c} · ${h} ${m.fb!=null?(m.h?m.fb+'-'+m.op:m.op+'-'+m.fb):'– '}${m.fb!=null?' ':''}${a} | FK Maç Merkezi`}
function matchPage(x){const m=matchObj(x);let h=m?(x.kind==='x'?upHTML(m):playedHTML(x.kind,x.id)):'';
  if(!h)return`<div class="pgnav"><button class="back" data-pback>← Geri</button></div><section class="card bosk">${SAHAK}<h2>Maç bulunamadı</h2><p class="note">Bu bağlantıdaki maçı bulamadık.</p><button class="btn pri" data-go="ALL">Ana sayfaya dön</button></section>`;
  h=h.replace('<button class="back" id="bk">← Geri</button>','<button class="back" data-pback>← Geri</button>');
  const ms=/Instagram|oyuncumuzdan/.test(m.st||'')?'':MST(m.st);const top=ms?`<div class="miss">${UYAI}${esc(ms)} <button class="lnk" data-rep="${x.kind==='u'?'uyl':'match'}|${x.id}">Biliyor musun? Bize yaz</button></div>`:'';
  const shr=`<div class="shrw"><button class="shr" data-shr aria-label="Paylaş" aria-expanded="false" aria-haspopup="menu">${SHRI}</button><div class="shm" role="menu" hidden><button role="menuitem" data-mlink>${SHRI}Linki paylaş</button><button role="menuitem" data-gorsel="m">${IMGI}Görsel olarak paylaş</button>${x.kind==='x'&&!m.uz&&UPS.indexOf(m)>=0?`<button role="menuitem" data-cal="${UPS.indexOf(m)}">${CALI}Takvime ekle</button>`:''}</div></div>`;
  h=h.replace('<button class="back" data-pback>← Geri</button>','<button class="back" data-pback>← Geri</button>'+shr);
  h=h.replace('<div class="pb">','<div class="pb">'+top);
  return`<div class="mpage"><h1 class="gzl">${esc(matchTitle(x).split(' | ')[0])}</h1>${h}</div>`}
/* iş bitince düğmenin simgesi kısa süre onay işaretine döner */
function ikTamam(b){const s=b&&b.isConnected&&!b.querySelector('.ikd')&&b.querySelector('svg');if(!s)return;const w=document.createElement('span');w.className='ikd';s.replaceWith(w);w.append(s);
  w.insertAdjacentHTML('beforeend','<svg class="ic ikok" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>');
  w.offsetWidth;w.classList.add('on');setTimeout(()=>w.classList.remove('on'),1800);setTimeout(()=>w.replaceWith(s),2100)}
async function shareURL(url,title,b){try{if(navigator.share){await navigator.share({title,url});ikTamam(b);return}}catch(e){if(e&&e.name==='AbortError')return}try{await navigator.clipboard.writeText(url);ftoast('Link kopyalandı');ikTamam(b)}catch(e){ftoast(url)}}
const pageURL=()=>ROUTED?location.origin+location.pathname:location.href;
/* Bu sezon akademiye katılanlar (TFF lisans kayıtları) */
const NEW=[['Efkan Burak Çetinbakış','Karamürsel İ.Y. Spor','05.11.2026'],['Mohamed Abbas Adam Ishag','1453 İstanbul As Spor','30.10.2026'],['Kuzey Alp Gümüşalan','Karamürsel İ.Y. Spor','28.10.2026'],['Mehmet Yuşa Akyüz','Barışspor','22.10.2026'],['Aytüberk Dinçyürek','Adana Kanarya Spor','25.09.2026'],['Emir Destanoğlu','Beşiktaş','25.09.2026'],['Pamir Kayador','Beylerbeyi 1911','25.09.2026'],['Osman Uygun','Feriköy','25.09.2026'],['Ömer Akgün','Bakırköy 1903','25.09.2026'],['Serhathan Bilgili','Esenler Erokspor','25.09.2026'],['Eymen Çavdar','Derince Birlikspor','25.09.2026'],['Baran Uras Avcı','Selimiye','18.09.2026'],['Enver Ömer Ateş','Isparta 32 Spor','18.09.2026'],['Yiğit Gülen','Fatsa Anadoluspor','18.09.2026'],['Mustafa Çınar Ozan','Esenler Erokspor','18.09.2026'],['Bartu Gacemer','Tunç Spor','16.09.2026'],['Uras Gacemer','Tunç Spor','16.09.2026'],['Efe Akın','Beylikdüzüspor','21.08.2026'],['Efe Yılmaz','Silivrispor','13.08.2026'],['Yiğit Çolak','Galatasaray','17.07.2026']];
/* TFF lisans kayıtlarından yolculuk (kariyer.js, otomasyon yazar) */
// Beyoğlu Dereağzı SK: kayıtlarda akademimizle gidip gelen bir kulüp; yolculukta ayrı kulüp gibi gösterilmez
const KULUP=c=>/^Fenerbahçe/i.test(c)||/^Beyoğlu Dereağzı/i.test(c)?'Fenerbahçe':c;
function tffItems(n){const T=typeof TFFG!=='undefined'&&TFFG[n];
  if(!T||!T.L||!T.L.length){const w=NEW.find(x=>x[0]===n);if(!w)return null;const[,m,y]=w[2].split('.');return{y:null,L:[['',w[1],'Önceki kulübü: '+w[1]],[AY[+m-1]+' '+y,'Fenerbahçe','Akademimize katıldı']]}}
  const R=[...T.L].sort((a,b)=>dk(a[0]).localeCompare(dk(b[0]))),out=[],ay=d=>{const[,m,y]=d.split('.');return AY[+m-1]+' '+y};let prev=null,fbOnce=false;
  R.forEach(([d,c0,ty],i)=>{const c=KULUP(c0),fb=c==='Fenerbahçe';
    if(i===0){const ilk=/filiz|ilk lisans/i.test(ty);
      out.push([ay(d),c,fb?(ilk?'Futbola akademimizde başladı, ilk lisansı':/yurt ?dışı/i.test(ty)?'Yurt dışından akademimize katıldı':'Akademimize katıldı'):(ilk?'Futbola başladı, ilk lisansı':'Lisansı: '+c)])}
    else if(c!==prev)out.push([ay(d),c,fb?(fbOnce?'Akademimize geri döndü':/yurt ?dışı/i.test(ty)?'Yurt dışından akademimize katıldı':'Akademimize katıldı'):/kiral/i.test(ty)?'Kiralık olarak '+c+' takımına gitti':(fbOnce?c+' takımına geçti':c+' altyapısına geçti')]);
    if(/profesyonelliğe geçiş|ilk profesyonel/i.test(ty))out.push([ay(d),c,fb?'İlk profesyonel sözleşmesini imzaladı':'Profesyonel oldu']);
    if(fb)fbOnce=true;prev=c});
  return{y:T.y,L:out}}
/* 11: kariyer yolu + dakika grafiği */
function careerHTML(n){
  const L=[...A.filter(a=>a.p===n).map(a=>({m:MID[a.m],a,u:0})),...UA.filter(a=>a.p===n).map(a=>({m:UM.find(x=>x.id===a.m),a,u:1}))].filter(x=>x.m).sort((x,y)=>dk(x.m.d).localeCompare(dk(y.m.d)));
  const G0=typeof GEC!=='undefined'&&GEC[n],TF=tffItems(n),mk=z=>{if(!z)return'0';const m=z.match(/(\S+)\s+(\d{4})/);return m?m[2]+String(AY.indexOf(m[1])+1).padStart(2,'0'):'0'};
  const GI=[...(TF?TF.L:[]),...(G0?G0.L.filter(x=>!(TF&&x[3])):[])].sort((a,b)=>mk(a[0]).localeCompare(mk(b[0])));
  const gtl=GI.map(([z,c,t])=>`<div class="kti pre"><span class="dot${c&&LOGO[c]?' lg':''}">${c&&LOGO[c]?`<img src="logos/${LOGO[c]}.webp" alt="" loading="lazy">`:''}</span><div><b>${z?esc(z)+' · ':''}${esc(t)}</b>${c&&c!=='Fenerbahçe'&&!t.includes(c)?`<small>${esc(c)}</small>`:''}</div></div>`).join('');
  const ksrc=[TF?'TFF lisans kayıtları':'',G0&&G0.L.some(x=>!(TF&&x[3]))?G0.k:''].filter(Boolean).join(', ');
  const gnote=GI.length?`<p class="note ksrc">Kaynak: ${esc(ksrc)}. Eksik ya da yanlış bir bilgi varsa <button class="lnk" data-rep="player|${esc(n)}">bize yaz</button>.</p>`:`<p class="note ksrc">Futbola hangi kulüpte başladığını biliyor musun? <button class="lnk" data-rep="player|${esc(n)}">Bize yaz ›</button></p>`;
  if(!L.length)return gtl?`<section class="card"><h2>Kariyer yolu</h2><div class="ktl">${gtl}</div>${gnote}</section>`:'';
  const gOf=x=>x.u?((UYL.M.find(m=>m.id===x.m.id)||{g:[]}).g.filter(g=>g[1]===n&&g[2]).length):DATA.G.filter(g=>g.m===x.m.id&&g.pid===n).length;
  const K=x=>x.u?'UEFA':x.m.c,items=[],seen={},gseen={},sum={};
  L.forEach(x=>{const k=K(x),g=gOf(x),pl=x.a.pl;sum[k]=sum[k]||{mp:0,g:0};if(pl){sum[k].mp++}sum[k].g+=g;
    if(pl&&!seen[k]){seen[k]=1;items.push([x.m.d,k,`${k==='UEFA'?'UEFA Gençlik Ligi':k}'${k==='UEFA'?'nde':EK_[k]?EK_[k].slice(1):'da'} ilk maç`,`${esc(x.m.o)} ${x.m.fb!=null?SKT(x.m):''}${x.m.h?'':' (dep.)'} · ${x.a.min} dk${g?', '+g+' gol':''}`])}
    if(g&&!gseen[k]){gseen[k]=1;if(items.length&&items[items.length-1][1]===k&&items[items.length-1][0]===x.m.d)items[items.length-1][2]+=' ve ilk gol';else items.push([x.m.d,k,`${k==='UEFA'?'UEFA Gençlik Ligi':k}'${k==='UEFA'?'nde':EK_[k]?EK_[k].slice(1):'da'} ilk gol`,`${esc(x.m.o)} ${x.m.fb!=null?SKT(x.m):''}${x.m.h?'':' (dep.)'}`])}});
  const cats=Object.keys(sum).filter(k=>k!=='UEFA').sort((a,b)=>+a.slice(1)-+b.slice(1)),own=cats[0];
  const KY=kmYol(n);KY.R.forEach(([d,i,t,s])=>items.push([d,'km',t,s,i]));items.sort((x,y)=>dk(x[0]).localeCompare(dk(y[0])));
  const tl=items.map(([d,k,t,s,ik])=>{const dt=pd(d);return`<div class="kti"><span class="dot k-${ik?own||'UEFA':k}"></span><div><b>${dt.getDate()} ${AYK[dt.getMonth()]} · ${t}${!ik&&k!==own&&k!=='UEFA'&&cats.length>1?' <span class="tg up">üst yaş</span>':''}</b><small>${s}</small></div></div>`}).join('');
  const sm=Object.entries(sum).filter(([k,v])=>v.mp||v.g).map(([k,v])=>`${k}: ${v.mp} maç · ${v.g} gol`).join(' &nbsp;·&nbsp; ');
  const last=L.slice(-10),mx=(x)=>x.u||!(x.m.c==='U14'||x.m.c==='U15')?90:80;
  const bars=last.map(x=>{const g=gOf(x),mn=x.a.pl?x.a.min:0;return`<button class="mb" ${x.u?'data-u':'data-m'}="${x.m.id}" title="${esc(x.m.o)} · ${KT(x.m.d)}"><span class="g">${'<i class="ball"></i>'.repeat(Math.min(g,3))}</span><i class="k-${K(x)}" style="height:${Math.max(2,Math.round(mn/mx(x)*96))}px"></i><b>${x.a.pl?mn+"'":'–'}</b><small>${KT(x.m.d).replace(' ','<br>')}</small></button>`}).join('');
  const lg=[...new Set(last.map(K))].map(k=>`<span><i class="k-${k}"></i>${k}</span>`).join('');
  return`<section class="card"><h2>Kariyer yolu</h2><div class="ktl">${gtl}${gtl?'<div class="ksep">2026-27 sezonu</div>':''}${tl}<div class="kti"><span class="dot k-${own||'UEFA'}"></span><div><b>Bugüne kadar</b><small>${sm}</small>${KY.b?`<small>${KY.b}</small>`:''}</div></div></div>${gnote}</section>
  <section class="card"><h2>Son maçlar · dakika<span>${last.length} maç</span></h2><div class="mbars" style="grid-template-columns:repeat(${last.length},1fr)">${bars}</div><div class="rlg sm">${lg}<span><i class="ball"></i>gol</span><span>– kadroda, oynamadı</span></div></section>`}
/* 10: görsel olarak paylaş (canvas, 1080x1920) */
const loadImg=src=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src});
function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function fitT(g,t,max,size,w='900',fam='Inter'){let s=size;do{g.font=`${w} ${s}px ${fam}`;s-=4}while(g.measureText(t).width>max&&s>20);return s+4}
async function gorsel(kind){ftoast('Görsel hazırlanıyor…');try{await document.fonts.load('900 80px Inter');await document.fonts.load('700 30px Inter');await document.fonts.load('900 80px FKSayi','0123')}catch(e){}
  const c=document.createElement('canvas');c.width=1080;c.height=1920;const g=c.getContext('2d');
  const bg=g.createRadialGradient(540,700,80,540,800,1300);bg.addColorStop(0,'#16258a');bg.addColorStop(.5,'#0a1356');bg.addColorStop(1,'#040930');g.fillStyle=bg;g.fillRect(0,0,1080,1920);
  const pat=await loadImg('img/y4.webp');if(pat){g.save();g.globalAlpha=.13;g.translate(540,960);g.rotate(-.21);for(let y=-1300;y<1300;y+=190){for(let x=-1700;x<1700;x+=pat.width*150/pat.height){g.drawImage(pat,x,y,pat.width*150/pat.height,150)}}g.restore()}
  const fk=await loadImg('logos/fk.webp');g.font='900 46px Inter';const tw=g.measureText('Maç Merkezi').width,lw=fk?fk.width*62/fk.height:0,lx=540-(lw+18+tw)/2;g.fillStyle='#fff';g.textBaseline='middle';if(kind!=='h'){if(fk)g.drawImage(fk,lx,128,lw,62);g.fillText('Maç Merkezi',lx+lw+18,160)}
  g.textAlign='center';let name='';
  if(kind==='h'){name=await gorselHafta(g,pg.w||haftaSon());if(!name)return}
  else if(kind==='o'){name=await gorselOnbir(g);if(!name)return}
  else if(kind==='p'){const n=pg.n,P=players('ALL').find(p=>p.n===n);if(!P)return;name=n;const cats=[...P.cats].sort((a,b)=>CATS.indexOf(a)-CATS.indexOf(b));
    const im=await fotoIm(n);g.save();g.beginPath();g.arc(540,510,210,0,7);g.closePath();g.fillStyle='#06103f';g.fill();g.lineWidth=20;g.strokeStyle='#FDB91E';g.stroke();g.clip();
    if(im)g.drawImage(im,330,300,420,420);else{g.fillStyle='#FDB91E';g.font='900 150px Inter';g.fillText(P.no||ini(n),540,515)}g.restore();
    g.fillStyle='#fff';fitT(g,n.toLocaleUpperCase('tr'),940,120);g.fillText(n.toLocaleUpperCase('tr'),540,840);
    g.fillStyle='#FDB91E';g.font='800 40px Inter';g.fillText(('Fenerbahçe '+cats.join(' · ')+(POS[n]?' · '+PNF(n):'')).toLocaleUpperCase('tr'),540,940);
    const tiles=[[P.mp,'MAÇ'],[P.g,'GOL',1],[P.min,'DAKİKA'],[P.min?P.g90.toFixed(2):'–',"90 DK'DA GOL"]];
    tiles.forEach(([v,l,y],i)=>{const x=90+(i%2)*465,yy=1020+Math.floor(i/2)*250;rr(g,x,yy,435,220,36);g.fillStyle=y?'#FDB91E':'rgba(255,255,255,.08)';g.fill();g.lineWidth=2;g.strokeStyle=y?'#FDB91E':'rgba(255,255,255,.14)';g.stroke();
      g.textAlign='left';g.fillStyle=y?'#06103f':'#fff';g.font='900 110px Inter';g.fillText(String(v),x+36,yy+90);g.font='800 30px Inter';g.fillStyle=y?'#06103f':'#c9d1ff';g.fillText(l,x+38,yy+175);g.textAlign='center'});
    const lm=allM('ALL').filter(m=>m.fb!=null&&(A.some(a=>a.m===m.id&&a.p===n&&a.pl)||UA.some(a=>a.m===m.id&&a.p===n&&a.pl))).pop();
    if(lm){const a=lm.uyl?UA.find(x=>x.m===lm.id&&x.p===n):A.find(x=>x.m===lm.id&&x.p===n),gg=lm.uyl?((UYL.M.find(m=>m.id===lm.id)||{g:[]}).g.filter(x=>x[1]===n&&x[2]).length):DATA.G.filter(x=>x.m===lm.id&&x.pid===n).length;
      rr(g,90,1540,900,96,30);g.fillStyle='rgba(0,0,0,.25)';g.fill();g.textAlign='left';g.fillStyle='#fff';const sm=`Son maç · ${KT(lm.d)} · ${lm.h?'Fenerbahçe':lm.o} ${SKT(lm)} ${lm.h?lm.o:'Fenerbahçe'}`;fitT(g,sm,670,30,'700');g.fillText(sm,124,1588);g.textAlign='right';g.fillStyle='#FDB91E';g.fillText(`${a?a.min:0}'${gg?' · '+gg+' gol':''}`,956,1588);g.textAlign='center'}
    g.fillStyle='#c9d1ff';g.font='700 30px Inter';g.fillText('fkmac.com/oyuncu/'+slugOf(n)+' · 2026-27',540,1800)}
  else{const m=matchObj(pg);if(!m)return;name=await gorselBilet(g,m)}
  const blob=await new Promise(r=>c.toBlob(r,'image/png'));const fn=`fkmac-${slugOf(name)}.png`;
  try{const f=new File([blob],fn,{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'FK Maç Merkezi'});return}}catch(e){if(e&&e.name==='AbortError')return}
  dlFile(blob,fn);ftoast('Görsel indirildi')}
/* 4: fotoğraf gönder */
/* seçilen fotoğraf sitede görüneceği gibi yuvarlak çizilir (tuval: güvenlik kuralı blob görsellerine izin vermez) */
async function fgOnizle(f){const k=document.getElementById('fgDrop');k.querySelector('canvas')?.remove();k.classList.remove('dolu');if(!f)return;try{const b=await createImageBitmap(f),c=document.createElement('canvas'),s=Math.min(b.width,b.height);if(document.getElementById('fgIn')?.files[0]!==f)return;c.width=c.height=240;c.getContext('2d').drawImage(b,(b.width-s)/2,Math.max(0,(b.height-s)*.2),s,s,0,0,240,240);c.setAttribute('aria-hidden','true');b.close();k.prepend(c);k.classList.add('dolu')}catch(e){}}
function fotoGonder(n){stack.push(['c','fg']);openSheet(`<div class="ph"><button class="back" id="bk">← Geri</button><h3 style="margin:12px 0 4px">Fotoğraf gönder</h3><p>${esc(n)} için. FutureKanarya onaylayınca sitede görünür.</p></div><div class="pb"><section class="card">
  <label class="drop" id="fgDrop">${CAMI}<b id="fgTxt">Fotoğraf seç</b><small>Yüzü net görünen, tek kişilik fotoğraf</small><input type="file" id="fgIn" accept="image/*" hidden></label>
  <label class="chk"><input type="checkbox" id="fgOk"> <span>Bu fotoğrafı paylaşma iznim var (oyuncunun kendisi, ailesi ya da fotoğrafı çeken kişiyim).</span></label>
  <button class="btn pri wide" id="fgSend" data-fgsend="${esc(n)}" disabled>Gönder</button><p class="rpst" id="fgSt" role="status"></p></section></div>`);
  const i=document.getElementById('fgIn'),ok=document.getElementById('fgOk'),sb=document.getElementById('fgSend'),upd=()=>{sb.disabled=!(i.files&&i.files[0]&&ok.checked)};
  i.addEventListener('change',()=>{const f=i.files&&i.files[0];document.getElementById('fgTxt').textContent=f?f.name:'Fotoğraf seç';fgOnizle(f);upd()});ok.addEventListener('change',upd)}
async function fotoYolla(n,btn){const f=document.getElementById('fgIn').files[0],st=document.getElementById('fgSt');if(!f)return;btn.disabled=true;st.className='rpst';st.textContent='Gönderiliyor…';
  try{const url=await new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=no;r.readAsDataURL(f)});const im=await loadImg(url);if(!im)throw 0;
    const s=Math.min(1,900/Math.max(im.width,im.height)),cv=document.createElement('canvas');cv.width=Math.round(im.width*s);cv.height=Math.round(im.height*s);cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);
    const data=cv.toDataURL('image/jpeg',.85);
    if(!ROUTED){await new Promise(r=>setTimeout(r,600))}else{const r=await fetch('/api/foto-oneri',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({oyuncu:n,foto:data,izin:true})});const j=await r.json().catch(()=>({}));if(!j.ok)throw j.hata||0;
      fetch('/api/bildir',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({tur:'Fotoğraf önerisi',konu:n,mesaj:`Yeni fotoğraf önerisi · ${n} · kayıt no ${j.id}`,sayfa:location.href})}).catch(()=>{})}
    panel.querySelector('.pb').innerHTML=`<section class="card rp rpok"><span class="rpck" aria-hidden="true">✓</span><h2>Teşekkürler!</h2><p class="note" style="margin:0">Fotoğraf bize ulaştı. Onaylanınca ${esc(n)} sayfasında görünecek.${ROUTED?'':' <b>(Test sürümü: gerçek gönderim yapılmadı.)</b>'}</p></section>`}
  catch(e){btn.disabled=false;st.className='rpst err';st.textContent=e==='cok'?'Bugünlük fotoğraf sınırı doldu, yarın tekrar dene.':'Gönderilemedi, tekrar dener misin?'}}
/* 14: kaydırma oku */
function scrollHints(){['cats','tabs'].forEach(id=>{const el=document.getElementById(id);if(!el)return;let w=el.parentElement;if(!w.classList.contains('swrap')){w=document.createElement('div');w.className='swrap';el.parentNode.insertBefore(w,el);w.appendChild(el);
    w.insertAdjacentHTML('beforeend','<button class="sarr l" aria-label="Sola kaydır" tabindex="-1">‹</button><button class="sarr r" aria-label="Sağa kaydır" tabindex="-1">›</button>');
    w.querySelector('.sarr.r').addEventListener('click',()=>el.scrollBy({left:el.clientWidth*.7,behavior:'smooth'}));w.querySelector('.sarr.l').addEventListener('click',()=>el.scrollBy({left:-el.clientWidth*.7,behavior:'smooth'}));
    el.addEventListener('scroll',()=>upd(el,w),{passive:true})}
  const on=el.querySelector('.on'),key=on?(on.dataset.t||on.dataset.c||on.textContent):'';if(on&&el.scrollWidth>el.clientWidth&&el.dataset.sc!==key){el.dataset.sc=key;const L=on.offsetLeft-el.offsetLeft,want=L-el.clientWidth/2+on.offsetWidth/2;if(L<el.scrollLeft+30||L+on.offsetWidth>el.scrollLeft+el.clientWidth-40)el.scrollLeft=Math.max(0,want)}
  upd(el,w)});function upd(el,w){w.classList.toggle('sw-r',el.scrollLeft+el.clientWidth<el.scrollWidth-4);w.classList.toggle('sw-l',el.scrollLeft>4)}}
addEventListener('resize',()=>scrollHints());
/* oynanan maçların tamamı (ana sayfa > Maçlar) */
let PSHEET=null;
function allPlayed(){if(!PSHEET)return;stack.push(['c','allp']);const kl={all:'Bütün maçlar',lig:'Lig maçları',uyl:'UEFA Gençlik Ligi'}[PSHEET.k]||'';
  openSheet(`<div class="ph"><button class="back" id="bk">← Geri</button><h3 style="margin:12px 0 4px">Oynanan maçlar</h3><p>2026-27 · ${kl} · ${PSHEET.n} maç · en yeni üstte</p></div><div class="pb"><section class="card opall">${PSHEET.L()}</section></div>`)}
/* SSS: sık sorulan sorular */
const IGDM='https://ig.me/m/futurekanarya';
const SSS=[
 ['Site hakkında',[
  ['FK Maç Merkezi nedir?',`Fenerbahçe altyapısının U14'ten U19'a bütün maçlarını, skorlarını, puan durumlarını ve oyuncu istatistiklerini tek yerde topluyoruz. <b>Resmî bir Fenerbahçe sitesi değildir</b>; FutureKanarya'nın taraftar projesidir.`],
  ['Bilgiler nereden geliyor?',`Maçlar, kadrolar ve goller TFF'nin maç sayfalarından, UEFA Gençlik Ligi maçları UEFA'dan alınır. TFF'de eksik ya da hatalı bir bilgi olduğunda kulübün resmî paylaşımlarını esas alırız.`],
  ['Ne sıklıkla güncelleniyor?',`Kendiliğinden güncellenir: maçımız bittikten sonra TFF sonucu yayımlayınca sonuç siteye gelir, bunun dışında her sabah ve akşam bütün maçlar kontrol edilir. Son kontrolün saatini görmek için sayfanın en altındaki <b>FK Maç Merkezi</b> yazısına dokun${typeof GUNCEL!=='undefined'?` (şu an: <b>${esc(KTS(SONK))}</b>)`:''}.`],
  ['Sitede nerede ne var?',`Kısa bir site turu hazırladık: <button class="lnk" data-turac>Site turunu başlat ›</button>`],
  ['Site başka dillerde var mı?',`Evet, İngilizce de var. Dili sayfanın altındaki dil düğmesinden değiştirebilirsin. <button class="lnk" data-dilac>Dil seç ›</button>`],
  ['Uygulaması var mı?',`Ayrı bir uygulama yok ama siteyi telefonunun ana ekranına ekleyebilirsin; uygulama gibi açılır. <button class="lnk" data-a2hs>Nasıl eklenir? ›</button>`],
 ]],
 ['Maçlar',[
  ['U14, U17, U19 ne demek?',`Yaş grubu demek: U16, 16 yaş altı takımı. Her kategoride hangi doğum yılının oynadığını görmek için <button class="lnk" data-catinfo>buraya dokun ›</button>`],
  ['Skor ne zaman gelir? Canlı skor var mı?',`Evet. Bilgi bize ulaştıkça skoru ve golleri maç sırasında yazıyoruz. Canlı bilgi gelmezse sonuç, TFF yayımlayınca eklenir.`],
  ['Maçlar nerede oynanıyor?',`Her maçın sahasını TFF'deki maç sayfasından alıp maç sayfasında <b>son kontrol saatiyle</b> yazıyoruz; <b>Yol tarifi</b> düğmesi haritada açar. Saha son anda değişebildiği için maça gitmeden önce maç sayfasındaki <b>TFF maç sayfası</b> linkinden bak.`],
  ['Maç saatleri hangi saate göre?',`Varsayılan olarak <b>Türkiye saati</b>. Başka bir ülkedeysen maç kartlarının başlığındaki saat düğmesiyle (⇄) kendi saatine çevirebilirsin; seçimin bu cihazda hatırlanır. Takvime eklediğin maçlar zaten kendi saatine göre görünür.`],
  ['Maçları takvimime ekleyebilir miyim?',`Evet. Sıradaki maçta <b>Takvime ekle</b>'ye dokun: tek maçı ekleyebilir ya da takımın bütün maçlarına abone olabilirsin. Abone olursan yeni maçlar ve saat değişiklikleri takvimine kendiliğinden gelir.`],
  ['Maçları nereden izleyebilirim?',`Akademi maçlarının yayın bilgisi genelde maç gününe yakın açıklanır. Biliniyorsa maç sayfasında yazar.`],
  ['Bazı maçlarda oyuncu dakikaları neden yok?',`TFF o maçın kadrosunu yayımlamadıysa dakikaları istatistiklere ekleyemiyoruz. Böyle maçlarda maç sayfasında bir uyarı görürsün; bildiğin bir şey varsa bize yazabilirsin.`],
 ]],
 ['Oyuncular',[
  ['Bir oyuncu neden iki kategoride görünüyor?',`Altyapıda oyuncular bir üst yaş grubunda da forma giyebilir. Oyuncu sayfasında bu <b>“Üst yaş”</b> etiketiyle gösterilir.`],
  ['Oyuncunun fotoğrafı yok ya da bilgisi yanlış.',`Oyuncu sayfasındaki <b>Fotoğraf gönder</b> düğmesiyle fotoğraf yollayabilirsin; onayladıktan sonra yayınlarız. Yanlış bir mevki ya da bilgi için <b>Mevki öner</b> ya da <b>Hata bildir</b>'i kullan.`],
  ['İki oyuncuyu nasıl karşılaştırırım?',`Karşılaştırma sayfasında oyuncuların adını yaz ya da oyuncu sayfasında <b>Karşılaştır</b>'a dokun. En fazla 4 oyuncu seçebilirsin.`],
 ]],
 ['Takip ve hesap',[
  ['Takip etmek ne işe yarıyor?',`Bir takımı ya da oyuncuyu takip edersen ana sayfanın üstünde “Takip ettiklerim” kartında onların maçlarını ve son durumlarını görürsün.`],
  ['Bildirimleri nasıl açarım?',`Sayfanın en altındaki <b>Bildirimler</b>'e dokun, takımlarını ve hangi bildirimleri istediğini seç. iPhone'da önce siteyi ana ekrana eklemen gerekir. <button class="lnk" data-bilac>Bildirimleri aç ›</button>`],
  ['Maçın oyuncusunu kim seçiyor?',`Site üyeleri. Maçtan sonra 24 saat oy verilir, en çok oy alan oyuncu seçilir. Oy vermek için giriş yapman gerekir; oylama kapanana kadar oyunu değiştirebilirsin.`],
  ["İlk yarının en iyi 11'i nasıl belli oluyor?",`Ligin ilk yarısında oynayan oyunculardan herkes kendi 11'ini kurar, en çok seçilenler ilk yarının en iyi 11'i olur. Seçim 17 Ocak Pazar 20.00'ye kadar açık (Türkiye saati). Bu sürede haftanın 11'i seçilmez, 24 Ocak'ta yeniden başlar.`],
  ["Haftanın 11'i nasıl belli oluyor?",`O hafta oynayan oyunculardan herkes kendi 11'ini kurar, en çok seçilenler haftanın 11'i olur. Seçim pazar 20.00'de açılır, çarşamba 21.00'de kapanır (Türkiye saati). Seçim yapmak için giriş yapman gerekir.`],
  ['Hesap açmam gerekiyor mu?',`Hayır, her şey hesapsız görülebilir. Google ile giriş yaparsan takip listen her cihazında aynı olur. E-posta adresini, adını ya da Google fotoğrafını saklamıyoruz. <a class="lnk" href="/gizlilik/">Gizlilik ›</a>`],
 ]],
 ['Gizlilik ve kaldırma',[
  ['Oyuncuların bilgileri nereden geliyor?',`Maç kadroları, goller, kartlar ve dakikalar TFF ve UEFA'nın herkese açık maç sayfalarından gelir. Doğum yılı ve kariyer yolu TFF'nin oyuncu sayfasından alınır. 18 yaşından küçük oyuncular için tam doğum tarihini göstermeyiz, yalnızca doğum yılını yazarız. Fotoğraflar kulübün resmî paylaşımlarından ya da oyuncuların ve ailelerinin bize gönderdiklerinden gelir.`],
  ['Fotoğrafımın ya da çocuğumun bilgisinin kaldırılmasını istiyorum.',`Oyuncunun kendisi ya da velisiysen fotoğrafın, doğum yılının, kariyer yolunun ya da oyuncu sayfasının tamamının kaldırılmasını isteyebilirsin. Kimlik sormuyoruz; talebini 1 gün içinde yerine getirmek için elimizden geleni yaparız. <button class="lnk" data-rep="kaldir|">Kaldırma talebi gönder ›</button> İstersen Instagram'dan da yazabilirsin.`,'kaldir'],
  ['Ziyaretçileri takip ediyor musunuz?',`Reklam ya da izleme çerezi kullanmıyoruz. Kaç kişinin hangi sayfaya girdiğini görmek için Cloudflare Web Analytics kullanıyoruz; çerez kullanmaz, seni tanıyacak bir bilgi saklamaz.`],
 ]],
];
let SSSAC='';
function sssPage(){
  return`<div class="pgnav"><button class="back" data-pback>← Geri</button></div>
  <section class="card sssh"><h1>Sık sorulan sorular</h1><p>Sitede merak edilenler. Cevabını bulamazsan aşağıdan bize sorabilirsin.</p></section>
  ${SSS.map(([g,L])=>`<section class="card sssg"><h2>${g}</h2>${L.map(([q,a,id])=>`<details class="faq"${id?` id="s-${id}"`:''}${id&&SSSAC===id?' open':''}><summary>${q}</summary><div class="fa">${a}</div></details>`).join('')}</section>`).join('')}
  <section class="card sssa" id="s-sor"><h2>Cevabını bulamadın mı?</h2><p>Bize iki yoldan ulaşabilirsin.</p>
   <div class="sssb"><a class="btn pri" href="${IGDM}" target="_blank" rel="noopener">${SVG('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none"/>')}Instagram'dan yaz</a><button class="btn" data-rep="soru|">${SVG('<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>')}Buradan sor</button></div>
   <p class="note">Instagram'da <b>@futurekanarya</b> hesabına mesaj atabilirsin. Buradan sorarsan Instagram adını yaz, oradan cevap verelim.</p></section>
  <p class="upd"><button class="lnk" data-turac>Site turunu başlat ›</button></p>`}
/* Site turu: ilk açılışta adım adım tanıtım (fk_tur). İsteyen geçer, SSS sayfasından ve alt bilgiden tekrar açılır. */
const TUR=[
 {sel:null,t:"FK Maç Merkezi'ne hoş geldin",x:"Fenerbahçe altyapısının U14'ten U19'a bütün maçları, skorları ve oyuncuları burada. Siteyi 1 dakikada gezdirelim mi?",ilk:1},
 {sel:'#cats',t:'Takımlar',x:"Ana sayfada bütün takımlar bir arada. U19, U17, U16, U15 ya da U14'e dokunup sadece o takımı gör."},
 {v:()=>!altAcik(),sel:'#tabs',t:'Sekmeler',x:'Genel bakış, puan durumu, maçlar ve oyuncu istatistikleri arasında buradan geç.'},
 {sel:'#s-bugun',t:'Sıradaki maç günü',x:'Maç saatleri ve geri sayım. Bir maça dokununca saha, yol tarifi ve takvime ekle çıkar.'},
 {sel:'.jump',t:'Bölümler',x:'Sonuçlar, golcüler, gol krallığı yarışı ve yeni gelenler: ana sayfadaki bölümlere tek dokunuşla git.'},
 {v:()=>altAcik(),sel:'#alt',sabit:1,t:'Alt menü',x:'Soldan sağa: ana sayfa, takip ettiklerin, sonuçlar, fikstür ve istatistikler. Aşağı kaydırınca küçülür; dokununca ya da yukarı kaydırınca açılır.'},
 {sel:'.search',t:'Arama',x:'Oyuncu, takım ya da maç ara. Bir rakibe dokunursan o takımla bütün maçlarımızı görürsün.'},
 {sel:'#hbtn',t:'Takip et',x:'Oyuncu ve takım sayfalarındaki yıldızla takip et; ana sayfanın üstünde onların maçlarını görürsün. Giriş yaparsan listen her cihazında aynı olur.'},
 {sel:null,t:'Hazırsın!',x:"Siteyi telefonunun ana ekranına ekleyip uygulama gibi kullanabilirsin. Bu turu istediğin zaman sayfanın altındaki <b>Site turu</b> düğmesinden yeniden açabilirsin.",son:1}
];
/* Yenilikler turu: yeni özellikleri yerinde gösterir; o an sayfada olmayan adımı atlar. git: adımın sayfası (yoksa ana sayfa) */
const YTUR=[
 {sel:'.ssr',t:'Skor şeridi',x:'Takımlarımızın son sonuçları hep burada. Oka dokununca hepsi açılır, skora dokununca maç sayfası gelir.'},
 {v:()=>altAcik(),sel:'#alt',sabit:1,t:'Alt menü',x:'Soldan sağa: ana sayfa, takip ettiklerin, sonuçlar, fikstür ve istatistikler. Aşağı kaydırınca küçülür; dokununca ya da yukarı kaydırınca açılır.'},
 {sel:'#s-oy .card',t:'Maçın oyuncusu',x:'Maçtan sonra 24 saat boyunca en iyi oynayanı sen seçersin. Oy vermek için giriş yapman yeterli.'},
 {sel:'.tkb,.tks',t:'Takımların',x:'Takımını seç; formu, sırası ve sıradaki maçı ana sayfanda dursun.'},
 {git:()=>({k:'h',w:''}),sel:()=>h11Acik(haftaSon())?'#h11 .card':'.hfb',t:'Haftanın özeti ve 11’i',x:"Haftanın bütün sonuçları, golcüleri ve öne çıkanları tek sayfada. Pazar akşamından çarşamba akşamına kadar kendi 11'ini de kurabilirsin."},
 {v:()=>!!ytMac(),git:()=>({k:'m',kind:'x',id:ytMac().id}),sel:'.uck',t:'Maç öncesi üç bilgi',x:'Maç sayfalarında artık o maçı anlatan üç kısa bilgi var: seri, golcü, puan hesabı.'},
 {sel:'footer [data-bilac],.fsw [data-bilac]',t:'Telefon bildirimleri',x:"İlk 11, gol, maç sonucu ya da takip ettiğin oyuncular: hangisinin geleceğini sen seçersin."},
 {sel:null,t:'Hepsi bu kadar!',x:'Bu tura istediğin zaman sayfanın altındaki <b>Yenilikler</b> bağlantısından dönebilirsin.',son:1}
];
const altAcik=()=>{const e=document.getElementById('alt');return !!e&&getComputedStyle(e).display!=='none'};
const ytMac=()=>UPS.find(u=>u.id&&!u.uyl&&ist(u.d,u.t).getTime()>Date.now()&&!CNB(u)&&ucBilgi(u).length>1);
let TI=-1,TL=[],TYENI=0;
const turSel=s=>{const q=typeof s.sel==='function'?s.sel():s.sel;return q&&document.querySelector(q)};
/* yenilikler turunda sayfa değişimi: geçmişi şişirmeden */
function turGit(h){if(JSON.stringify(h)===JSON.stringify(pg))return;pg=h;cat='ALL';tab='genel';if(ROUTED)history.replaceState(history.state,'',!h?'/':h.k==='h'?'/hafta/':'/mac/'+h.id+'/');render();scrollTo(0,0)}
function turAc(zorla,yeni){if(document.getElementById('tur'))return;TYENI=yeni?1:0;if(pg||cat!=='ALL'){PGH=[];pg=null;goHome();render()}
  TL=(yeni?YTUR:TUR).filter(s=>(!s.v||s.v())&&(s.git||!s.sel||turSel(s)));TI=0;
  document.body.insertAdjacentHTML('beforeend','<div id="tur" role="dialog" aria-modal="true" aria-labelledby="turT"><div class="tsp"></div><div class="tbx"></div></div>');
  turGoster()}
let TILK=0; /* siteye ilk kez gelen: turdan sonra bir de yenilikler açılmaz */
function turKapat(){const e=document.getElementById('tur');if(e)e.remove();TI=-1;lsS('fk_tur','1');removeEventListener('resize',turYer);removeEventListener('scroll',turYer);if(TYENI){TYENI=0;turGit(null);return}if(TILK){TILK=0;lsS('fk_yeni',YSUR);return}yeniGoster(900)}
function turGoster(){altKc(0);const s=TL[TI];if(!s)return turKapat();if(TYENI&&!s.son){turGit(s.git?s.git():null);if(s.git&&!turSel(s)&&(s.bek=(s.bek||0)+1)<30){setTimeout(()=>{if(TL[TI]===s)turGoster()},100);return}s.bek=0}
  const box=document.querySelector('#tur .tbx'),n=TL.length;if(!box)return;
  box.innerHTML=`<button class="tx" data-tur="gec" aria-label="Turu kapat">✕</button>${s.ilk||(TYENI&&s.son)?'':`<small class="tnum">${TYENI?TI+1:TI} / ${n-1}</small>`}<h3 id="turT">${s.t}</h3><p>${s.x}</p>
   <div class="tbt">${s.ilk?`<button class="btn" data-tur="gec">Geç</button><button class="btn pri" data-tur="ileri">Turu başlat</button>`:s.son&&TYENI?`<button class="btn" data-tur="bil">Bildirimleri aç</button><button class="btn pri" data-tur="bitir">Bitir</button>`:s.son?`${BIP||/iphone|ipad|android/i.test(navigator.userAgent)?'<button class="btn" data-tur="a2hs">Ana ekrana ekle</button>':''}<button class="btn pri" data-tur="bitir">Bitir</button>`:`${TI?'<button class="btn" data-tur="geri">Geri</button>':''}<button class="btn pri" data-tur="ileri">İleri</button>`}</div>
   ${!s.ilk&&!s.son?'<button class="lnk tgec" data-tur="gec">Turu geç</button>':''}`;
  /* sayfa sonradan uzayabilir (oylama, resimler): adım görünür kalana kadar birkaç kez bak */
  const gor=()=>{if(TL[TI]!==s)return;const el=!s.sabit&&turSel(s);if(el){const r=el.getBoundingClientRect();const bh=TYENI?(document.querySelector('#tur .tbx')?.offsetHeight||200)+20:220,az=EBOY()-r.height-bh<90;if(r.top<70||r.bottom>EBOY()-(az?20:bh))scrollTo({top:scrollY+r.top-(az?78:Math.max(80,EBOY()*.22)),behavior:'instant'})}turYer()};
  gor();if(TYENI)[200,600,1200].forEach(t=>setTimeout(gor,t));
  turYer();addEventListener('resize',turYer);addEventListener('scroll',turYer,{passive:true});
  box.querySelector('[data-tur="ileri"],[data-tur="bitir"]')?.focus({preventScroll:true})}
function turKoy(){const s=TL[TI];if(!s)return;const sp=document.querySelector('#tur .tsp'),box=document.querySelector('#tur .tbx');if(!sp||!box)return;
  const el=turSel(s);
  if(!el){sp.style.cssText='left:50%;top:50%;width:0;height:0';box.style.cssText='left:50%;top:50%;transform:translate(-50%,-50%)';box.classList.add('mid');return}
  box.classList.remove('mid');const r=el.getBoundingClientRect(),p=6;sp.style.cssText=`left:${r.left-p}px;top:${r.top-p}px;width:${r.width+2*p}px;height:${r.height+2*p}px`;
  const bw=Math.min(340,innerWidth-24),bh=box.offsetHeight,lx=Math.min(Math.max(12,r.left+r.width/2-bw/2),innerWidth-bw-12);
  let ty=r.bottom+p+12;if(ty+bh>EBOY()-12){ty=r.top-p-12-bh;if(ty<12)ty=EBOY()-bh-12}
  box.style.cssText=`left:${lx}px;top:${ty}px;width:${bw}px`}
let turSon=null;
function turYer(){const E=['.tsp','.tbx'].map(x=>document.querySelector('#tur '+x)),ayni=turSon===TL[TI];turSon=TL[TI]||null;if(RM()||ayni||!E[0]||!E[0].animate)return turKoy();
  const O=E.map(e=>e.getBoundingClientRect());turKoy();E.forEach((e,i)=>{const o=O[i],y=e.getBoundingClientRect();if(!o.width||!y.width)return;const k=[{translate:`${o.left-y.left}px ${o.top-y.top}px`},{translate:'0px 0px'}];if(!i){k[0].scale=`${o.width/y.width} ${o.height/y.height}`;k[1].scale='1 1'}e.animate(k,HRK(240))})}
document.addEventListener('click',e=>{const b=e.target.closest('[data-tur]');if(!b){if(e.target.closest('[data-turac]')){e.preventDefault();lsS('fk_tur','');return turAc(1)}if(e.target.id==='tur'||e.target.classList?.contains('tsp'))return;return}
  const a=b.dataset.tur;if(a==='ileri'){TI++;turGoster()}else if(a==='geri'){TI=Math.max(0,TI-1);turGoster()}else if(a==='a2hs'){turKapat();a2hsSheet()}else if(a==='bil'){turKapat();bilAc()}else turKapat()},true);
document.addEventListener('keydown',e=>{if(TI<0)return;if(e.key==='Escape'){e.preventDefault();turKapat()}else if(e.key==='ArrowRight'){TI++;turGoster()}else if(e.key==='ArrowLeft'&&TI>0){TI--;turGoster()}});
/* Dil seçimi: çeviriler app.en.js, app.de.js, app.nl.js, app.fr.js (üreten: devtest/i18n/build.py). Seçim fk_dil'de. */
const DILLER=[['tr','Türkçe'],['en','English']],DILAD=Object.fromEntries(DILLER),DILNOW=window.FKDIL||'tr';
const DILSOR={en:['Read this site in English?','English']};
function dilSheet(){stack.push(['c','dil']);openSheet(`<div class="ph"><button class="back" id="bk">← Geri</button><h3 style="margin:12px 0 4px">Dil · Language</h3></div><div class="pb"><section class="card dils">${DILLER.map(([k,l])=>`<button class="dilb${DILNOW===k?' on':''}" data-dil="${k}" lang="${k}">${l}${DILNOW===k?' <i>✓</i>':''}</button>`).join('')}</section></div>`)}
function dilSec(k){try{localStorage.setItem('fk_dil',k);localStorage.setItem('fk_dilsor','1')}catch(e){window.name='fkdil='+k}if(k===DILNOW){document.getElementById('dilbar')?.remove();shut();turIlk();return}location.reload()}
function dilOner(){try{if(localStorage.getItem('fk_dil')||localStorage.getItem('fk_dilsor'))return false}catch(e){return false}
  const L=(navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||'tr']).map(x=>String(x).slice(0,2).toLowerCase());
  if(!L.length||L.includes('tr'))return false;const b=DILSOR[L[0]]?L[0]:'en';
  if(!document.getElementById('dilbar'))document.body.insertAdjacentHTML('beforeend',`<div id="dilbar" role="dialog" aria-label="Language" lang="${b}"><span>${DILI}${DILSOR[b][0]}</span><div><button class="btn pri sm" data-dil="${b}">${DILSOR[b][1]}</button><button class="btn sm" data-dil="tr" lang="tr">Türkçe</button></div></div>`);
  return true}
document.addEventListener('click',e=>{const d=e.target.closest('[data-dil]');if(d){e.preventDefault();return dilSec(d.dataset.dil)}if(e.target.closest('[data-dilac]')){e.preventDefault();dilSheet()}});
document.querySelectorAll('[data-dilac]').forEach(b=>{const n=b.querySelector('.dln');if(n)n.textContent=DILAD[DILNOW];else b.textContent=DILAD[DILNOW]});
const YSUR='2026-12-29',YENI=[[YILI,'Maçın oyuncusu ve haftanın 11’i','Maçtan sonra oyunu ver, hafta sonunda kendi 11’ini kur.',''],[LISI,'Haftanın özeti','Bütün sonuçlar, golcüler ve öne çıkanlar tek sayfada.',''],[ZILI,'Telefon bildirimleri','İlk 11, gol, maç sonucu ve takip ettiğin oyuncular. Hangisini istediğini sen seçersin.',''],[EVI,'Yeni ana sayfa','Skor şeridi, senin takımların, gelecek maçlar ve telefonda alt menü.','']];
const YORN=t=>{try{if(t==='m'&&typeof MIL!=='undefined'){let b=null,c=0;for(const n in MIL)if(MIL[n].length>c&&A.some(a=>a.p===n)){b=n;c=MIL[n].length}return b}if(t==='k'){let b=null,c=0;for(const n in POS)if(POS[n]==='KL'){const m=A.filter(a=>a.p===n).length;if(m>c){b=n;c=m}}return b}}catch(e){}return null};
function yeniAc(){try{localStorage.setItem('fk_yeni',YSUR)}catch(e){}
  openSheet(`<div class="ph yph"><div class="yhd"><span class="ybd">YENİ</span><h3>FK Maç Merkezi güncellendi!</h3><p>Sizden gelen önerilerle yeni özellikler ekledik.</p></div><ul class="yeni">${YENI.map(x=>{const o=YORN(x[3]);return`<li><i>${x[0]}</i><div><b>${esc(x[1])}</b><span>${esc(x[2])}</span>${o?`<button class="lnk ygo" data-ygo="${esc(o)}">Örneğe göz at ›</button>`:''}</div></li>`}).join('')}</ul><button class="btn pri ybtn" data-ytur autofocus>Kısa turu başlat</button><button class="lnk yson" data-ysonra>Sonra bakarım</button></div>`)}
function yeniGoster(d){let ys=null;try{ys=localStorage.getItem('fk_yeni')}catch(e){return}if(ys===YSUR)return;setTimeout(()=>{if(document.querySelector('dialog[open]')||document.getElementById('tur'))return;yeniAc()},d||700)}
/* Hareket: sekme işareti, kayma yönü, büyüyen maç kartı, sayı sayacı, canlı skor, yükleme iskeleti. Hareketi azalt açıksa hepsi kapalı. */
const RM=()=>matchMedia('(prefers-reduced-motion: reduce)').matches,HT=document.documentElement;
/* deneme turu (testtur.js) yalnızca test sitesinde yüklenir */
const DEN=/^tema-deneme\.|^127\.0\.0\.1$/.test(location.hostname);
/* ortak hareket ayarı: iki süre, tek eğri */
const HRK=ms=>({duration:ms<=200?160:250,easing:'cubic-bezier(.23,1,.32,1)'});
function giris(el,d){if(!el||RM()||!el.animate)return;el.animate([{opacity:.6,transform:`translateX(${d*10}px)`},{opacity:1,transform:'none'}],HRK(200))}
function yonRender(d,k){render();giris(k==='hafta'?document.querySelector('.hwk'):document.getElementById('view'),d)}
function sayfaYon(d){if(RM())return;requestAnimationFrame(()=>giris(document.getElementById('view'),d))}
const kartAc=()=>sayfaYon(1);
document.addEventListener('click',e=>{if(e.target.closest('[data-pback],#bk'))sayfaYon(-1);else{const p=e.target.closest('#view [data-p],#res [data-p]');fotoEl=p&&p.querySelector('.av.ph');if(p&&!fotoGecer())sayfaYon(1)}},true);
/* dokunulan oyuncunun fotoğrafı oyuncu sayfasındaki yerine büyür (destekleyen tarayıcıda) */
let fotoEl=null;const fotoGecer=()=>fotoEl&&fotoEl.isConnected&&document.startViewTransition&&!RM();
function fotoBuyu(n,f){const e=fotoEl;if(!fotoGecer()||e.closest('[data-p]').dataset.p!==n){fotoEl=null;return f()}
  fotoEl=null;e.style.viewTransitionName='foto';HT.classList.add('fbuyu');let y;
  const v=document.startViewTransition(()=>{e.style.viewTransitionName='';f();y=document.querySelector('.phi .av');if(y)y.style.viewTransitionName='foto'});
  v.ready.catch(()=>{});v.finished.catch(()=>{}).then(()=>{if(y)y.style.viewTransitionName='';HT.classList.remove('fbuyu')})}
/* kadro sıralaması değişince satırlar yeni yerine kayar */
function siraKay(f){const S=()=>[...document.querySelectorAll('.kad tr[data-p]')],E=new Map(RM()?[]:S().map(r=>[r.dataset.p,r.getBoundingClientRect().top]));f();
  const o=t=>t>-60&&t<innerHeight+60;E.size&&S().forEach(r=>{const a=E.get(r.dataset.p),b=r.getBoundingClientRect().top;if(a==null||a===b||!(o(a)||o(b)))return;
    r.animate([{transform:`translateY(${Math.max(-innerHeight,Math.min(innerHeight,a-b))}px)`},{transform:'none'}],HRK(260))})}
let tbX=null,tbW=null;
function tabBar(){const T=document.getElementById('tabs');if(!T)return;const on=T.querySelector('.tab.on');if(!on||!on.offsetWidth){tbX=null;return}
  let b=T.querySelector('.tbar');if(!b){b=document.createElement('span');b.className='tbar';b.setAttribute('aria-hidden','true');T.appendChild(b)}T.classList.add('hb');
  const x=on.offsetLeft,w=on.offsetWidth;if(tbX!=null&&!RM()&&(tbX!==x||tbW!==w)){b.style.transition='none';b.style.transform=`translateX(${tbX}px)`;b.style.width=tbW+'px';void b.offsetWidth;b.style.transition=''}
  b.style.transform=`translateX(${x}px)`;b.style.width=w+'px';tbX=x;tbW=w}
{const T=document.getElementById('tabs');if(T){new MutationObserver(m=>{if(m.some(r=>[...r.addedNodes].some(n=>n.classList&&n.classList.contains('tab'))))tabBar()}).observe(T,{childList:true});tabBar();addEventListener('resize',tabBar)}}
function segPill(sg){const on=sg.querySelector('.on');if(!on||!on.offsetWidth)return;sg.style.setProperty('--px',on.offsetLeft+'px');sg.style.setProperty('--pr',sg.clientWidth-on.offsetLeft-on.offsetWidth+'px');sg.classList.add('hz')}
const sayIO='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;sayIO.unobserve(e.target);const el=e.target,son=+el.dataset.say,t0=performance.now(),D=Math.min(900,350+son*12);
  const f=t=>{const p=Math.min(1,(t-t0)/D),v=Math.round(son*(1-Math.pow(1-p,3)));el.textContent=String(v);if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)}),{threshold:.4}):null;
function hareketKur(kok){if(!kok)return;kok.querySelectorAll('.pseg').forEach(segPill);
  if(!RM()&&sayIO)kok.querySelectorAll('.big b:not([data-say])').forEach(b=>{const t=b.textContent.trim();if(!/^\d{1,5}$/.test(t)||t==='0')return;b.dataset.say=t;b.textContent='0';sayIO.observe(b)});
  kok.querySelectorAll('[data-lv]').forEach(el=>{const k='fk_lv_'+el.dataset.lv,v=el.textContent.trim();let o=null;try{o=sessionStorage.getItem(k);sessionStorage.setItem(k,v)}catch(e){}if(o&&o!==v&&!RM()){el.classList.remove('lvflip');void el.offsetWidth;el.classList.add('lvflip')}})}
['view','panel'].forEach(id=>{const k=document.getElementById(id);if(!k)return;new MutationObserver(()=>hareketKur(k)).observe(k,{childList:true});hareketKur(k)});
document.addEventListener('click',e=>{const b=e.target.closest('.pseg [data-pt]');if(b)requestAnimationFrame(()=>segPill(b.closest('.pseg')))});
addEventListener('resize',()=>document.querySelectorAll('.pseg.hz').forEach(segPill));
document.addEventListener('load',e=>{const i=e.target;if(i.tagName==='IMG')i.classList.add('yk')},true);
/* Maçın oyuncusu: maçın sonucu ve kadrosu siteye gelince oylama 24 saat açılır. Oy yalnızca hesabı olanlardan; kapanınca yalnızca kazanan görünür.
   Kimin kime oy verdiğini yalnızca yönetici, panelde görür. */
const OAPI='/api/oy';let OYL=null,OYT=0,OYN=0,OYB=0,motmMid=null;
async function oapi(y,m='GET',b){const r=await fetch(OAPI+(y?'/'+y:''),{method:m,headers:{'content-type':'application/json',...(TOK?{authorization:'Bearer '+TOK}:{})},body:b?JSON.stringify(b):undefined});let j={};try{j=await r.json()}catch(e){}return{s:r.status,...j}}
const kalanS=b=>{if(!b)return'\u00a0';const s=b-Date.now()/1000,g=Math.round(s/86400);if(s>=345600)return DILNOW==='en'?g+' days left':g+' gün kaldı';const k=s<3600,n=k?Math.max(1,Math.round(s/60)):Math.round(s/3600);return DILNOW==='en'?n+(k?' min':n>1?' hours':' hour')+' left':n+(k?' dk':' saat')+' kaldı'},golAd=n=>DILNOW==='en'?(n>1?n+' goals':'goal'):n>1?n+' gol':'gol';
async function oyListe(z){if(!z&&OYL&&Date.now()-OYT<12e4)return OYL;try{const b=!z&&window.fkOy;window.fkOy=null;const n=++OYN,r=await(b||oapi(''));if(r.ok&&n>OYB){OYB=n;OYL=r;OYT=Date.now();lsS('fk_oyl',JSON.stringify({a:(r.acik||[]).map(x=>({mid:x.mid,bitis:x.bitis})),k:r.kazanan||{}}))}}catch(e){}return OYL}
/* Sunucunun cevabı gelene kadarki hâl: kart sonradan araya girip altındakileri itmesin diye kendi verimizden aynı boyda çizilir.
   Oylama en erken maçtan 80 dakika sonra açılır ve 24 saat sürer; başlangıçtan 25 saat 20 dakika sonrasına kadar kesin açıktır (bitiş saati bilinmediği için yazılmaz). */
function oyOn(){if(OYL)return OYL;let g={};try{g=JSON.parse(lsG('fk_oyl'))||{}}catch(e){}const n=Date.now()/1000,k=g.k||{};
  return{ok:true,giris:!!TOK,adVar:!(TOK&&UYE&&!UYE.ad),kazanan:k,acik:DATA.M.filter(m=>m.fb!=null&&!k[m.id]).map(m=>{const v=(g.a||[]).find(x=>x.mid===m.id&&x.bitis>n);if(v)return v;const b=ist(m.d,m.t).getTime()/1000;return n>b+4800&&n<b+91200&&Object.keys(oyBilgi(m.id)).length>=11?{mid:m.id,bitis:0}:null}).filter(Boolean)}}
/* maçtaki kısa özet: gol ve dakika (seçmeye yardım) */
function oyBilgi(mid){const o={};A.forEach(a=>{if(a.m===mid&&a.pl)o[a.p]={d:a.min,g:0}});DATA.G.forEach(g=>{if(g.m===mid&&g.fb&&!g.own&&g.pid&&o[g.pid])o[g.pid].g++});return o}
const oyKutu=(n,b,sec,at)=>`<button class="motc${sec?' on':''}" ${at}="${esc(n)}"${at==='data-oyver'?` aria-pressed="${!!sec}"`:''} aria-label="${esc(n)}">${avi(n,IKNO(n),'av')}<b>${esc(KAD(n)).replace('Küçükosman','Küçük\u00adosman\u00ad')}</b><small>${b?(b.g?`<i>${golAd(b.g)}</i> · `:'')+b.d+"'":''}</small></button>`;
const motSig=k=>{const T=(k||document).querySelectorAll('.motc>b');T.forEach(b=>{b.style.fontSize=b.style.whiteSpace='';let f=13;while(b.scrollWidth>b.clientWidth+.5&&f>11){f-=.5;b.style.fontSize=f+'px'}if(b.scrollWidth>b.clientWidth+.5)b.style.whiteSpace='normal'})};
async function motmKur(zorla){if(!(pg&&pg.k==='m'&&pg.kind==='m'))return;const mid=String(pg.id),m=DATA.M.find(x=>x.id===mid);if(!m||m.fb==null)return;
  const v=document.getElementById('view'),pb=v&&v.querySelector('.pb');if(!pb)return;let sc=document.getElementById('motm');
  if(sc&&sc.dataset.mid===mid&&!zorla)return;
  if(!sc){sc=document.createElement('section');sc.id='motm';sc.className='card motm';sc.hidden=true;pb.prepend(sc)}sc.dataset.mid=mid;motmMid=mid;
  if(!zorla)motmCiz(sc,mid,oyOn());const r=await oyListe(zorla);if(motmMid===mid&&sc.isConnected){motmCiz(sc,mid,r);if(sc.hidden)sc.remove()}}
function motmCiz(sc,mid,L){L=L||{};const a=(L.acik||[]).find(x=>x.mid===mid&&(!x.bitis||x.bitis*1000>Date.now())),r={acik:!!a,bitis:a&&a.bitis,benim:OYI&&OYI.mid===mid?OYI.n:a&&a.benim,giris:L.giris,adVar:L.adVar,aday:a?Object.keys(oyBilgi(mid)):[],kazanan:(L.kazanan||{})[mid]};
  const yaz=h=>{if(sc.fkh!==h){sc.fkh=h;sc.innerHTML=h}sc.hidden=false};
  if(r.acik){const sec=r.benim,B=oyBilgi(mid),gir=!r.giris?'Giriş yap ve oy ver':!r.adVar?'Kullanıcı adı seç ve oy ver':'';
    yaz(`<h2>${YILI}Maçın oyuncusu <span class="motk">${kalanS(r.bitis)}</span></h2><p class="motp">${gir?'Bu maçta en iyi oynayan kimdi? Oy vermek için giriş yap.':sec?`Oyun: <b>${esc(sec)}</b>. Oylama kapanana kadar değiştirebilirsin.`:'Bu maçta en iyi oynayan kimdi? Bir oyuncuya dokun.'}</p>${gir?`<button class="btn pri motb" data-hesap>${gir}</button>`:''}<div class="motg${gir?' kilit':''}">${r.aday.map(n=>oyKutu(n,B[n],n===sec,gir?'data-oygir':'data-oyver')).join('')}</div>`)}
  else if(r.kazanan&&r.kazanan.length){const B=oyBilgi(mid),K=r.kazanan;yaz(`<h2>${YILI}Maçın oyuncusu</h2><div class="motw">${K.map(n=>`<button class="motz" data-p="${esc(n)}">${avi(n,IKNO(n),'av')}<span><b>${esc(n)}</b><small>${[PNF(n),B[n]&&B[n].g?golAd(B[n].g):'',B[n]?B[n].d+"'":''].filter(Boolean).join(' · ')}</small></span><i aria-hidden="true">›</i></button>`).join('')}</div><p class="note motn">${K.length>1?'Oylar eşit çıktı, birlikte seçildiler.':'Site üyelerinin oylarıyla seçildi.'}</p>`)}
  else{sc.hidden=true;return}
  motSig(sc);if(location.hash==='#oyla'&&!sc.dataset.git){sc.dataset.git=1;const y=sc.getBoundingClientRect().top+scrollY-((document.querySelector('.brand')?.offsetHeight||60)+12);scrollTo({top:y,behavior:RM()?'instant':'smooth'})}}
/* ana sayfa: açık oylamalar */
async function oyKart(zorla){const e=document.getElementById('s-oy');if(!e)return;const T=Date.now();if(!DATA.M.some(m=>m.fb!=null&&T-ist(m.d,m.t).getTime()<5.5*864e5)){e.innerHTML='';return}
  if(!zorla)oyKartCiz(e,oyOn());const r=await oyListe(zorla);if(e.isConnected)oyKartCiz(e,r)}
function oyKartCiz(e,r){const L=((r&&r.acik)||[]).map(o=>({...o,m:MID[o.mid]})).filter(o=>o.m&&(!o.bitis||o.bitis*1000>Date.now())).sort((a,b)=>ist(b.m.d,b.m.t)-ist(a.m.d,a.m.t)||(a.mid<b.mid?1:-1));
  const h=L.length?`<section class="card oyk"><h2>Maçın oyuncusunu seç</h2>${L.map(({m,bitis,benim})=>{const hm=m.h?'Fenerbahçe':m.o,aw=m.h?m.o:'Fenerbahçe';return`<button class="oyks" data-oymac="${m.id}"><span class="hcat">${m.c}</span><span class="oykm">${tb(hm,'mini')}<b>${m.h?m.fb+'-'+m.op:m.op+'-'+m.fb}</b>${tb(aw,'mini')}</span><span class="oykb">${benim?`<small>Oyun</small><b>${esc(KAD(benim))}</b>`:`<small>${kalanS(bitis)}</small><b>Oy ver</b>`}</span><i aria-hidden="true">›</i></button>`}).join('')}</section>`:'';if(e.fkh!==h){e.fkh=h;e.innerHTML=h}}
/* oy ekranda hemen işaretlenir, sunucu onaylayınca kart bir kez vurur; kaydedilemezse eski hâline döner. Art arda dokunulursa yalnızca sonuncusu geçerli kalır. */
let OYI=null,OYG=false;
async function oyVer(mid,n){const ciz=vur=>{const s=document.getElementById('motm');if(!s||s.dataset.mid!==mid)return;const od=s.contains(document.activeElement);motmCiz(s,mid,oyOn());const b=s.querySelector('.motc.on');if(b&&od)b.focus({preventScroll:true});if(b&&vur)vurgu(b)};
  OYI={mid,n};ciz();if(OYG)return;OYG=true;let r,g;do{g=OYI;r=await oapi(encodeURIComponent(g.mid),'POST',{oyuncu:g.n}).catch(()=>({}))}while(OYI!==g);OYG=false;mid=g.mid;
  if(r.ok){const a=(OYL&&OYL.acik||[]).find(x=>x.mid===mid);if(a)a.benim=g.n}OYI=null;OYT=0;ciz(r.ok);
  if(r.ok){fkToast(TRE('Oyun kaydedildi','Vote saved')+': '+KAD(g.n));oyListe(1)}else if(r.s===401){tokYaz('');UYE=null;hBtn();motmKur(1);hesapAc()}else{motmKur(1);if(r.hata==='ad')hesapAc();else fkToast(r.hata==='kapali'?'Oylama kapandı.':'Oy kaydedilemedi, tekrar dener misin?')}}
const vurgu=e=>{if(!e)return;e.classList.remove('vur');e.offsetWidth;e.classList.add('vur');e.addEventListener('animationend',()=>e.classList.remove('vur'),{once:true})};
document.addEventListener('click',async e=>{const om=e.target.closest('[data-oymac]');if(om){e.preventDefault();goPage({k:'m',kind:'m',id:om.dataset.oymac});history.replaceState(history.state,'',location.pathname+location.search+'#oyla');return}
  if(e.target.closest('[data-oygir]')){e.preventDefault();e.stopPropagation();return hesapAc()}
  const b=e.target.closest('[data-oyver]');if(!b)return;e.preventDefault();e.stopPropagation();const n=b.dataset.oyver,mid=document.getElementById('motm')?.dataset.mid;if(mid)oyVer(mid,n)},true);
{const v=document.getElementById('view'),f=()=>{motmKur();const s=document.getElementById('s-oy');if(s&&!s.dataset.k){s.dataset.k=1;oyKart()}};if(v){new MutationObserver(f).observe(v,{childList:true});queueMicrotask(f)}}
sheet.addEventListener('close',()=>{if(document.getElementById('motm'))motmKur(1)});
/* ===== Telefonda alt menü (22 Aralık: ikonlu; 27 Aralık: X uygulamasındaki gibi yazısız, aşağı kaydırınca solda tek simgeye küçülür) =====
   Ana sayfanın filtreleri her sayfada altta durur; başka sayfadayken dokununca ana sayfada o bölüm açılır. Bilgisayarda üstteki çubuk kalır. */
const TRE=(tr,en)=>DILNOW==='en'?en:tr;
const evde=()=>!pg&&cat==='ALL'&&tab==='genel';
/* altK: çubuk küçük mü; altY son kaydırma yeri, altD yön değişen yer, altZ bu ana kadar kaydırma sayılmaz (sayfa kendisi kayarken) */
let altK=false,altY=0,altD=0,altAsagi=false,altZ=0,altYer='';
function altKc(v){v=!!v;const e=document.getElementById('alt');if(!e||v===altK)return;altK=v;e.classList.toggle('kc',v)}
function altKay(){const y=Math.max(0,Math.min(scrollY,(KAB||document.documentElement).scrollHeight-EBOY()));
  if(Date.now()<altZ||TI>=0){altY=altD=y;return}
  if(y!==altY){const a=y>altY;if(a!==altAsagi){altAsagi=a;altD=altY}altY=y}
  if(y<60||y>=(KAB||document.documentElement).scrollHeight-EBOY()-24)altKc(0);else if(altAsagi?y-altD>24:altD-y>10)altKc(altAsagi)}
/* simgelerdeki işaret: Sonuçlar'da henüz bakılmamış yeni sonuç sayısı, Fikstür'de bugün maç varsa nokta. fk_gor yalnızca bu cihazda durur. */
function altRoz(){const yeni=allM('ALL').filter(m=>m.fb!=null&&Date.now()-pd(m.d)<7*864e5).map(m=>String(m.id)),bg=UPS.find(u=>u.t&&BUGUNMU(u.d)&&ist(u.d,u.t)>Date.now()),h=evde()?HF:'';
  let g=null;try{g=JSON.parse(lsG('fk_gor'))}catch(e){}const ilk=!g||!Array.isArray(g.s);if(ilk)g={s:yeni,f:''};
  const once=JSON.stringify(g);if(h==='son')g.s=yeni;else if(pg&&pg.k==='m'&&yeni.includes(String(pg.id))&&!g.s.includes(String(pg.id)))g.s.push(String(pg.id));
  if(h==='fik'&&bg)g.f=bg.d;g.s=g.s.filter(x=>yeni.includes(x));if(ilk||JSON.stringify(g)!==once)lsS('fk_gor',JSON.stringify(g));
  return{son:yeni.filter(x=>!g.s.includes(x)).length,fik:bg&&g.f!==bg.d?-1:0}}
function altYaz(){const R=altRoz(),L=[...document.querySelectorAll('#alt button')],ev=evde();
  L.forEach((b,i)=>{const k=b.dataset.hf,on=ev&&k===HF,n=R[k]||0,z=b.querySelector('i');b.classList.toggle('on',on);b.classList.toggle('bu',on||(!ev&&!i));b.setAttribute('aria-pressed',on);z.hidden=!n;z.textContent=n>0?(n>9?'9+':n):'';
    b.setAttribute('aria-label',b.dataset.ad+(n>0?', '+n+' '+TRE('yeni','new'):n<0?', '+TRE('bugün maç var','match today'):''))});
  const y=[location.pathname,cat,tab].join();if(y!==altYer){altYer=y;altZ=Date.now()+500;altKc(0)}}
function altGit(k){const ev=evde();HF=k;altZ=Date.now()+1200;if(ev){const x=document.getElementById('hfx');if(x)x.dataset.f=k;document.querySelectorAll('.hfc [data-hf]').forEach(b=>{const on=b.dataset.hf===k;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)})}else{PGH=[];goHome();render()}
  altYaz();const x=document.getElementById('hfx'),y=k==='all'||!x?0:Math.max(0,x.getBoundingClientRect().top+scrollY-((document.querySelector('.brand')?.offsetHeight||60)+10));scrollTo({top:y,behavior:!ev||RM()||Math.abs(scrollY-y)>EBOY()*1.5?'instant':'smooth'})}
{const IK={all:'<path class="d" d="M4 11.2 12 4.5l8 6.7V19a1.5 1.5 0 0 1-1.5 1.5H15V15H9v5.5H5.5A1.5 1.5 0 0 1 4 19z"/>',tak:'<path class="d" d="m12 4 2.5 5.1 5.6.8-4 4 .9 5.6L12 16.9l-5 2.6.9-5.6-4-4 5.6-.8z"/>',son:'<circle class="d" cx="12" cy="12" r="8.2"/><path class="k" d="m8.6 12.2 2.3 2.3 4.5-4.8"/>',fik:'<rect class="d" x="4" y="5.5" width="16" height="14.5" rx="2.5"/><path d="M8.5 3.5v4M15.5 3.5v4"/><path class="k" d="M4.6 10.4h14.8"/>',ist:'<path class="c" d="M5 20v-7M12 20V5M19 20v-10"/>'};
  document.body.insertAdjacentHTML('beforeend',`<nav id="alt" aria-label="${TRE('Alt menü','Bottom menu')}">${[['all','Ana sayfa'],['tak',TRE('Takip','Following')],['son','Sonuçlar'],['fik','Fikstür'],['ist',TRE('İstatistik','Stats')]].map(([k,l],i)=>`<button data-hf="${k}" data-ad="${l}" style="--i:${i}" aria-label="${l}" aria-pressed="false"><span><svg viewBox="0 0 24 24" aria-hidden="true">${IK[k]}</svg><i hidden></i></span></button>`).join('')}</nav>`);
  addEventListener('scroll',altKay,{passive:true});document.getElementById('alt').addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))altKc(0)});
  /* ana ekrana eklenen uygulamada iPhone'un alt çizgisine değmesin: görünen alan o çizginin üstünde bitiyorsa az, bitmiyorsa çok boşluk */
  const yer=()=>{const app=navigator.standalone||matchMedia('(display-mode: standalone)').matches;document.documentElement.style.setProperty('--altb',app&&/iPhone/.test(navigator.userAgent)&&screen.height>=780?(screen.height-EBOY()>70?'2px':'22px'):'10px')};yer();addEventListener('resize',yer);
  const v=document.getElementById('view');if(v)new MutationObserver(altYaz).observe(v,{childList:true});setTimeout(altYaz,0)}
/* ===== Haftanın özeti, kilometre taşları, maç öncesi üç bilgi ===== */
/* hafta = pazartesi–pazar; anahtar pazartesinin tarihi (2026-12-14) */
const HPZT=d=>{const x=pd(d);x.setDate(x.getDate()-(x.getDay()+6)%7);return x},HKEY=x=>x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0'),HK=d=>HKEY(HPZT(d));
const HTAR=(k,n=0)=>{const[y,a,g]=k.split('-').map(Number);return new Date(y,a-1,g+n)};
const haftalar=()=>[...new Set(allM('ALL').filter(m=>m.fb!=null).map(m=>HK(m.d)))].sort();
const haftaAd=k=>{const a=HTAR(k),b=HTAR(k,6);return a.getMonth()===b.getMonth()?`${a.getDate()} – ${b.getDate()} ${AYK[b.getMonth()]}`:`${a.getDate()} ${AYK[a.getMonth()]} – ${b.getDate()} ${AYK[b.getMonth()]}`};
/* ana sayfada gösterilecek hafta: içinde bulunduğumuz haftada 3'ten az sonuç varsa ya da geçen haftanın 11'i hâlâ seçiliyorsa bir önceki */
function haftaSon(){const H=haftalar();if(!H.length)return'';const k=H[H.length-1],o=H[H.length-2];return o&&HTAR(k,7)>new Date()&&(haftaVeri(k).L.length<3||h11Acik(o))?o:k}
function haftaVeri(k){const L=allM('ALL').filter(m=>m.fb!=null&&HK(m.d)===k).sort((a,b)=>CATS.indexOf(a.c)-CATS.indexOf(b.c)||dk(a.d).localeCompare(dk(b.d))),W=L.filter(m=>res(m)==='W').length,D=L.filter(m=>res(m)==='D').length,G={};
  L.forEach(m=>golL(m).forEach(x=>{if(x.own)return;const o=G[x.n]=G[x.n]||{n:x.n,g:0,c:[]};o.g++;if(!o.c.includes(m.c))o.c.push(m.c)}));
  return{L,w:W,d:D,l:L.length-W-D,g:L.reduce((s,m)=>s+m.fb,0),cs:L.filter(m=>m.op===0).length,G:Object.values(G).sort((a,b)=>b.g-a.g||a.n.localeCompare(b.n,'tr'))}}
/* haftanın maç satırı: solda takım ve gün, sağda tek satır maç. Golcüler burada yazmaz, kendi bölümünde durur (kullanıcı: "çok karışık") */
const hfSatir=(m,at,et,orta)=>{const h=m.h?'Fenerbahçe':m.o,a=m.h?m.o:'Fenerbahçe';return`<button class="hfm" ${at} aria-label="${m.c} · ${et}"><span class="hfu"><span class="hcat">${m.c}</span>${m.uyl?CL(m,'cl xs'):''}<small>${GUN[pd(m.d).getDay()]} ${KT(m.d)}</small></span><span class="hfs"><span class="hfn h">${TN(h)}</span>${tb(h,'mini')}${orta}${tb(a,'mini')}<span class="hfn">${TN(a)}</span></span></button>`};
const hfAd=m=>[m.h?'Fenerbahçe':m.o,m.h?m.o:'Fenerbahçe'].map(esc);
const haftaSatir=m=>hfSatir(m,`${m.uyl?'data-u':'data-m'}="${m.id}"`,hfAd(m).join(` ${SKR(m)} `),`<b class="sc ${res(m)}">${SKR(m)}</b>`);
const haftaUp=u=>hfSatir(u,`data-up="${UPS.indexOf(u)}"`,hfAd(u).join(' – ')+' · '+esc(TT(u.d,u.t)),`<b class="tim">${esc(TT(u.d,u.t))||'–'}</b>`);
/* bilgisayarda iki sütun: "Sırada ne var?" kısa kalan sütuna gider, altta boşluk kalmaz */
/* geniş ekranda ana sayfa: sıra tablosu ve "Takımını seç", sayfayı kısaltıyorsa sağ sütunun altına geçer. Dört yerleşim ölçülür, en kısası kalır */
function anaDenge(){const sol=document.querySelector('.ana2>div'),sag=document.querySelector('.ana2 .hpair');if(!sol||!sag)return;const k=document.querySelector('.ana2 .tlf:not(.kis)'),t=document.querySelector('.ana2 .tkb,.ana2 .tks'),f=document.activeElement;
  const kur=(x,y)=>{if(k){if(x)sag.append(k);else if(k.parentElement!==sol)sol.insertBefore(k,sol.querySelector('.tlf.kis'))}if(t){if(y)sag.append(t);else if(t.parentElement!==sol)sol.append(t)}};
  if(innerWidth<1200||document.getElementById('hfx').dataset.f!=='all'){sol.classList.remove('tkd');kur(false,false)}
  else{sol.classList.remove('tkd');kur(false,false);const g=!!k&&k.offsetHeight>0;let en=1/0,s=[false,false];for(const d of g?[[false,false],[true,false],[false,true],[true,true]]:[[false,false],[false,true]]){kur(...d);sol.classList.toggle('tkd',g&&d[1]);const h=Math.max(sol.offsetHeight,sag.offsetHeight);if(h<en-4){en=h;s=d}}kur(...s);sol.classList.toggle('tkd',g&&s[1])}
  if(f&&f!==document.activeElement&&f.isConnected)f.focus({preventScroll:true})}
document.addEventListener('click',e=>{if(e.target.closest('[data-hf]'))setTimeout(anaDenge,0)});
function hfDenge(){anaDenge();const a=document.querySelector('.hfsol'),b=document.querySelector('.hfsag'),o=document.querySelector('.hfiki .o5');if(!a||!b||!o||innerWidth<1000)return;o.remove();(a.offsetHeight<=b.offsetHeight?a:b).append(o)}
addEventListener('resize',()=>{clearTimeout(hfDenge.t);hfDenge.t=setTimeout(hfDenge,150)});
/* Eksik maç: ligin oynadığı haftalardan bizim henüz oynamadıklarımız. Bay geçtiğimiz hafta eksik sayılmaz.
   Yeni tarihi belli olan ertelemeler UPS'ten; tarihi belli olmayanlar haftada oynamayan takımlardan anlaşılır */
function eksikMac(c){const T=((ST[c]||{}).r||[]).map(r=>norm(r[0])),fb=norm('Fenerbahçe'),H={};if(!T.length)return 0;
  (FORM[c]||[]).forEach(r=>{(H[r[0]]=H[r[0]]||new Set()).add(norm(r[1])).add(norm(r[2]))});
  const tek=T.length%2,yari=tek?T.length:T.length-1,biz=new Set(M.filter(m=>m.c===c&&m.fb!=null).map(m=>+m.w)),bay={},bel={};let n=0;
  Object.keys(H).map(Number).forEach(w=>{const o=H[w];if(o.size<T.length/2||biz.has(w)||o.has(fb))return;const y=Math.ceil(w/yari);
    if(UPS.some(u=>!u.uyl&&u.c===c&&+u.w===w))n++;else if(tek&&T.filter(t=>!o.has(t)).length===1)bay[y]=1;else bel[y]=(bel[y]||0)+1});
  Object.keys(bel).forEach(y=>{n+=Math.max(0,bel[y]-(tek&&!bay[y]?1:0))});return n}
/* golcüler: eşit boyda hücreler; çok atan önce, sonra takım sırası */
const haftaGol=G=>`<div class="hfgl">${[...G].sort((a,b)=>b.g-a.g||CATS.indexOf(a.c[0])-CATS.indexOf(b.c[0])||a.n.localeCompare(b.n,'tr')).map(o=>`<button data-p="${esc(o.n)}" aria-label="${esc(o.n)} · ${golAd(o.g)}">${avi(o.n,IKNO(o.n))}<span><b>${esc(KAD(o.n))}</b><small>${o.c.join(' · ')}${o.g>1?` · <i>${golAd(o.g)}</i>`:''}</small></span></button>`).join('')}</div>`;
function haftaPage(k){const H=haftalar();if(!H.length)return'';const son=haftaSon();k=H.includes(k)?k:son;const i=H.indexOf(k),V=haftaVeri(k),yeni=k===H[H.length-1]||k===son;
  const bas=Math.max(Date.now(),+HTAR(k,7)),ln=yeni?UPS.filter(u=>ist(u.d,u.t).getTime()>Date.now()&&ist(u.d,u.t).getTime()<bas+8*864e5).slice(0,8):[];
  return`<div class="pgnav"><button class="back" data-pback>← Geri</button></div>
  <section class="card hfb"><div class="hfbt"><button class="wkb" data-hafta="${i>0?H[i-1]:''}" ${i>0?'':'disabled'} aria-label="Önceki hafta">‹</button><div><h1>Haftanın özeti</h1><p>${haftaAd(k)}</p></div><button class="wkb" data-hafta="${i<H.length-1?H[i+1]:''}" ${i<H.length-1?'':'disabled'} aria-label="Sonraki hafta">›</button></div>
   <div class="big hfbg"><div><b>${V.L.length}</b><span>Maç</span></div><div><b>${V.w}</b><span>Galibiyet</span></div><div><b>${V.g}</b><span>Gol</span></div><div><b>${V.cs}</b><span>Gol yemeden</span></div></div>
   <div class="rpl"><button class="btn sm" data-gorsel="h">${IMGI}Görsel olarak paylaş</button><button class="btn sm" data-pshare>${SHRI}Paylaş</button></div></section>
  ${yeni?siraKart():''}
  <div class="hfiki"><div class="hfsol"><div class="o2"><section class="card"><h2>Sonuçlar</h2><div class="hfl">${V.L.map(haftaSatir).join('')}</div></section></div>
   <div class="o3">${V.G.length?`<section class="card"><h2>Haftanın golcüleri</h2>${haftaGol(V.G)}</section>`:''}</div>
   <div class="o5">${ln.length?`<section class="card"><h2>Sırada ne var?</h2><div class="hfl">${ln.map(haftaUp).join('')}</div></section>`:''}</div></div>
   <div class="hfsag"><div class="o1"><div id="h11" data-h="${k}"></div></div>
   <div class="o4"><div id="hone" data-h="${k}">${haftaOne(k)}</div></div></div></div>
  `}
/* haftanın öne çıkanları: maçın oyuncuları (oylama) + o hafta ulaşılan kilometre taşları */
function haftaOne(k){const V=haftaVeri(k),R=[],K=(OYL&&OYL.kazanan)||{};
  V.L.forEach(m=>(K[m.id]||[]).forEach(n=>R.push({n,i:'yildiz',t:TRE('Maçın oyuncusu seçildi','Player of the match'),m,s:9})));
  const N=new Set();V.L.forEach(m=>(m.uyl?UA:A).forEach(a=>{if(a.m===m.id&&a.pl)N.add(a.p)}));
  N.forEach(n=>kmTas(n).forEach(x=>{if(HK(x.m.d)===k)R.push({n,...x})}));
  R.sort((a,b)=>b.s-a.s||a.n.localeCompare(b.n,'tr'));if(!R.length)return'';
  return`<section class="card"><h2>Haftanın öne çıkanları</h2><div class="kml">${R.slice(0,8).map(x=>`<button class="kmr" data-p="${esc(x.n)}" data-i="${x.i}">${avi(x.n,IKNO(x.n))}<span><b>${esc(x.n)}</b><small>${esc(x.t)} · ${x.m.c}</small></span>${CIZ(x.i)}</button>`).join('')}</div></section>`}
/* Kilometre taşları: bu sezonun lig ve UEFA maçlarından (tarih sırasıyla). s: önem */
function kmTas(n){const L=[...A.filter(a=>a.p===n&&a.pl).map(a=>({m:MID[a.m],a,u:0})),...UA.filter(a=>a.p===n&&a.pl).map(a=>({m:UM.find(x=>x.id===a.m),a,u:1}))].filter(x=>x.m&&x.m.fb!=null).sort((x,y)=>dk(x.m.d).localeCompare(dk(y.m.d))),R=[];
  let mac=0,gol=0,dak=0,cs=0,ust=0,av=0;
  L.forEach(({m,a,u})=>{const ek=(i,t,s,k)=>R.push({i,t,s,m,k}),g=(u?UG:DATA.G).filter(x=>x.m===m.id&&x.pid===n&&!x.own).length,sv=u?19:+m.c.slice(1),g0=gol,d0=dak;mac++;gol+=g;dak+=+a.min||0;
    if(u&&!av){av=1;ek('avrupa',TRE("UEFA Gençlik Ligi'nde ilk maç",'First UEFA Youth League match'),7,1)}else if(!u&&ust&&sv>ust)ek('yukari',TRE(`U${sv} takımında ilk maç`,`First match for the U${sv}s`),7,1);
    ust=Math.max(ust,sv);
    if([10,25,50,75,100].includes(mac))ek('forma',TRE(`Sezonun ${mac}. maçı`,`${mac} matches this season`),4);
    [1,5,10,15,20,25,30].forEach(t=>{if(g0<t&&gol>=t)ek('top',t===1?TRE('Sezonun ilk golü','First goal of the season'):TRE(`Sezonun ${t}. golü`,`${t} goals this season`),t===1?5:6,t===1)});
    if(g>=3)ek('uclu',TRE(`Bir maçta ${g} gol`,`${g} goals in one match`),8);
    [1000,2000,3000].forEach(t=>{if(d0<t&&dak>=t)ek('saat',TRE(`${t/1000}.000 dakika`,`${t/1000},000 minutes`),4)});
    if(POS[n]==='KL'&&a.xi&&!a.out&&m.op===0){cs++;if([1,5,10,15].includes(cs))ek('eldiven',cs===1?TRE('Sezonda gol yemediği ilk maç','First clean sheet of the season'):TRE(`Gol yemediği ${cs}. maç`,`${cs} clean sheets`),5)}});
  return R}
/* kariyer yoluna eklenecekler: taşlar + maçın oyuncusu + haftanın 11'i */
function kmYol(n){const R=kmTas(n).filter(x=>!x.k).map(x=>[x.m.d,x.i,x.t,`${esc(x.m.o)} ${SKT(x.m)}${x.m.h?'':TRE(' (dep.)',' (away)')} · ${x.m.c}`]),K=Object.entries((OYL&&OYL.kazanan)||{}).filter(([m,L])=>L.includes(n)&&MID[m]).map(([m])=>MID[m]),W=Object.entries((OYL&&OYL.onbir)||{}).filter(([h,L])=>h!==H11Y1&&L.includes(n)).map(([h])=>h).sort(),b=[];if(OYL&&OYL.onbir&&(OYL.onbir[H11Y1]||[]).includes(n))R.push(['17.01.2027','',TRE("İlk yarının en iyi 11'ine seçildi",'Picked in the team of the first half'),TRE('2026-27 sezonu','2026-27 season')]);
  if(K.length>3)b.push(TRE(`${K.length} kez maçın oyuncusu`,`Player of the match ${K.length} times`));else K.forEach(m=>R.push([m.d,'',TRE('Maçın oyuncusu seçildi','Player of the match'),`${esc(m.o)} ${SKT(m)}${m.h?'':TRE(' (dep.)',' (away)')} · ${m.c}`]));
  if(W.length>3)b.push(TRE(`${W.length} kez haftanın 11'inde`,`In the team of the week ${W.length} times`));else W.forEach(h=>{const x=HTAR(h,6);R.push([String(x.getDate()).padStart(2,'0')+'.'+String(x.getMonth()+1).padStart(2,'0')+'.'+x.getFullYear(),'',TRE("Haftanın 11'ine seçildi",'Picked in the team of the week'),haftaAd(h)])});
  return{R,b:b.join(' &nbsp;·&nbsp; ')}}
/* Maç öncesi üç bilgi: bizim verimizden kendiliğinden çıkan, en çok anlatan üç cümle */
const IYEL=n=>n+"'"+({1:'ini',2:'sini',3:'ünü',4:'ünü',5:'ini',6:'sını',7:'sini',8:'ini',9:'unu',0:'unu'})[n%10];
function ucBilgi(u){const c=u.c,L=[],ek=(s,k,i,tr,en)=>L.push({s,k,i,t:TRE(tr,en)}),F=allM(c).filter(m=>m.fb!=null&&!!m.uyl===!!u.uyl),O=oppForm(c,u.uyl,u.o),say=(X,r)=>X.filter(x=>x===r).length,o=u.o;
  const ev=F.filter(m=>norm(m.o)===norm(o)).pop();if(ev&&res(ev)!=='L')ek(95,'ilk','tekrar',res(ev)==='W'?`${o} ile ligdeki ilk maçı ${ev.fb}-${ev.op} kazandık.`:`Ligdeki ilk maç ${ev.fb}-${ev.op} berabere bitti.`,res(ev)==='W'?`We beat ${o} ${ev.fb}-${ev.op} in the first league match.`:`The first league match ended ${ev.fb}-${ev.op}.`);
  const {T,fb,op}=stRow(u);if(fb&&op&&fb.i>0){const y=T[fb.i-1],p=fb.r[7]+3;if(p>=y[7])ek(90,'puan','basamak',p>y[7]?`Kazanırsak ${p} puan olur, ${y[0]} geride kalır.`:`Kazanırsak ${p} puan olur, ${y[0]} ile eşitleniriz.`,p>y[7]?`A win takes us to ${p} points, above ${y[0]}.`:`A win takes us level with ${y[0]} on ${p} points.`)}
  if(fb&&fb.i===0&&T[1])ek(88,'puan','madalya',`${c} grubunda lideriz: ${fb.r[7]} puan.`,`The ${c}s lead the group with ${fb.r[7]} points.`);
  let ys=0,gs=0;for(const m of [...F].reverse()){if(res(m)==='L')break;ys++}for(const m of [...F].reverse()){if(res(m)!=='W')break;gs++}
  if(gs>=3)ek(80+gs,'seri','alev',`${c} son ${gs} maçını kazandı.`,`The ${c}s have won their last ${gs} matches.`);else if(ys>=3)ek(70+ys,'seri','alev',ys===F.length?`${c} bu sezon ligde hiç yenilmedi (${ys} maç).`:`${c} ${ys} maçtır yenilmiyor.`,ys===F.length?`The ${c}s are unbeaten in the league this season (${ys} matches).`:`The ${c}s are unbeaten in ${ys} matches.`);
  if(O.length>=4){const R=O.map(x=>x.r),w=say(R,'W'),d=say(R,'D'),n=O.length;if(!w)ek(78,'rakip','arma',`${o} son ${n} maçında galibiyet alamadı.`,`${o} are without a win in their last ${n} matches.`);else if(w>=4)ek(76,'rakip','arma',`${o} formda: son ${n} maçının ${IYEL(w)} kazandı.`,`${o} are in form with ${w} wins from their last ${n}.`);else ek(45,'rakip','arma',`${o} son ${n} maçta ${w} galibiyet, ${d} beraberlik aldı.`,`${o} have ${w} wins and ${d} draws from their last ${n}.`)}
  const son3=F.slice(-3).map(m=>m.id),G={};(u.uyl?UG:DATA.G).forEach(g=>{if(son3.includes(g.m)&&g.pid&&!g.own&&(u.uyl||g.fb))G[g.pid]=(G[g.pid]||0)+1});const gb=Object.entries(G).sort((a,b)=>b[1]-a[1])[0];
  if(gb&&gb[1]>=2)ek(74+gb[1]*2,'golcu','top',`${gb[0]} son ${son3.length} maçta ${gb[1]} gol attı.`,`${gb[0]} has ${gb[1]} goals in the last ${son3.length} matches.`);else{const p=players(c,u.uyl?'uyl':undefined).filter(x=>x.g>0).sort((a,b)=>b.g-a.g)[0];if(p&&p.g>1)ek(50,'golcu','top',`Takımın en golcüsü ${p.n}: ${p.g} gol.`,`Top scorer: ${p.n} with ${p.g} goals.`)}
  const S=F.filter(m=>m.h===u.h),sw=S.filter(m=>res(m)==='W').length,sl=S.filter(m=>res(m)==='L').length;
  if(S.length>=3&&!sl)ek(72,'saha',u.h?'stat':'otobus',`${u.h?'İç sahada':'Deplasmanda'} bu sezon yenilmedik (${S.length} maç).`,`Unbeaten ${u.h?'at home':'away'} this season (${S.length} matches).`);else if(S.length>=4&&sw/S.length>=.6)ek(60,'saha',u.h?'stat':'otobus',`${u.h?'İç sahada':'Deplasmanda'} ${S.length} maçın ${IYEL(sw)} kazandık.`,`We have won ${sw} of ${S.length} matches ${u.h?'at home':'away'}.`);
  const V=allM('ALL').filter(m=>m.fb!=null&&norm(m.o)===norm(o)&&m.c!==c),vw=V.filter(m=>res(m)==='W').length;if(V.length>=2&&vw>=V.length/2)ek(66,'akademi','ikiarma',vw===V.length?`Akademimiz bu sezon ${o} ile ${V.length} maç yaptı, hepsini kazandı.`:`Akademimiz bu sezon ${o} ile ${V.length} maç yaptı, ${IYEL(vw)} kazandı.`,`Our academy has won ${vw} of ${V.length} matches against ${o} this season.`);
  if(op&&op.r[1]){const y=op.r[6]/op.r[1];if(y>=1.8)ek(58,'savunma','kale',`${o} maç başına ${y.toFixed(1).replace('.',',')} gol yiyor.`,`${o} concede ${y.toFixed(1)} goals per match.`)}
  const K=new Set();return L.sort((a,b)=>b.s-a.s).filter(x=>!K.has(x.k)&&K.add(x.k)).slice(0,3)}
function ucKart(u){if(u.uz||CNB(u)||(u.t?ist(u.d,u.t).getTime()+9e5:macSon(u))<Date.now())return'';const L=ucBilgi(u);return L.length<2?'':`<section class="card uck"><h2>Maç öncesi üç bilgi</h2>${L.map(x=>`<p>${CIZ(x.i,36)}<span>${esc(x.t)}</span></p>`).join('')}</section>`}
/* küçük tablo: etiketler solda bir kez, her takım bir sütun (sütunun tamamı düğme) */
const siraKart=(git='go')=>{const S=CATS.map(c=>{const R=(ST[c]||{}).r||[],j=R.findIndex(r=>r[0]==='Fenerbahçe');return j<0?null:{c,j,r:R[j],ek:eksikMac(c)}}).filter(Boolean),E=S.filter(x=>x.ek);
  return`<section class="card"><h2>Takımlarımızın sırası</h2><div class="hfp" style="--n:${S.length}"><span class="hfet" aria-hidden="true"><i></i><i>${TRE('Sıra','Pos')}</i><i>${TRE('Puan','Pts')}</i><i>${TRE('Maç','Played')}</i></span>${S.map(({c,j,r,ek})=>`<button data-${git}="${c}" aria-label="${c} · ${j+1}. · ${r[7]} ${TRE('puan','points')} · ${r[1]} ${TRE('maç','played')}${ek?' · '+TRE(ek+' eksik maç',ek+' in hand'):''}"><b class="k">${c}</b><b class="s">${j+1}.</b><b>${r[7]}</b><b class="m">${r[1]}</b></button>`).join('')}</div>${E.length?`<p class="hfek">${E.map(({c,ek})=>TRE(`${c}'${{U19:'un',U17:'nin',U16:'nın',U15:'in',U14:'ün'}[c]} ${ek===1?'bir':ek} maçı eksik.`,`${c} have ${ek===1?'a match':ek+' matches'} in hand.`)).join(' ')}</p>`:''}</section>`};
function haftaKart(){const k=haftaSon();if(!k)return'';const V=haftaVeri(k),n=V.L.length;return`<button class="card hfkart" data-hafta="${k}" data-g="son"><span class="hku"><b>Haftanın özeti</b><small>${haftaAd(k)}</small>${OKI}</span><span class="hkn">${[[n,TRE('maç',n===1?'match':'matches')],[V.w,TRE('galibiyet',V.w===1?'win':'wins')],[V.g,TRE('gol',V.g===1?'goal':'goals')]].map(([a,b])=>`<span><b>${a}</b><small>${b}</small></span>`).join('')}</span></button>`}
/* ana sayfadaki Haftanın 11'i: seçim açıkken boş formalar hemen görünür, kapanınca en çok seçilen 11 gelir */
const h11Kart=()=>{const k=Date.now()<H11YS?H11Y1:haftaSon();return k?`<div id="h11" data-h="${k}" data-g="son">${h11Acik(k)&&k>='2026-12-14'?h11Html(k,null):''}</div>`:''};
document.addEventListener('click',e=>{const h=e.target.closest('[data-hafta]');if(h&&!h.disabled){e.preventDefault();const k=h.dataset.hafta;if(pg&&pg.k==='h'){pg={k:'h',w:k};if(ROUTED)history.replaceState(history.state,'','/hafta/'+k+'/');const y=scrollY;render();setTimeout(()=>scrollTo(0,Math.min(y,EBOY()*.3)),0);return}return goPage({k:'h',w:k})}
  const t=e.target.closest('[data-kmac]');if(t){t.previousElementSibling.querySelectorAll('.more').forEach(x=>x.classList.remove('more'));t.remove()}});
/* oylama sonuçları sonradan gelir: ilgili kartları tazele */
function oyTaze(){const v=document.getElementById('view');if(!v)return;hfDenge();const h=document.getElementById('hone'),p=document.getElementById('kmk');if((!h&&!p)||(h||p).dataset.oy)return;(h||p).dataset.oy=1;
  oyListe().then(r=>{if(!r||!(Object.keys(r.kazanan||{}).length+Object.keys(r.onbir||{}).length))return;const h2=document.getElementById('hone'),p2=document.getElementById('kmk');if(h2){h2.innerHTML=haftaOne(h2.dataset.h);hfDenge()}if(p2&&pg&&pg.k==='p')p2.innerHTML=careerHTML(pg.n)})}
{const v=document.getElementById('view');if(v){new MutationObserver(oyTaze).observe(v,{childList:true});setTimeout(oyTaze,0)}}
/* paylaşım görselleri: ortak parçalar */
const gArma=n=>n==='Fenerbahçe'?loadImg('logos/fb-b.webp'):LOGO[n]?loadImg('logos/'+LOGO[n]+'.webp'):Promise.resolve(null),
 gKoy=(g,im,n,x,y,b)=>{if(im){const s=b/Math.max(im.width,im.height);g.drawImage(im,x-im.width*s/2,y-im.height*s/2,im.width*s,im.height*s)}else{g.save();g.beginPath();g.arc(x,y,b/2,0,7);g.fillStyle='#8d98cf';g.fill();g.fillStyle='#fff';g.textAlign='center';g.font=`800 ${Math.round(b*.34)}px Inter`;g.fillText(ini(n),x,y+2);g.restore()}},
 gYuz=(g,im,n,x,y,b)=>{g.save();g.beginPath();g.arc(x,y,b/2,0,7);g.closePath();g.fillStyle='#0a1248';g.fill();g.clip();if(im)g.drawImage(im,x-b/2,y-b/2,b,b);else{g.fillStyle='#FDB91E';g.textAlign='center';g.font=`900 ${Math.round(b*.38)}px Inter`;g.fillText(IKNO(n)||ini(n),x,y+2)}g.restore()},
 gYaz=(g,t,x,y,f,r,h='left',max=0)=>{g.fillStyle=r;g.textAlign=h;g.font=f;if(max){const m=f.match(/^(\d+) ([\d.]+)px (.+)$/);let b=Math.round(m[2]);while(g.measureText(t).width>max&&b>16)g.font=`${m[1]} ${--b}px ${m[3]}`}g.fillText(t,x,y)},
 gBol=(g,t,max)=>{const S=[];let k='';for(const w of t.split(' ')){const z=k?k+' '+w:w;if(k&&g.measureText(z).width>max){S.push(k);k=w}else k=z}S.push(k);return S},
 gMarka=async(g,x,y,b,r,orta)=>{const fk=await loadImg('logos/fk.webp'),w=fk?fk.width*b*1.2/fk.height:0;g.font=`900 ${b}px Inter`;const t=g.measureText('Maç Merkezi').width,x0=orta?x-(w+b*.35+t)/2:x;if(fk)g.drawImage(fk,x0,y-b*.62,w,b*1.2);gYaz(g,'Maç Merkezi',x0+w+b*.35,y,`900 ${b}px Inter`,r)},
 /* çubuklu forma: düz lacivert üstünde bir ton açık çubuklar */
 gCubuk=g=>{g.fillStyle='#0a1248';g.fillRect(0,0,1080,1920);g.fillStyle='#111d64';for(let i=0;i<5;i++)g.fillRect(108+i*216,0,108,1920)};
/* maç bileti: üstte maç, altta kopan koçan. Koçandaki çizgiler maçın dakikaları, kalın olanlar goller */
async function gorselBilet(g,m){const X=78,W=924,Y=112,K=1022,S=1742,o=X+66,sag=X+W-66,H=m.h?'Fenerbahçe':m.o,AW=m.h?m.o:'Fenerbahçe',dt=pd(m.d),v=m.fb==null?CNB(m):null,L='#0a1248',ik='#3c4785';
  gCubuk(g);g.save();g.shadowColor='rgba(2,5,28,.55)';g.shadowBlur=60;g.shadowOffsetY=18;
  const yol=()=>{const r=48,c=40;g.beginPath();g.moveTo(X+r,Y);g.arcTo(X+W,Y,X+W,Y+r,r);g.lineTo(X+W,K-c);g.arc(X+W,K,c,-Math.PI/2,Math.PI/2,true);g.lineTo(X+W,S-r);g.arcTo(X+W,S,X+W-r,S,r);g.lineTo(X+r,S);g.arcTo(X,S,X,S-r,r);g.lineTo(X,K+c);g.arc(X,K,c,Math.PI/2,-Math.PI/2,true);g.lineTo(X,Y+r);g.arcTo(X,Y,X+r,Y,r);g.closePath()};
  yol();g.fillStyle='#fff';g.fill();g.restore();g.save();yol();g.clip();g.fillStyle='#FDB91E';g.fillRect(X,K,W,S-K);
  for(let i=0;i*42<W;i++){g.fillStyle=i%2?'#FDB91E':L;g.fillRect(X+i*42,Y,42,34)}g.restore();
  g.fillStyle=L;for(let x=X+62;x<X+W-50;x+=24){g.beginPath();g.arc(x,K,5,0,7);g.fill()}
  await gMarka(g,o,232,46,L);gYaz(g,m.uyl?'U19':m.c,sag,236,'900 96px FKSayi, Inter',L,'right');
  g.fillStyle='#d5dbf2';g.fillRect(o,306,sag-o,3);gYaz(g,(m.uyl?TRE('UEFA Gençlik Ligi','UEFA Youth League'):LIG[m.c].split(' · ')[0])+(m.w?TRE(`, ${m.w}. hafta`,`, week ${m.w}`):''),o,354,'700 36px Inter',L,'left',sag-o);
  const [lh,la]=await Promise.all([gArma(H),gArma(AW)]),x1=X+228,x2=X+W-228;[[lh,H,x1],[la,AW,x2]].forEach(([im,n,x])=>{gKoy(g,im,n,x,522,218);gYaz(g,n,x,684,'800 46px Inter',L,'center',400)});
  g.fillStyle='#d5dbf2';g.fillRect(o,752,sag-o,3);const et=(t,d,x,h)=>{gYaz(g,t,x,794,'600 29px Inter',ik,h);gYaz(g,d,x,840,'800 40px Inter',L,h)};
  et(TRE('Gün','Date'),TRE(`${dt.getDate()} ${AYK[dt.getMonth()]} ${GUNU[dt.getDay()]}`,`${GUNU[dt.getDay()]}, ${dt.getDate()} ${AYK[dt.getMonth()]}`),o,'left');if(m.t&&(m.fb!=null||v))et(TRE('Saat','Time'),TT(m.d,m.t),sag,'right');
  if(m.v){gYaz(g,TRE('Saha','Venue'),o,908,'600 29px Inter',ik);g.font='700 33px Inter';const B=gBol(g,m.v,sag-o);B.slice(0,2).forEach((t,i)=>gYaz(g,t,o,950+i*42,'700 33px Inter',L))}
  /* koçan */
  const oyn=m.fb!=null||v,hs=v?(m.h?v.s[0]:v.s[1]):m.h?m.fb:m.op,as=v?(m.h?v.s[1]:v.s[0]):m.h?m.op:m.fb,sure=(m.c==='U14'||m.c==='U15')&&!m.uyl?80:90;
  let G=[],R=[];if(m.fb!=null){if(m.uyl){const q=(UYL.M.find(x=>x.id===m.id)||{g:[]}).g;G=q.filter(x=>x[2]).map(x=>({d:x[0],m:String(x[0]),p:x[1],a:/^asist: /.test(x[3]||'')?x[3].slice(7):''}));R=q.filter(x=>!x[2]).map(x=>x[0])}
    else{const q=DATA.G.filter(x=>x.m===m.id);G=q.filter(x=>x.fb).map(x=>({d:x.n,m:x.mi||'',p:x.own?'':x.pid||x.p,a:x.as||''}));R=q.filter(x=>!x.fb).map(x=>x.n)}G.sort((a,b)=>(a.d||0)-(b.d||0))}
  /* rakamlar yazı tipinin boşluğuna göre değil, göründüğü yere göre ortalanır */
  const rkm=(t,x,y,b)=>{g.font=`900 ${b}px FKSayi, Inter`;const q=g.measureText(t);gYaz(g,t,x,y+(q.actualBoundingBoxAscent-q.actualBoundingBoxDescent)/2,g.font,L,'center')};
  if(oyn){const y=G.length?1188:1300,b=G.length?290:400;rkm(String(hs),x1,y,b);rkm(String(as),x2,y,b);rr(g,540-38,y-12,76,24,8);g.fillStyle=L;g.fill();
    if(v)gYaz(g,v.ms?TRE('Maç sonu','Full time'):TRE('Maç sürüyor','Live'),540,y+270,'800 44px Inter',L,'center')}
  else if(m.uz)gYaz(g,TRE('Tarih değişebilir','Date may change'),540,1250,'800 70px Inter',L,'center',sag-o);
  else{if(m.t)rkm(TT(m.d,m.t),540,1240,/^\d+:\d+$/.test(TT(m.d,m.t))?330:170);else gYaz(g,TRE('Saat belli değil','Time not set'),540,1250,'800 70px Inter',L,'center',sag-o);if(m.t)gYaz(g,TZM==='yerel'?TRE(TZAD+' saati',TZAD+' time'):TRE('Türkiye saati','Turkish time'),540,1424,'600 34px Inter',L,'center');
    const yy=typeof YAYB==='function'?YAYB(m.d,m.o):null;if(yy)gYaz(g,TRE('Canlı yayın: ','Live on ')+yy.k,540,1496,'800 40px Inter',L,'center',sag-o)}
  if(G.length){let T=G.map(x=>({m:x.m?x.m+"'":'',p:x.p,a:x.a}));if(T.length>5){const by={};G.forEach(x=>{const k=x.p||'';(by[k]=by[k]||[]).push(x.m)});T=Object.entries(by).map(([p,q])=>({m:q.map(z=>z&&z+"'").join(' '),p,a:'',n:1}))}
    const cok=T.length>5,st=cok?Math.ceil(T.length/2):T.length,h=Math.min(90,290/st),f=Math.min(76,h-8),y0=1336+(290-h*st)/2+h/2,ad=p=>p||TRE('Rakip, kendi kalesine','Own goal'),im=await Promise.all(T.map(x=>x.p?fotoIm(x.p):null)),top=await loadImg('img/ball.webp');
    T.forEach((x,i)=>{const kol=cok?Math.floor(i/st):0,x0=o+kol*404,y=y0+(i%st)*h,yz=xx=>x.p?gYuz(g,im[i],x.p,xx,y,f):top&&g.drawImage(top,xx-f*.4,y-f*.4,f*.8,f*.8);
      if(cok){yz(x0+f/2);gYaz(g,x.p?KAD(x.p):ad(''),x0+f+14,y-15,'800 28px Inter',L,'left',300);gYaz(g,x.m,x0+f+14,y+17,'700 26px Inter',ik,'left',300);return}
      const mw=x.n?0:96;if(mw)gYaz(g,x.m,x0,y+2,`900 ${Math.min(50,h*.62)}px FKSayi, Inter`,L);yz(x0+mw+f/2);const nx=x0+mw+f+22;
      if(x.n){gYaz(g,ad(x.p),nx,y,`800 ${Math.min(38,h*.58)}px Inter`,L,'left',sag-nx-200);gYaz(g,x.m,sag,y,`800 ${Math.min(34,h*.52)}px Inter`,L,'right',190)}
      else if(x.a&&h>70){gYaz(g,ad(x.p),nx,y-15,'800 38px Inter',L,'left',sag-nx);gYaz(g,TRE('asist ','assist ')+x.a,nx,y+23,'600 27px Inter',ik,'left',sag-nx)}
      else gYaz(g,ad(x.p),nx,y,`800 ${Math.min(40,h*.56)}px Inter`,L,'left',sag-nx)})}
  /* dakikalar: devre arasında küçük bir boşluk */
  const ya=sure/2,ad=(sag-o-24)/sure,gx=q=>{q=Math.max(1,Math.min(sure,q));return o+(q-1)*ad+(q>ya?24:0)},yb=1698;for(let q=1;q<=sure;q++){g.fillStyle='rgba(10,18,72,.42)';g.fillRect(gx(q)+ad/2-1.5,yb-22,3,22)}
  R.filter(Boolean).forEach(q=>{g.fillStyle='#fff';g.fillRect(gx(q)+ad/2-4,yb-34,8,34)});G.forEach(x=>{if(x.d){g.fillStyle=L;g.fillRect(gx(x.d)+ad/2-5,yb-50,10,50)}});
  gYaz(g,'fkmac.com',540,1822,'700 36px Inter','#dfe5ff','center');return m.c+'-'+m.o}
/* story görseli: haftanın özeti. Sayılar, sonuçlar, en çok gol atanlar */
async function gorselHafta(g,k){const V=haftaVeri(k);if(!V.L.length)return'';const L=V.L.slice(0,12),n=L.length,RC={W:'#4cd08a',D:'#dfe5ff',L:'#ff8a8a'};
  gKoy(g,await gArma('Fenerbahçe'),'Fenerbahçe',138,172,132);await gMarka(g,540,142,46,'#fff',1);
  const bs=TRE('Haftanın özeti','Week in review'),ta=haftaAd(k).replace(' – ','–');g.font='800 84px Inter';const w1=g.measureText(bs).width;g.font='500 44px Inter';const w2=g.measureText(ta).width,sg=w1+28+w2>660?1:0;
  if(sg){gYaz(g,bs,540,246,'800 78px Inter','#fff','center',640);gYaz(g,ta,540,316,'500 42px Inter','#dfe5ff','center')}else{gYaz(g,bs,540-(w1+28+w2)/2,262,'800 84px Inter','#fff');gYaz(g,ta,540+(w1+28+w2)/2,270,'500 44px Inter','#dfe5ff','right')}
  [[n,TRE('maç',n===1?'match':'matches')],[V.w,TRE('galibiyet',V.w===1?'win':'wins')],[V.g,TRE('gol',V.g===1?'goal':'goals')]].forEach(([v,t],i)=>{const x=228+i*312;if(i){g.fillStyle='rgba(255,255,255,.22)';g.fillRect(x-157,372,3,186)}gYaz(g,String(v),x,436,'900 140px FKSayi, Inter','#FDB91E','center');gYaz(g,t,x,534,'600 44px Inter','#fff','center')});
  /* aynı gol sayısındakiler birlikte girer; beşten fazlaysa fotoğraf yerine adları yazar */
  const P=[],yaz=[];for(const s of [...new Set(V.G.map(o=>o.g))]){const X=V.G.filter(o=>o.g===s);if(P.length+X.length>5){if(!P.length)yaz.push(...X);break}P.push(...X);if(P.length>=3)break}
  const son=V.G.length?1376:1700,y0=602,h=Math.min(V.G.length?120:140,(son-y0)/n),im={};await Promise.all([...new Set(L.map(m=>m.o))].map(async o=>{im[o]=await gArma(o)}));const y1=y0+(son-y0-h*n)/2;
  L.forEach((m,i)=>{const y=y1+i*h+h/2;g.fillStyle='rgba(255,255,255,.16)';if(i)g.fillRect(72,y-h/2,936,2);const f=Math.min(50,h*.44);gYaz(g,m.uyl?'UYL':m.c,72,y+1,`700 ${Math.round(f*.86)}px Inter`,'#dfe5ff');gKoy(g,im[m.o],m.o,236,y,Math.min(76,h*.7));gYaz(g,m.o,296,y+1,`700 ${Math.round(f)}px Inter`,'#fff','left',500);gYaz(g,SKT(m),1008,y+2,`900 ${Math.round(Math.min(80,h*.72))}px FKSayi, Inter`,RC[res(m)],'right')});
  if(P.length){const e=Math.min(312,936/P.length),b=P.length>3?150:180,F=await Promise.all(P.map(o=>fotoIm(o.n)));P.forEach((o,i)=>{const x=540+(i-(P.length-1)/2)*e,sy=o.n.split(' ').pop();gYuz(g,F[i],o.n,x,1496,b);gYaz(g,sy,x,1626,'700 40px Inter','#fff','center',e-16);gYaz(g,o.g+' '+TRE('gol',o.g===1?'goal':'goals'),x,1676,'700 38px Inter','#FDB91E','center')})}
  else if(yaz.length){gYaz(g,TRE('Birer gol atanlar','One goal each'),540,1450,'700 40px Inter','#FDB91E','center');g.font='600 36px Inter';gBol(g,yaz.map(o=>KAD(o.n).replace(/ /g,'\u00a0')).join(', '),900).slice(0,4).forEach((t,i)=>gYaz(g,t,540,1514+i*52,'600 36px Inter','#fff','center'))}
  gYaz(g,'fkmac.com/hafta',540,1822,'700 36px Inter','#dfe5ff','center');return'hafta-'+k}
/* ===== Haftanın 11'i: üyeler o hafta oynayanlardan 4-3-3 kurar, en çok seçilenler haftanın 11'i olur ===== */
const H11K=[['KL',1,'Kaleci'],['DF',4,'Defans'],['OS',3,'Orta saha'],['FV',3,'Forvet']],
  /* yerlerin adı, ekranda soldan sağa (kaleci üstte olduğu için sağ taraf solda) */
  H11Y={KL:[TRE('Kaleci','Goalkeeper')],DF:[TRE('Sağ bek','Right back'),TRE('Stoper','Centre back'),TRE('Stoper','Centre back'),TRE('Sol bek','Left back')],OS:Array(3).fill(TRE('Orta saha','Midfielder')),FV:[TRE('Sağ kanat','Right wing'),TRE('Forvet','Striker'),TRE('Sol kanat','Left wing')]},
  h11Dol=v=>Object.fromEntries(H11K.map(([k,n])=>[k,Array.from({length:n},(_,i)=>(v&&v[k]||[])[i]||'')])),
  h11Bos=v=>{for(const[k,n]of H11K)for(let i=0;i<n;i++)if(!v[k][i])return[k,i];return null};
/* İlk yarının 11'i: aynı kart, hafta yerine H11Y1 anahtarı. Sunucudaki karşılığı functions/_ortak.js (YARI, yariMac, haftaAra). Sonuç H11YS'ye kadar ana sayfada kalır */
const H11Y1='ilkyari-2026',H11YS=Date.UTC(2027,0,24,17),h11YM=m=>+m.w>0&&+m.w<=(m.c==='U19'?17:15),h11Ara=k=>k>='2026-12-28'&&k<='2027-01-11',h11Ad=k=>k===H11Y1?"İlk yarının en iyi 11'i":"Haftanın 11'i";
const h11Zaman=k=>{if(k===H11Y1)return[Date.UTC(2026,11,30),Date.UTC(2027,0,17,17)];if(h11Ara(k))return[Infinity,Infinity];const[y,a,g]=k.split('-').map(Number);return[Date.UTC(y,a-1,g+6,17),Date.UTC(y,a-1,g+9,18)]},h11Acik=k=>{const[a,b]=h11Zaman(k),t=Date.now();return t>=a&&t<b};
let H11={},H11T=null;
async function h11Api(k,m='GET',b){const r=await fetch('/api/h11/'+k,{method:m,cache:'no-store',headers:{'content-type':'application/json',...(TOK?{authorization:'Bearer '+TOK}:{})},body:b?JSON.stringify(b):undefined});let j={};try{j=await r.json()}catch(e){}return{s:r.status,...j}}
const h11Tam=v=>!!v&&H11K.every(([k,n])=>(v[k]||[]).filter(Boolean).length===n),h11Say=v=>H11K.reduce((s,[k])=>s+((v&&v[k])||[]).filter(Boolean).length,0);
const h11Oku=k=>{try{const x=JSON.parse(localStorage.getItem('fk_h11')||'null');return x&&x.h===k&&x.v?x.v:null}catch(e){return null}},h11Yaz=(k,v)=>{try{v?localStorage.setItem('fk_h11',JSON.stringify({h:k,v})):localStorage.removeItem('fk_h11')}catch(e){}};
const h11Ok=k=>{try{localStorage.setItem('fk_h11ok',k)}catch(e){}},h11Oldu=k=>{try{return localStorage.getItem('fk_h11ok')===k}catch(e){return false}};
/* o haftaki kısa bilgi: takım(lar), dakika, gol */
function h11Bilgi(k){const S=new Set(M.filter(m=>m.fb!=null&&(k===H11Y1?h11YM(m):HK(m.d)===k)).map(m=>m.id)),o={};A.forEach(a=>{if(!S.has(a.m)||!a.pl)return;const x=o[a.p]=o[a.p]||{d:0,g:0,c:[],k:{}},c=MID[a.m].c;x.d+=+a.min||0;x.k[c]=(x.k[c]||0)+(+a.min||0);if(!x.c.includes(c))x.c.push(c)});if(k===H11Y1)for(const p in o)o[p].c.sort((a,b)=>o[p].k[b]-o[p].k[a]);DATA.G.forEach(g=>{if(S.has(g.m)&&g.fb&&!g.own&&g.pid&&o[g.pid])o[g.pid].g++});return o}
const H11F=d=>`<svg class="h1f" viewBox="0 0 48 46" aria-hidden="true"><path d="M16 3 5 9 2 20l8 3v20h28V23l8-3-3-11-11-6c-3 5-13 5-16 0Z"/>${d?'<path class="ar" d="M24 19v12M18 25h12"/>':'<path class="cb" d="M18 9v34M24 9v34M30 9v34"/>'}</svg>`;
function h11Saha(v,B,sec){const sr=sec&&h11Bos(v);return`<div class="mpitch h11p"><i class="pbx"></i><i class="pbk"></i><i class="pby"></i><i class="pcc"></i>${H11K.map(([k,n])=>`<div class="prow">${Array.from({length:n},(_,i)=>{const p=(v[k]||[])[i];return p?`<button class="pt" ${sec?`data-h11yer="${k}|${i}"`:`data-p="${esc(p)}"`} aria-label="${esc(p)}"><span class="pta">${avi(p,IKNO(p))}${B[p]&&B[p].g?`<i class="ptg">${B[p].g>1?`<b>${B[p].g}</b>`:''}</i>`:''}</span><span class="ptn">${esc(KAD(p))}</span></button>`:(z=>`<button class="pt bos${z?' sr':''}" data-h11yer="${k}|${i}" aria-label="${H11Y[k][i]}">${H11F(z)}<span class="ptn">${H11Y[k][i]}</span></button>`)(sr&&sr[0]===k&&sr[1]===i)}).join('')}</div>`).join('')}</div>`}
async function h11Kur(zorla){const e=document.getElementById('h11');if(!e)return;const k=e.dataset.h;if(e.dataset.kur&&!zorla)return;e.dataset.kur=1;if(Date.now()<h11Zaman(k)[0]||k<'2026-12-14')return;
  if(!H11[k]||zorla===2||Date.now()-H11[k].z>6e4){try{const r=await h11Api(k);if(r.ok){H11[k]={...r,z:Date.now()};if(r.benim)h11Ok(k)}}catch(x){}}
  h11Ciz()}
/* r: sunucunun cevabı. Cevap gelmeden (null) kart boş formalarla aynı boyda çizilir, sayfa kaymaz */
function h11Html(k,r){const B=h11Bilgi(k);
  if(!r||r.acik){const v=H11T&&H11T.h===k?H11T.v:h11Dol(h11Oku(k)||(r&&r.benim));if(r)H11T={h:k,v};const n=h11Say(v),tam=h11Tam(v),ayni=tam&&r&&r.benim&&JSON.stringify(h11Dol(r.benim))===JSON.stringify(v);
    const gir=!r?'\u00a0':!r.giris?'Giriş yap ve gönder':!r.adVar?'Kullanıcı adı seç ve gönder':"11'imi gönder";
    return`<section class="card h11"><h2>${h11Ad(k)} <span class="motk">${kalanS(r?r.bitis:h11Zaman(k)[1]/1000)}</span></h2>${ayni?`<p class="motp">11'in kaydedildi. Seçim kapanana kadar değiştirebilirsin.</p>`:tam?`<p class="motp">11'in hazır, göndermeyi unutma.</p>`:k===H11Y1&&!n?'<p class="motp">Ligin ilk yarısında oynayan gençlerimizden kendi 11’ini kur.</p>':''}${h11Saha(v,B,1)}<div class="h11b">${tam?(ayni?'':`<button class="btn pri" data-h11gonder>${gir}</button>`)+`<button class="btn sm" data-gorsel="o">${IMGI}Görsel olarak paylaş</button>`:`<button class="btn pri" data-h11bas>${n?`Devam et · ${n}/11`:TRE('Kaleciden başla','Start with the goalkeeper')}</button>`}</div></section>`}
  return r.sonuc?`<section class="card h11"><h2>${h11Ad(k)}</h2><p class="motp">Site üyelerinin en çok seçtiği 11.</p>${h11Saha(r.sonuc,B)}<div class="h11b"><button class="btn sm" data-gorsel="o">${IMGI}Görsel olarak paylaş</button></div></section>`:''}
function h11Ciz(){const e=document.getElementById('h11');if(!e)return;const r=H11[e.dataset.h];e.innerHTML=r?h11Html(e.dataset.h,r):'';motSigH(e);hfDenge()}
const motSigH=e=>e.querySelectorAll('.h11p .ptn').forEach(b=>{b.style.fontSize='';if(b.closest('.bos'))return;const R=document.createRange();R.selectNodeContents(b);let f=parseFloat(getComputedStyle(b).fontSize);while(R.getBoundingClientRect().width>b.clientWidth-3&&f>9){f-=.5;b.style.setProperty('font-size',f+'px','important')}});
/* seçim listesi: takım takım o mevkide oynayanlar; altta diğer mevkiler */
let H11L=null;
function h11Sec(l,yer){const r=H11T&&H11[H11T.h];if(!r||!r.acik)return;H11L={l,yer};const v=H11T.v,B=h11Bilgi(H11T.h),eski=v[l][yer],var_=new Set(H11K.flatMap(([k])=>v[k])),L=Object.keys(r.aday||{}).filter(p=>B[p]),uy=p=>POS[p]===l||(typeof POS2!=='undefined'&&POS2[p]===l);
  const sat=p=>{const sec=eski===p,y=sec?-1:v[l].indexOf(p),bsk=var_.has(p)&&!sec&&y<0,b=B[p];return`<button class="h11r${sec?' on':''}" data-h11p="${esc(p)}" aria-pressed="${sec}"${bsk?' disabled':''}>${avi(p,IKNO(p))}<span><b>${esc(p)}</b><small>${b.c.join(' · ')} · ${b.d}'${b.g?` · <i>${golAd(b.g)}</i>`:''}${bsk?' · '+TRE('11’inde','in your XI'):y>=0?' · '+TRE('şimdi ','now ')+H11Y[l][y].toLocaleLowerCase(DILNOW):''}</small></span><i class="h11c" aria-hidden="true">${sec?'✓':''}</i></button>`};
  const sir=X=>X.sort((a,b)=>CATS.indexOf(B[a].c[0])-CATS.indexOf(B[b].c[0])||B[b].d-B[a].d||a.localeCompare(b,'tr')),grup=X=>CATS.map(c=>{const Y=X.filter(p=>B[p].c[0]===c);return Y.length?`<h3 class="h11t" data-k="${c}"><span class="hcat">${c}</span></h3>${Y.map(sat).join('')}`:''}).join('');
  const O=sir(L.filter(uy)),D=sir(L.filter(p=>!uy(p)));
  const KT=O.length>20?CATS.filter(c=>O.some(p=>B[p].c[0]===c)):[];
  if(!sheet.open)stack.push(['c','h11']);
  openSheet(`<div class="ph"><button class="back" id="bk">← Geri</button><h3 style="margin:12px 0 2px">${H11Y[l][yer]}</h3><p>${eski?TRE(`${esc(KAD(eski))} yerine kimi istersin?`,`Who should replace ${esc(KAD(eski))}?`):TRE(`11 yerin ${h11Say(v)} tanesi dolu`,`${h11Say(v)} of 11 picked`)}</p>${KT.length>1?`<div class="h11f">${KT.map(c=>`<button data-h11kt="${c}">${c}</button>`).join('')}</div>`:''}</div><div class="pb"><section class="card h11l">${grup(O)}<details class="h11d"><summary>Diğer mevkilerden seç</summary>${grup(D)}</details></section></div>`)}
function h11Dokun(p){const v=H11T.v,{l,yer}=H11L,eski=v[l][yer];if(eski===p)return back();const i=v[l].indexOf(p);if(i>=0)v[l][i]=eski;v[l][yer]=p;h11Yaz(H11T.h,v);h11Ciz();
  const s=!eski&&h11Bos(v);if(s){h11Sec(...s);sheet.scrollTop=0;return}shut();
  if(!eski){const e=document.getElementById('h11');if(e)scrollTo({top:e.getBoundingClientRect().top+scrollY-((document.querySelector('.brand')?.offsetHeight||60)+12),behavior:RM()?'instant':'smooth'})}}
document.addEventListener('click',async e=>{const T=x=>e.target.closest(x);let b;
  if(b=T('[data-h11yer]')){e.preventDefault();e.stopPropagation();const[l,i]=b.dataset.h11yer.split('|');return h11Sec(l,+i)}
  if(T('[data-h11bas]')){e.preventDefault();e.stopPropagation();if(!H11T)return h11Kur(2);const s=h11Bos(H11T.v);return s&&h11Sec(...s)}
  if(b=T('[data-h11kt]')){e.preventDefault();e.stopPropagation();const h=sheet.querySelector(`.h11t[data-k="${b.dataset.h11kt}"]`);return h&&h.scrollIntoView({block:'start',behavior:RM()?'instant':'smooth'})}
  if(b=T('[data-h11p]')){e.preventDefault();e.stopPropagation();return h11Dokun(b.dataset.h11p)}
  if(b=T('[data-h11gonder]')){e.preventDefault();e.stopPropagation();const k=H11T.h,r0=H11[k];if(b.disabled)return;if(!r0.giris||!r0.adVar)return hesapAc();b.disabled=true;const by=b.textContent;b.textContent='Kaydediliyor…';
    const r=await h11Api(k,'POST',H11T.v).catch(()=>({}));b.disabled=false;b.textContent=by;
    if(r.ok){H11[k].benim=r.benim;h11Yaz(k,null);h11Ok(k);fkToast("11'in kaydedildi");h11Ciz();return vurgu(document.querySelector('#h11 .h11p'))}
    if(r.s===401){tokYaz('');UYE=null;hBtn();await h11Kur(2);return hesapAc()}if(r.hata==='ad')return hesapAc();fkToast(r.hata==='kapali'?'Seçim kapandı.':"11'in kaydedilemedi, tekrar dener misin?");if(r.hata==='kapali')h11Kur(2)}},true);
{const v=document.getElementById('view');if(v){new MutationObserver(()=>h11Kur()).observe(v,{childList:true});setTimeout(h11Kur,0)}}
sheet.addEventListener('close',()=>{const e=document.getElementById('h11'),r=e&&H11[e.dataset.h];if(r&&r.acik&&!!TOK!==!!r.giris||(r&&r.giris&&!r.adVar))h11Kur(2)});
/* çizim için oyuncu fotoğrafı: .webp yoksa diğer uzantılar */
async function fotoIm(n){if(!PH[n])return null;const f=FOTO(n),b=f.replace(/\.\w+$/,'');for(const u of [f,b+'.jpg',b+'.jpeg',b+'.png']){const i=await loadImg(u);if(i)return i}return null}
/* story görseli: haftanın 11'i ya da benim 11'im */
async function gorselOnbir(g){const e=document.getElementById('h11'),k=e&&e.dataset.h,r=H11[k];if(!r)return'';const benim=r.acik,v=benim?H11T.v:r.sonuc;if(!h11Tam(v))return'';const B=h11Bilgi(k);
  g.fillStyle='#FDB91E';const bas=benim?TRE("BENİM 11'İM",k===H11Y1?'MY TEAM OF THE FIRST HALF':'MY TEAM OF THE WEEK'):k===H11Y1?TRE("İLK YARININ EN İYİ 11'İ",'TEAM OF THE FIRST HALF'):TRE("HAFTANIN 11'İ",'TEAM OF THE WEEK');fitT(g,bas,960,88);g.fillText(bas,540,300);g.fillStyle='#c9d1ff';g.font='700 38px Inter';g.fillText((k===H11Y1?TRE('2026-27 ilk yarı','2026-27 first half'):haftaAd(k))+TRE(' · Fenerbahçe altyapısı',' · Fenerbahçe academy'),540,376);
  const X=60,Y=440,W=960,H=1250;rr(g,X,Y,W,H,40);const z=g.createLinearGradient(0,Y,0,Y+H);z.addColorStop(0,'#142a6e');z.addColorStop(1,'#0a1650');g.fillStyle=z;g.fill();g.save();g.clip();g.strokeStyle='rgba(255,255,255,.16)';g.lineWidth=4;g.strokeRect(540-230,Y-4,460,190);g.strokeRect(540-110,Y-4,220,80);g.beginPath();g.arc(540,Y+H,170,Math.PI,0);g.stroke();g.restore();rr(g,X,Y,W,H,40);g.strokeStyle='rgba(255,255,255,.22)';g.stroke();
  const top=await loadImg('img/ball.webp'),im={};await Promise.all(H11K.flatMap(([x])=>v[x]).map(async n=>{im[n]=await fotoIm(n)}));
  H11K.forEach(([x,n],i)=>{const y=Y+150+i*300;v[x].forEach((p,j)=>{const cx=540+(j-(n-1)/2)*(n===4?232:n===3?290:0),R=84;g.save();g.beginPath();g.arc(cx,y,R,0,7);g.closePath();g.fillStyle='#06103f';g.fill();g.lineWidth=10;g.strokeStyle='#FDB91E';g.stroke();g.clip();if(im[p])g.drawImage(im[p],cx-R,y-R,2*R,2*R);else{g.fillStyle='#FDB91E';g.font='900 62px Inter';g.fillText(IKNO(p)||ini(p),cx,y+4)}g.restore();
      const b=B[p];if(b&&b.g){if(top)g.drawImage(top,cx+36,y-94,58,58);if(b.g>1){g.beginPath();g.arc(cx+92,y-38,18,0,7);g.fillStyle='#fff';g.fill();g.fillStyle='#06103f';g.font='900 24px Inter';g.fillText(b.g,cx+92,y-37)}}
      g.fillStyle='#fff';fitT(g,KAD(p),n===4?218:270,33,'800');g.fillText(KAD(p),cx,y+R+38);if(b){g.fillStyle='#c9d1ff';g.font='700 24px Inter';g.fillText(b.c.join(' · '),cx,y+R+74)}})});
  g.fillStyle='#c9d1ff';g.font='700 30px Inter';g.fillText((k===H11Y1?'fkmac.com':'fkmac.com/hafta')+' · FK Maç Merkezi',540,1800);return(benim?'benim-11im-':k===H11Y1?'':'haftanin-11i-')+k}
/* Bildirimler: takımın maçları, takip edilen oyuncular, maçın oyuncusu. Sunucuda yalnızca bildirim adresi ve seçimler durur. */
const VAPID='BGgGyaxRrdWrcIc6yCBxOj69qPm4Fmj3P9odUc-BBDr4M-t4kqkZ7gc_EyEPD0dvNWbzmeEiRpaNboAKaW7fkm8',BTAK=['U19','U17','U16','U15','U14','UYL'],BTUR=[['gol','Gol','Skor, golcü ve asist'],['kart','Kırmızı kart',''],['degis','Oyuncu değişikliği','Giren ve çıkan oyuncular'],['ilk11','İlk 11','Kadro açıklanınca'],['basla','Maç başladı',''],['devre','Devre arası','İlk yarı skoru'],['sonuc','Maç sonucu','Skor ve golcüler'],['gun','Maç hatırlatması','Maçtan yaklaşık 1 saat önce'],['oy','Maçın oyuncusu','Oylama açılınca ve kazanan belli olunca']];
const bilD=()=>{try{return JSON.parse(lsG('fk_bil')||'null')}catch(e){return null}},bilDest=()=>'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window,
 bilIOS=()=>/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1),bilSA=()=>(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true,
 b64uB=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')+'==='.slice((s.length+3)%4)),c=>c.charCodeAt(0)),bSaat=(id,v)=>`<select id="${id}" aria-label="Saat">${Array.from({length:24},(_,h)=>`<option value="${h}"${h===v?' selected':''}>${String(h).padStart(2,'0')}:00</option>`).join('')}</select>`;
const bilYol=()=>bilIOS()?TRE('Ayarlar › Bildirimler › FK Maç yolundan izin ver, sonra tekrar dene.','Allow them in Settings › Notifications › FK Maç, then try again.'):bilSA()&&/Android/.test(navigator.userAgent)?TRE('Ana ekrandaki FK Maç simgesine basılı tut › Uygulama bilgileri › Bildirimler yolundan izin ver, sonra tekrar dene.','Press and hold the FK Maç icon › App info › Notifications, allow them, then try again.'):TRE('Adres çubuğunun solundaki simge › İzinler yolundan izin ver, sonra tekrar dene.','Tap the icon to the left of the address bar › Permissions, allow them, then try again.');
function bilAc(){const d=bilD(),p=(d&&d.p)||{t:FOL.t.filter(c=>BTAK.includes(c)),k:[...BTUR.map(x=>x[0]).filter(x=>x!=='degis'),...(FOL.p.length?['oyuncu']:[])],s:null},ust=`<div class="ph"><button class="back" data-hkapat>✕ Kapat</button><h3 style="margin:14px 0 4px">Bildirimler</h3><p>Seçtiğin takımların maçları için telefonuna bildirim gelsin.</p></div>`;
  if(bilIOS()&&!bilSA())return openSheet(`${ust}<div class="pb"><section class="card hsc"><h2>iPhone'da önce ana ekrana ekle</h2><p>iPhone'da bildirimler, site ana ekrana eklenip oradan açılınca çalışır (iOS 16.4 ve sonrası).</p><ol class="steps"><li>Siteyi ana ekrana ekle.</li><li>Ana ekrandaki <b>FK Maç</b> simgesinden aç.</li><li>Sayfanın en altındaki <b>Bildirimler</b>'e dokun.</li></ol><button class="btn pri wide" data-a2hs>Ana ekrana nasıl eklerim?</button></section></div>`);
  if(!bilDest())return openSheet(`${ust}<div class="pb"><section class="card hsc"><p>Bu tarayıcı bildirimleri desteklemiyor. Chrome, Edge, Firefox ya da Safari'nin güncel sürümüyle dene.</p></section></div>`);
  const red=Notification.permission==='denied';
  openSheet(`${ust}<div class="pb">${red?'<section class="card hsc bred"><p><b>Bildirim izni kapalı.</b> '+bilYol()+'</p></section>':''}
  <section class="card hsc"><h2>Takımlar</h2><div class="bch">${BTAK.map(t=>`<label class="bck"><input type="checkbox" name="bt" value="${t}"${p.t.includes(t)?' checked':''}><span>${t==='UYL'?'UEFA Gençlik Ligi':t}</span></label>`).join('')}</div></section>
  <section class="card hsc"><h2>Ne zaman?</h2>${BTUR.map(([k,l,a])=>`<label class="brw"><input type="checkbox" name="bk" value="${k}"${p.k.includes(k)?' checked':''}><span><b>${l}</b>${a?`<small>${a}</small>`:''}</span></label>`).join('')}<p class="note bny">Maç anındaki bildirimler, bilgiler bize ulaştıkça gönderilir.</p></section>
  <section class="card hsc"><h2>Takip ettiğin oyuncular</h2><label class="brw"><input type="checkbox" name="bk" value="oyuncu"${p.k.includes('oyuncu')?' checked':''}${FOL.p.length?'':' disabled'}><span><b>Oyuncularımdan haber ver</b><small>İlk 11'de olunca, oyuna girince, gol atınca ya da asist yapınca</small></span></label><p class="note bny">${FOL.p.length?`${esc(FOL.p.slice(0,3).join(', '))}${FOL.p.length>3?` +${FOL.p.length-3}`:''}`:'Oyuncu sayfasındaki “Takip et” düğmesiyle oyuncu seçersen burası açılır.'}</p></section>
  <section class="card hsc"><h2>Sessiz saatler</h2><label class="brw"><input type="checkbox" id="bss"${p.s?' checked':''}><span><b>Bu saatlerde bildirim gönderme</b><small>Türkiye saati</small></span></label><div class="bsa"${p.s?'':' hidden'}>${bSaat('bs1',p.s?p.s[0]:23)}<span>–</span>${bSaat('bs2',p.s?p.s[1]:8)}</div></section>
  <button class="btn pri wide" data-bilk>${d?'Kaydet':'Bildirimleri aç'}</button>${d?'<button class="btn sm wide bkap" data-bilx>Bildirimleri kapat</button>':''}<p class="rpst" id="bst" role="status"></p></div>`)}
async function bilKaydet(b){const st=document.getElementById('bst'),err=m=>{st.className='rpst err';st.textContent=m;b.disabled=false},
  t=[...document.querySelectorAll('[name=bt]:checked')].map(x=>x.value),k=[...document.querySelectorAll('[name=bk]:checked')].map(x=>x.value),
  s=document.getElementById('bss').checked?[+document.getElementById('bs1').value,+document.getElementById('bs2').value]:null;
  const o=k.includes('oyuncu')?FOL.p.slice(0,60):[];if(!t.length&&!o.length)return err('En az bir takım seç.');if(!k.length)return err('En az bir bildirim türü seç.');if(s&&s[0]===s[1])return err('Başlangıç ve bitiş saati aynı olamaz.');
  b.disabled=true;st.className='rpst';st.textContent='Açılıyor…';
  try{if(await Notification.requestPermission()!=='granted')return err('Bildirim izni verilmedi. '+bilYol());
    const reg=await navigator.serviceWorker.register('/sw.js');await navigator.serviceWorker.ready;
    const sub=(await reg.pushManager.getSubscription())||(await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64uB(VAPID)}));
    const r=await fetch('/api/abone',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({sub:sub.toJSON(),p:{t,k,s,o}})}).then(x=>x.json());
    if(!r.ok)throw 0;const ilk=!bilD();lsS('fk_bil',JSON.stringify({p:{t,k,s,o}}));shut();fkToast(ilk?'Bildirimler açık. Seçimlerini sayfanın en altındaki “Bildirimler”den değiştirebilirsin.':'Bildirim seçimlerin kaydedildi.')}
  catch(e){err('Açılamadı, biraz sonra tekrar dener misin?')}}
/* abonelik sunucuya yeniden yazılır: takip listesi değişince ve haftada bir (sitede kaydı silinmiş ya da adresi değişmiş cihaz sessizce bildirimsiz kalmasın) */
let _bt=0;function bilEsle(ms){const d=bilD();if(!d||!d.p||!bilDest()||Notification.permission!=='granted')return;clearTimeout(_bt);_bt=setTimeout(async()=>{try{const reg=await navigator.serviceWorker.getRegistration('/');if(!reg)return;
  const p={...d.p,o:d.p.k.includes('oyuncu')?FOL.p.slice(0,60):[]};if(!p.t.length&&!p.o.length)return;const sub=(await reg.pushManager.getSubscription())||(await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64uB(VAPID)}));
  const r=await fetch('/api/abone',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({sub:sub.toJSON(),p})}).then(x=>x.json());if(r.ok&&bilD()){lsS('fk_bil',JSON.stringify({p}));lsS('fk_bile',Date.now())}}catch(e){}},ms)}
function bilTakip(){if(bilD()?.p?.k.includes('oyuncu'))bilEsle(900)}
if(Date.now()-(+lsG('fk_bile')||0)>6048e5)bilEsle(4000);
async function bilKapat(b){b.disabled=true;try{const reg=await navigator.serviceWorker.getRegistration('/'),sub=reg&&await reg.pushManager.getSubscription();
  if(sub){await fetch('/api/abone',{method:'DELETE',headers:{'content-type':'application/json'},body:JSON.stringify({endpoint:sub.endpoint})});await sub.unsubscribe()}}catch(e){}
  try{localStorage.removeItem('fk_bil')}catch(e){}shut();fkToast('Bildirimler kapatıldı.')}
document.addEventListener('click',e=>{const x=e.target.closest('[data-bilac],[data-bilk],[data-bilx]');if(!x)return;e.preventDefault();e.stopPropagation();
  if(x.hasAttribute('data-bilac'))return bilAc();if(x.hasAttribute('data-bilk'))return bilKaydet(x);bilKapat(x)});
document.addEventListener('change',e=>{if(e.target.id==='bss')document.querySelector('.bsa').hidden=!e.target.checked});
function fkToast(t){let e=document.getElementById('fktoast');if(!e){e=document.createElement('div');e.id='fktoast';e.setAttribute('role','status');document.body.appendChild(e)}e.textContent=t;document.getElementById('ftoast')?.classList.remove('on');onAl(e);e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),4500)}
document.addEventListener('click',e=>{if(e.target.closest('[data-yeniac]')){yeniAc();return}if(e.target.closest('[data-ysonra]')){shut();fkToast("Yeniliklere sayfanın en altındaki \u201cYenilikler\u201d bağlantısından tekrar bakabilirsin.");return}if(e.target.closest('[data-ytur]')){shut();setTimeout(()=>turAc(1,1),260);return}const g=e.target.closest('[data-ygo]');if(g){shut();goPage({k:'p',n:g.dataset.ygo});return}if(e.target.closest('[data-yok]'))shut();const t=e.target.closest('[data-pt]');if(t){const v=t.dataset.pt;t.closest('section').querySelectorAll('.pseg [data-pt]').forEach(b=>b.classList.toggle('on',b.dataset.pt===v));t.closest('section').querySelectorAll('.ppn').forEach(p=>p.hidden=p.dataset.pp!==v)}});
function turIlk(){if(dilOner())return;let seen=null;try{seen=localStorage.getItem('fk_tur')}catch(e){return}if(seen==='1'||pg||cat!=='ALL'){yeniGoster();return}setTimeout(()=>{if(!pg&&cat==='ALL'&&!document.querySelector('dialog[open]')){TILK=seen===null?1:0;turAc()}},700)}
/* olaylar */
document.addEventListener('click',e=>{const t=e.target;
  if(t.closest('[data-saat]')){TZM=TZM==='yerel'?'tr':'yerel';lsS('fk_saat',TZM);const y=scrollY;render();setTimeout(()=>scrollTo(0,y),60);ftoast(TZM==='yerel'?'Saatler '+(TZAD||'yerel')+' saatine göre':'Saatler Türkiye saatine göre');return}
  if(t.closest('[data-introreset]')){try{localStorage.removeItem('fk_intro')}catch(e){}PGH=[];pg=null;goHome();render();scrollTo(0,0);return}
  if(t.closest('[data-allp]'))return allPlayed();
  if(t.closest('[data-kapat]'))return shut();
  const yb=t.closest('[data-yol]');if(yb)return yolSheet(yb.dataset.yol);
  if(t.closest('[data-sss]')){e.preventDefault();return goPage({k:'s'})}
  const rs_=t.closest('[data-rsel]');if(rs_)return raceSel(rs_.dataset.rsel);
  const o=t.closest('[data-opp]');if(o){e.preventDefault();e.stopPropagation();rs.hidden=true;return showOpp(o.dataset.opp)}
  const cl=t.closest('[data-cal]');if(cl){e.preventDefault();document.querySelectorAll('.shm:not([hidden])').forEach(m=>{m.hidden=true;m.previousElementSibling.setAttribute('aria-expanded','false')});return calSheet(cl.dataset.cal)}
  const ic=t.closest('[data-ics]');if(ic){const u=UPS[+ic.dataset.ics];if(u){dlFile(new Blob([ICS([icsEv(u)])],{type:'text/calendar'}),`fkmac-${u.c}-${u.d.replace(/\./g,'-')}.ics`);ftoast('Takvim dosyası indirildi')}return}
  if(t.closest('[data-introx]')){lsS('fk_intro','0');document.getElementById('intro')?.remove();return}
  if(t.closest('[data-a2hs]'))return a2hsSheet();
  if(t.closest('[data-bip]')&&BIP){BIP.prompt();BIP=null;return}
  const j=t.closest('[data-jump]');if(j){const s=document.getElementById(j.dataset.jump);if(s){const hh=(document.querySelector('.brand')?.offsetHeight||60)+(document.querySelector('.jump')?.offsetHeight||0)+8;window.scrollTo({top:s.getBoundingClientRect().top+scrollY-hh,behavior:'smooth'})}return}
  if(t.closest('[data-catinfo]')){e.preventDefault();return catInfo()}
  {const b=t.closest('[data-pshare]');if(b)return shareURL(pageURL(),(pg&&pg.n||'')+' · FK Maç Merkezi',b)}
  {const b=t.closest('[data-mlink]');if(b)return shareURL(pageURL(),document.title,b)}
  {const sb=t.closest('[data-shr]'),om=document.querySelector('.shm:not([hidden])');if(sb){const mm=sb.nextElementSibling,op=mm.hidden;mm.hidden=!op;sb.setAttribute('aria-expanded',op);if(op&&mm.animate)mm.animate([{opacity:0,transform:'scale(.92)'},{opacity:1,transform:'none'}],HRK(160));return}if(om){om.hidden=true;om.previousElementSibling.setAttribute('aria-expanded','false')}}
  const gv=t.closest('[data-gorsel]');if(gv)return gorsel(gv.dataset.gorsel);
  const fg=t.closest('[data-fgon]');if(fg)return fotoGonder(fg.dataset.fgon);
  const fs=t.closest('[data-fgsend]');if(fs)return fotoYolla(fs.dataset.fgsend,fs);
});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches&&e.target.matches('.fdi[data-opp]')){e.preventDefault();showOpp(e.target.dataset.opp)}});
/* alt kısımdaki logoya dokununca: resmî site olmadığı, veri kaynağı ve son kontrol saati */
function hakAc(){openSheet(`<div class="ph"><button class="back" data-hkapat>✕ Kapat</button><h3 style="margin:14px 0 4px">FK Maç Merkezi hakkında</h3></div><div class="pb"><section class="card hsc hak"><p>Resmî bir Fenerbahçe sitesi değildir; FutureKanarya'nın taraftar projesidir. Veriler TFF ve UEFA'dan alınır, kulüp logoları ilgili kulüplere aittir.</p>${typeof GUNCEL!=='undefined'?`<p>Son kontrol: <b>${esc(KTS(SONK))}</b></p>`:''}</section></div>`)}
document.addEventListener('click',e=>{if(e.target.closest('[data-hakac]'))hakAc()});

try{if(/[?&]ilkkez\b/.test(location.search)){localStorage.removeItem('fk_intro');localStorage.removeItem('fk_tur')}}catch(e){}
const KALQ=/[?&]kaldir\b/.test(location.search);if(KALQ){SSSAC='kaldir';try{localStorage.setItem('fk_tur','1')}catch(e){}}
fromPath();render();hesapBasla();turIlk();if(KALQ)setTimeout(()=>report('kaldir|'),350);

// Uygulama (ana ekran) modunda: yukarıdan aşağı çekince yenile; uzun süre arka planda kalınca kendiliğinden yenile
(()=>{const SA=(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true;
 let gizli=0;document.addEventListener('visibilitychange',()=>{if(document.hidden)gizli=Date.now();else if(gizli&&Date.now()-gizli>10*60e3)location.reload()});
 if(!SA||!('ontouchstart' in window))return;
 const el=document.createElement('div');el.id='ptr';el.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 1 1-2.34-5.66"/><path d="M20 4v5h-5"/></svg>';document.body.appendChild(el);
 let y0=null,x0=0,d=0,on=false;
 addEventListener('touchstart',e=>{if(scrollY>0||e.touches.length>1||document.querySelector('dialog[open]')){y0=null;return}y0=e.touches[0].clientY;x0=e.touches[0].clientX;d=0;on=false},{passive:true});
 addEventListener('touchmove',e=>{if(y0==null)return;const dy=e.touches[0].clientY-y0,dx=Math.abs(e.touches[0].clientX-x0);if(!on){if(dy>10&&dy>dx*1.5)on=true;else if(dx>12||dy<-5){y0=null;return}}if(!on)return;d=140*(1-Math.exp(-dy/170));/* lastik gibi: çektikçe direnir, eşik yine ~145px */el.style.transition='none';el.style.transform=`translate(-50%,${d-50}px) rotate(${d*3}deg)`;el.style.opacity=Math.min(1,d/70);el.classList.toggle('hazir',d>=80)},{passive:true});
 addEventListener('touchend',()=>{if(y0==null)return;y0=null;if(on&&d>=80){el.classList.add('don');el.style.transform='translate(-50%,40px)';setTimeout(()=>location.reload(),150)}else{el.style.transition='transform .38s cubic-bezier(.34,1.4,.5,1),opacity .25s';el.style.transform='translate(-50%,-50px)';el.style.opacity=0}on=false},{passive:true});
})();

// Oyuncu fotoğrafı yüklenemezse başka uzantıları dene (.webp → .jpg → .jpeg → uzantısız), olmazsa gizle
document.addEventListener('error',e=>{const i=e.target;if(!(i instanceof HTMLImageElement)||!/\/photos\//.test(i.src))return;const b=i.src.replace(/\.(webp|jpe?g|png)$/i,''),n=(+i.dataset.fd||0);const A=[b+'.jpg',b+'.jpeg',b+'.png',b];if(n<A.length&&A[n]!==i.src){i.dataset.fd=n+1;i.src=A[n]}else{i.dataset.fd=n+1;if(n>=A.length)i.style.visibility='hidden'}},true);
/* ===== Düzen: 28 Aralık'ta telefonda ve bilgisayarda ayrı ayrı seçilen tasarımlar =====
   Sayfa çizildikten hemen sonra (DZ) kartları yeni düzene çevirir; sonradan gelen kartlar (oylama, 11'ini kur) için gözcü var.
   TEL: 760 px ve altı. Telefonda eskisi kalanlar: golcü listesi, gol krallığı grafiği, sıradaki maç kartı, form kutuları, oyuncu başlığı, "11'ini kur" kartı. */
{
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const MQ = matchMedia('(max-width:760px)'), EN = DILNOW === 'en', LC = EN ? 'en' : 'tr';
  let TEL = MQ.matches, suz = 'ALL', yer = 'ALL';
  /* bir düzeni aynı öğeye ikinci kez uygulama */
  const tek = (e, k) => { if (!e || (e.dataset.dn || '').split(' ').includes(k)) return false; e.dataset.dn = ((e.dataset.dn || '') + ' ' + k).trim(); return true; };
  const vir = (s) => (EN ? String(s) : String(s).replace(/(\d)\.(\d)/, '$1,$2')), say = (n) => (+n).toLocaleString(LC), et = (n, tr, bir, cok) => TRE(tr, +n === 1 ? bir : cok), golS = (n) => TRE(`${n} gol`, `${n} ${+n === 1 ? 'goal' : 'goals'}`);
  const cizgi = (p, b = 28) => `<svg viewBox="0 0 24 24" width="${b}" height="${b}" class="dnik" aria-hidden="true">${p}</svg>`;
  const kir = (t) => t.replace('Küçükosmanoğlu', 'Küçük\u00adosman\u00adoğlu');
  const gelecek = () => UPS.filter((u) => !u.uz && macSon(u) > Date.now()), saat = (u) => esc(TT(u.d, u.t)) || '–';
  const gunAd = (d) => { const x = pd(d); return [`${x.getDate()} ${AYK[x.getMonth()]}`, GUNU[x.getDay()]]; }, gunKisa = (d) => { const x = pd(d); return `${x.getDate()} ${AYK[x.getMonth()].slice(0, 3)}`; };
  const sahaAd = (u) => (u.h ? 'İç saha' : 'Deplasman'), haftaNo = (u) => esc(u.n || (u.w ? TRE(`${u.w}. hafta`, `Matchday ${u.w}`) : ''));
  const mAt = (m) => `${m.uyl ? 'data-u' : 'data-m'}="${m.id}"`, taraf = (m) => (m.h ? ['Fenerbahçe', m.o] : [m.o, 'Fenerbahçe']);
  const yasSira = (S) => [...S].sort((a, b) => CATS.indexOf(a) - CATS.indexOf(b));

  /* ---- ana sayfa ---- */
  /* yana kayan listelerin yeri: sayfa yeniden çizilince aynı yerde kalsın */
  const kayS = { skor: 0, tabela: 0 };
  const kayYer = (ad) => { const e = $(`[data-dnkd2="${ad}"]`); if (!e) return; e.scrollLeft = kayS[ad]; if (!e.dataset.din) { e.dataset.din = 1; e.addEventListener('scroll', () => { if (e.offsetParent) kayS[ad] = e.scrollLeft; }, { passive: true }); } };
  const golMetin = (m) => { const G = {}, ek = (k, d) => (G[k] = G[k] || []).push(d ? d + "'" : ''); golL(m).forEach((g) => ek(g.own ? 'Kendi kalesine' : KAD(g.n), g.mi)); if (!m.uyl) DATA.G.forEach((g) => { if (g.m === m.id && g.fb && !g.pid) ek(g.own ? 'Kendi kalesine' : 'Golcü belli değil', g.mi); });
    const E = Object.entries(G), son = E.length > 4 ? E.length - 3 : 0;
    return E.slice(0, son ? 3 : 4).map(([n, d]) => { const v = d.filter(Boolean); return `<span><b>${esc(n)}</b> ${v.length ? v.join(', ') : d.length > 1 ? golS(d.length) : ''}</span>`; }).join('') + (son ? `<span>${TRE(`ve ${son} golcü daha`, `and ${son} more scorers`)}</span>` : ''); };
  function skor() { /* şeritte son 20 sonuç, ok açınca golcülü tabela */
    const r = $('.ssr'); if (!tek(r, 'skor')) return; const x = $('.ssx', r); let g = '';
    const L = allM('ALL').filter((m) => m.fb != null).map((m) => [pd(m.d).getTime(), m]).sort((a, b) => b[0] - a[0] || CATS.indexOf(a[1].c) - CATS.indexOf(b[1].c)).slice(0, 20).map((q) => q[1]);
    r.classList.add('dnss2'); $$('.ssi:not(.lv)', x).forEach((e) => e.remove()); x.dataset.dnkd2 = 'skor';
    x.insertAdjacentHTML('beforeend', L.map((m) => { const [h, a] = taraf(m), t = m.d === g ? '' : `<span class="dngn">${gunKisa(m.d)}</span>`; g = m.d; return `${t}<button class="ssi" ${mAt(m)} aria-label="${m.c} ${esc(h)} ${SKT(m)} ${esc(a)}"><span class="ssc">${m.c}</span>${tb(h, 'mini')}<b class="sc ${res(m)}">${SKT(m)}</b>${tb(a, 'mini')}</button>`; }).join(''));
    if (!TEL) $('.ssa', r).insertAdjacentHTML('beforebegin', `<span class="dnok"><button data-dnkay="-1" aria-label="Daha yeni sonuçlar">${cizgi('<path d="M15 5l-7 7 7 7"/>', 18)}</button><button data-dnkay="1" aria-label="Daha eski sonuçlar">${cizgi('<path d="M9 5l7 7-7 7"/>', 18)}</button></span>`);
    $('.ssp', r).innerHTML = `<div class="dnkay" data-dnkd2="tabela">${L.map((m) => { const [h, a] = taraf(m), G = golMetin(m); return `<button class="dnb dnts" ${mAt(m)}><span class="u"><b>${m.c}</b><em>${KT(m.d)}</em></span><span class="s">${tb(h, 'mini')}<b>${SKT(m)}</b>${tb(a, 'mini')}</span><small>${TN(m.o)}</small>${G ? `<span class="gl">${G}</span>` : ''}</button>`; }).join('')}<button class="dnb dnts son" data-t="maclar">Bütün maçlar</button></div>`; kayYer('skor'); kayYer('tabela'); }
  function sonraki() { /* sıradaki maç kartında sonraki üç maç */
    const c = $('#s-bugun'); if (!tek(c, 'u2')) return; const v = new Set($$('[data-up]', c).map((b) => +b.dataset.up)), L = gelecek().filter((u) => !v.has(UPS.indexOf(u))).slice(0, 3); if (!L.length) return; if (!TEL && $('.tdg.n1', c)) c.classList.add('dnya');
    c.insertAdjacentHTML('beforeend', `<div class="dnsn">${L.map((u) => `<button class="dnb" data-up="${UPS.indexOf(u)}" aria-label="${u.c}, ${esc(u.o)}, ${sahaAd(u)}, ${gunYaz(u.d)} ${saat(u)}"><span>${gunKisa(u.d)}</span>${tb(u.o, 'mini')}<span class="o"><b>${TN(u.o)}</b> <small>${u.c}</small></span><b>${saat(u)}</b></button>`).join('')}</div>`); }
  function oylama() { /* bilgisayar: açık oylamalar yan yana */
    $$('.oyk').forEach((k) => { const B = $$('.oyks', k); if (!B.length || !tek(k, 'h1')) return; const n = Math.min(3, B.length); k.style.setProperty('--n', n); k.classList.toggle('tekil', n === 1);
      B.forEach((b, i) => { b.classList.toggle('ilk', i % n === 0); const m = MID[b.dataset.oymac], I = $$('.oykm .mini', b), o = $('.oykb', b); if (!m) return; const [h, a] = taraf(m), t = (x, ad) => `<span class="t">${x.outerHTML}<b>${TN(ad)}</b></span>`;
        b.insertAdjacentHTML('beforeend', `<span class="dnoo"><span class="u">${t(I[0], h)}<b class="sk">${$('.oykm>b', b).textContent}</b>${t(I[1], a)}</span><span class="a"><small>${m.c}, ${$('small', o).textContent}</small><b>${$('b', o).innerHTML}</b></span></span>`); }); }); }
  function yaris() { /* bilgisayar: gol krallığı grafiği kartın genişliğinde */
    const s = $('#s-yaris svg.race'); if (!tek(s, 'h6')) return; const W = Math.max(250, $('#view').clientWidth - 36), HH = 330, L = 22, R = 236;
    const X = (x) => L + (x - 26) / 230 * (W - L - R), YY = (y) => 14 + (y - 12) / 214 * 276, sec = s.classList.contains('has-sel');
    const T = $$('text:not(.rl)', s), yat = T.filter((t) => t.getAttribute('text-anchor') === 'end'), ay = T.filter((t) => t.getAttribute('text-anchor') === 'middle');
    const P = $$('g.rl', s).map((g) => { const l = $('polyline', g), p = l.getAttribute('points').trim().split(/\s+/).map((a) => a.split(',').map(Number)), v = $$('text.rl', s).find((t) => t.dataset.rn === g.dataset.rn); return { n: g.dataset.rn, k: g.getAttribute('class'), r: l.getAttribute('stroke'), v: parseInt(v.textContent, 10), p, y: YY(p[p.length - 1][1]) }; });
    const E = P.filter((p) => (sec ? / sel/.test(p.k) : !/ az/.test(p.k))).sort((a, b) => b.v - a.v || a.y - b.y); let son = -99; E.forEach((p) => { p.l = Math.max(p.y, son + 26); son = p.l; }); const tas = son - (HH - 44); if (tas > 0) E.forEach((p) => { p.l -= tas; });
    let ZZ = yat.map((t) => [+t.textContent, YY(+t.getAttribute('y') - 4)]); if (ZZ.length > 1 && ZZ[0][0] !== ZZ[1][0]) { const [a, b] = ZZ, e = (b[1] - a[1]) / (b[0] - a[0]), mx = Math.max(...ZZ.map((z) => z[0])); ZZ = []; for (let v = 0; v <= mx; v += mx > 12 ? 4 : 2) ZZ.push([v, a[1] + (v - a[0]) * e]); }
    const xs = W - R + 12; s.setAttribute('viewBox', `0 0 ${W} ${HH}`); s.classList.add('dnyr');
    s.innerHTML = ZZ.map(([v, y]) => `<line x1="${L}" x2="${W - R}" y1="${y}" y2="${y}" stroke="rgba(255,255,255,.08)"/><text x="${L - 8}" y="${y + 5}" fill="#b9c4ff" font-size="14" text-anchor="end">${v}</text>`).join('') + ay.map((t) => `<text x="${X(+t.getAttribute('x'))}" y="${HH - 10}" fill="#b9c4ff" font-size="14" text-anchor="middle">${AYK.find((a) => a.slice(0, 3) === t.textContent) || t.textContent}</text>`).join('')
      + P.map((p) => `<g class="${p.k}" data-rn="${esc(p.n)}"><polyline fill="none" stroke="${p.r}" stroke-width="${p === E[0] ? 4 : 2.6}" stroke-linejoin="round" points="${p.p.map((a) => X(a[0]).toFixed(1) + ',' + YY(a[1]).toFixed(1)).join(' ')}"/></g>`).join('')
      + E.map((p) => `<text x="${xs}" y="${p.l + 5}" fill="${p.r}" font-size="16" font-weight="700">${p.v}</text><text x="${xs + 20}" y="${p.l + 5}" fill="#fff" font-size="14.5" font-weight="600">${esc(p.n)}</text>`).join(''); }
  function yeniler() { /* oyuncu, mevkisi, geldiği takım; ok oyuncu sayfasını açtığını gösterir */
    const c = $('#s-yeni'); if (!tek(c, 'h7')) return; $$('.hs.tf', c).forEach((b) => { const [k, ...p] = $('.tfr small', b).textContent.split(' · '), sg = $('.tfc', b), m = p.join(', ').split(' / '), mv = [m[0], ...m.slice(1).map((x) => x.toLocaleLowerCase(LC))].join(TRE(' ve ', ' and ')); b.classList.add('dny');
      b.innerHTML = `${$('.av', b).outerHTML}<span class="a"><b>${esc(b.dataset.p)}</b><small>${mv ? esc(mv) + TRE(`, geldiği takım ${esc(k)}`, `, from ${esc(k)}`) : TRE(`Geldiği takım ${esc(k)}`, `From ${esc(k)}`)}</small></span><span class="s"><b>${$('.hcat', sg).textContent}</b><small>${$('small', sg).textContent}</small></span>${cizgi(KAY, 18)}`; }); }
  function fikstur() { /* takıma göre süzme; tarih solda bir kez, yalnızca rakip */
    const c = $('.fkl'); if (!tek(c, 'p5')) return; const G = {}, sz = suz !== 'ALL' || yer !== 'ALL';
    (sz ? gelecek().filter((u) => (suz === 'ALL' || u.c === suz) && (yer === 'ALL' || !!u.h === (yer === 'ic'))).slice(0, 12) : $$('.fkr', c).map((b) => UPS[+b.dataset.up])).forEach((u) => (G[u.d] = G[u.d] || []).push(u)); $$('.fkd,.fkr', c).forEach((e) => e.remove());
    const sec = (cls, ad, L, at, v) => `<div class="${cls}" role="group" aria-label="${ad}">${L.map(([k, t]) => `<button data-${at}="${k}" aria-pressed="${k === v}">${t}</button>`).join('')}</div>`;
    $('h2', c).insertAdjacentHTML('afterend', sec('dnsz', 'Takıma göre süz', [['ALL', TEL ? 'Tümü' : 'Bütün takımlar'], ...CATS.map((k) => [k, k])], 'dnsz', suz) + (TEL ? '' : sec('dnsz2', 'Sahaya göre süz', [['ALL', 'Hepsi'], ['ic', 'İç saha'], ['dep', 'Deplasman']], 'dnyr', yer)));
    if (sz && !Object.keys(G).length) c.insertAdjacentHTML('beforeend', `<p class="note">${yer === 'ALL' ? TRE(`${suz} için planlanmış maç yok.`, `No ${suz} matches scheduled.`) : 'Bu seçimle planlanmış maç yok.'}</p>`);
    c.insertAdjacentHTML('beforeend', `<div class="dnfk">${Object.keys(G).map((d) => { const [t, g] = gunAd(d); return `<div class="g"><p><b>${EN && TEL ? gunKisa(d) : t}</b>${g}</p><div>${G[d].map((u) => `<button class="dnb" data-up="${UPS.indexOf(u)}"><span>${u.c}</span><b>${saat(u)}</b>${tb(u.o, 'mini')}<span class="o"><b>${TN(u.o)}</b><small>${sahaAd(u)}</small></span></button>`).join('')}</div></div>`; }).join('')}</div>`); }

  /* 28 Aralık: sezon takvimi, kart destesi, hafta hafta sıra. Telefonda kalıcı; bilgisayarda deneme panelinden seçilirse çizilir. */
  const KAY = '<path d="M9 5l7 7-7 7"/>';
  /* sezon takvimi: her maç bir kare, düğmeyle açılan pencerede. Telefonda satırlar hafta (yeni üstte), bilgisayarda sütunlar hafta */
  const TKI = '<rect x="4" y="5.500" width="16" height="15" rx="2.500"/><path d="M4 10h16M8.500 3.500v4M15.500 3.500v4"/>';
  function takvim() {
    if (pg || cat !== 'ALL' || tab !== 'genel') return; const L = allM('ALL').filter((m) => m.fb != null), g = L.filter((m) => res(m) === 'W').length, ad = TRE('Sezon takvimi', 'Season calendar');
    if (!TEL) { const h = $('#s-sonuc h2'); if (tek(h, 'szt')) h.insertAdjacentHTML('beforeend', ` <button class="lnk" data-szt>${ad}</button>`); return; }
    const c = $('.tlf .hfp')?.closest('.card'), b = $('.tlf.kis [data-t="maclar"]');
    if (tek(c, 'szt')) c.insertAdjacentHTML('beforeend', `<button class="dnb szd" data-szt>${cizgi(TKI, 26)}<span><b>${ad}</b><small>${TRE(`${L.length} maç, ${g} galibiyet`, `${L.length} matches, ${g} wins`)}</small></span>${cizgi('<path d="M9 5l7 7-7 7"/>', 20)}</button>`);
    if (tek(b, 'szt')) b.insertAdjacentHTML('afterend', `<button class="btn" data-szt>${ad} ›</button>`); }
  function takvimAc() {
    const G = {}, SU = [...CATS, 'UEFA'], S = { W: 0, D: 0, L: 0 }, ad = { W: TRE('Galibiyet', 'Win'), D: TRE('Beraberlik', 'Draw'), L: TRE('Mağlubiyet', 'Loss') };
    allM('ALL').forEach((m) => { if (m.fb == null) return; const d = pd(m.d), k = new Date(d); k.setDate(d.getDate() - (d.getDay() + 6) % 7); const g = G[+k] = G[+k] || {}, c = m.uyl ? 'UEFA' : m.c; (g[c] = g[c] || []).push(m); S[res(m)]++; });
    const H = Object.keys(G).sort((a, b) => (TEL ? b - a : a - b)); 
    const kare = (m) => `<button class="${res(m)}" ${mAt(m)} title="${esc(m.o)}, ${KT(m.d)}" aria-label="${m.uyl ? 'UEFA' : m.c}, ${KT(m.d)}, ${esc(m.o)}: ${SKT(m)}, ${ad[res(m)]}">${m.fb}-${m.op}</button>`;
    const sat = H.map((h) => { const D = Object.values(G[h]).flat().map((m) => pd(m.d)).sort((a, b) => a - b), a = D[0].getDate(), z = D[D.length - 1], b = z.getDate(); return `<span class="h"><b>${a === b ? a : a + '–' + b}</b>${AYK[z.getMonth()].slice(0, 3)}</span>${SU.map((c) => `<span class="g">${(G[h][c] || []).map(kare).join('')}</span>`).join('')}`; }).join('');
    openSheet(`<div class="ph"><h3 class="rph" style="margin:0">${TRE('Sezon takvimi', 'Season calendar')}</h3></div><div class="pb szp"><p class="l">${['W', 'D', 'L'].map((k) => `<span><i class="${k}"></i>${S[k]} ${TRE(ad[k].toLocaleLowerCase('tr'), et(S[k], '', ...{ W: ['win', 'wins'], D: ['draw', 'draws'], L: ['loss', 'losses'] }[k]))}</span>`).join('')}</p><div class="szt" style="--n:${H.length}"><span></span>${SU.map((c) => `<span class="t">${c}</span>`).join('')}${sat}</div><p class="note">${TRE('Soldaki sayı Fenerbahçe’nin golü. Kareye dokununca maç açılır.', 'The first number is Fenerbahçe’s goals. Tap a square to open the match.')}</p></div>`); const z = $('dialog[open] .szt'); if (z) z.scrollLeft = z.scrollWidth; /* sığmazsa son maçlar görünür */ }
  document.addEventListener('click', (e) => { if (e.target.closest('[data-szt]')) takvimAc(); });

  /* yeni gelenler destesi (telefon): öndeki kart sağa ya da sola atılınca en arkaya geçer */
  const DST = { i: 0, liste: false };
  function deste() {
    const c = $('#s-yeni'), k = c && $('.tfl', c); if (!TEL || !k || !tek(c, 'dst')) return; const B = $$('.hs.tf', k), n = B.length; if (n < 3) return;
    if (DST.liste) { c.insertAdjacentHTML('beforeend', `<div class="dst"><div class="dn dnk"><button class="hp" data-dsk2>${TRE('Kartlara dön', 'Back to cards')}</button></div></div>`); $('[data-dsk2]', c).onclick = () => { DST.liste = false; render(); $('#s-yeni')?.scrollIntoView({ block: 'center' }); }; return; } DST.i %= n;
    const d = document.createElement('div'); d.className = 'dst'; d.setAttribute('role', 'group'); d.setAttribute('aria-label', TRE('Yeni katılan oyuncular', 'New players'));
    d.innerHTML = `<div class="ds">${B.map((b) => { const [kl, ...p] = $('.tfr small', b).textContent.split(' · '), ar = $$('.tfr .mini', b).find((x) => $('img', x)?.alt !== 'Fenerbahçe'), ad = b.dataset.p, kc = $('.hcat', b).textContent; return `<button class="dsk" data-p="${esc(ad)}" draggable="false">${avi(ad, '')}<span class="a"><small>${kc}${p.length ? ', ' + esc(p.join(', ').toLocaleLowerCase(LC)) : ''}</small><b>${esc(ad)}</b><span class="kl">${ar ? ar.outerHTML : ''}<span>${TRE('Geldiği takım', 'From')}<strong>${esc(kl)}</strong></span></span><small>${TRE('Lisans tarihi', 'Registered')}: ${$('.tfc small', b).textContent}</small><span class="oa">${TRE('Oyuncuyu aç', 'Open player')}</span></span></button>`; }).join('')}</div><div class="dn"><button data-dsy="-1" aria-label="${TRE('Önceki oyuncu', 'Previous player')}">${cizgi('<path d="M15 5l-7 7 7 7"/>', 22)}</button><span aria-live="polite"></span><button data-dsy="1" aria-label="${TRE('Sonraki oyuncu', 'Next player')}">${cizgi(KAY, 22)}</button><button class="hp" data-dsl>${TRE('Hepsini listele', 'Show as list')}</button></div>`;
    k.replaceWith(d); const K = $$('.dsk', d), dizi = () => { K.forEach((x, j) => { const s = (j - DST.i + n) % n; x.style.setProperty('--s', Math.min(s, 3)); x.style.zIndex = n - s; x.classList.toggle('gz', s > 2); x.inert = s > 0; }); $('.dn span', d).textContent = `${DST.i + 1} / ${n}`; };
    const git = (y, dx) => { const e = K[DST.i]; if (y > 0 && !RM()) { e.classList.add('ucan'); e.animate([{ transform: e.style.transform || 'none' }, { transform: `translateX(${(dx < 0 ? -1 : 1) * 118}%) rotate(${dx < 0 ? -9 : 9}deg)` }], { duration: 200, easing: 'cubic-bezier(.23,1,.32,1)' }).onfinish = () => e.classList.remove('ucan'); } e.style.transform = ''; DST.i = (DST.i + y + n) % n; dizi(); };
    dizi(); let p = null; const s = $('.ds', d);
    s.addEventListener('pointerdown', (e) => { if (e.button || !e.isPrimary) return; const x = K[DST.i]; if (!x.contains(e.target)) return; p = { x, x0: e.clientX, y0: e.clientY, t: e.timeStamp, dx: 0, on: false }; });
    s.addEventListener('pointermove', (e) => { if (!p) return; const dx = e.clientX - p.x0; if (!p.on) { if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(e.clientY - p.y0)) return; p.on = true; p.x.classList.add('tut'); s.setPointerCapture(e.pointerId); } p.dx = dx; p.x.style.transform = `translateX(${dx}px) rotate(${dx * .035}deg)`; });
    const birak = (e) => { if (!p) return; const q = p; p = null; if (!q.on) { /* hızlı atışların ardından Chrome bazen dokunuşu tıklamaya çevirmiyor; 120 ms içinde gelmezse biz açarız */ if (e.type === 'pointerup' && e.pointerType === 'touch' && e.timeStamp - q.t < 500) DST.k = setTimeout(() => q.x.isConnected && q.x.click(), 120); return; } q.x.classList.remove('tut'); DST.t = Date.now(); if (e.type === 'pointerup' && (Math.abs(q.dx) > 80 || Math.abs(q.dx) / Math.max(1, e.timeStamp - q.t) > .45)) git(1, q.dx); else q.x.style.transform = ''; };
    s.addEventListener('pointerup', birak); s.addEventListener('pointercancel', birak); s.addEventListener('click', (e) => { clearTimeout(DST.k); if (Date.now() - (DST.t || 0) < 100) { e.stopPropagation(); e.preventDefault(); } }, true);
    d.addEventListener('click', (e) => { const y = e.target.closest('[data-dsy]'); if (y) git(+y.dataset.dsy, 1); else if (e.target.closest('[data-dsl]')) { DST.liste = true; render(); $('#s-yeni')?.scrollIntoView({ block: 'nearest' }); } }); }

  /* lig sonuçlarından hafta hafta sıra. FORM'da henüz olmayan kendi maçlarımız DATA.M'den eklenir; son hafta puan durumuyla aynıdır.
     Her şeyi eşit takımlarda bizimki öne yazılır: sıramız, bizden iyi olan takım sayısının bir fazlasıdır */
  function haftaSira(c) {
    const son = ST[c].r.map((r) => r[0]), F = (FORM[c] || []).filter((r) => r[3] != null && r[4] != null), var_ = new Set(F.map((r) => r[1] + '|' + r[2])), T = {}, R = {};
    M.forEach((m) => { if (m.c !== c || m.fb == null || !m.w) return; const [h, a] = taraf(m); if (!var_.has(h + '|' + a)) F.push([m.w, h, a, m.h ? m.fb : m.op, m.h ? m.op : m.fb]); });
    const W = [...new Set(F.map((r) => r[0]))].sort((a, b) => a - b), ek = (t, a, y) => { const o = T[t] = T[t] || { t, p: 0, f: 0, a: 0 }; o.p += a > y ? 3 : a === y ? 1 : 0; o.f += a - y; o.a += a; };
    W.forEach((w, i) => { F.forEach(([h, a, b, x, y]) => { if (h === w) { ek(a, x, y); ek(b, y, x); } }); (i === W.length - 1 ? son : Object.values(T).sort((a, b) => b.p - a.p || b.f - a.f || b.a - a.a || (b.t === 'Fenerbahçe') - (a.t === 'Fenerbahçe') || son.indexOf(a.t) - son.indexOf(b.t)).map((o) => o.t)).forEach((t, j) => { (R[t] = R[t] || Array(W.length).fill(0))[i] = j + 1; }); });
    return { W, R, son }; }
  let SIS = null, SIC = '';
  function sira() {
    if (pg || tab !== 'puan' || cat === 'ALL' || !ST[cat] || typeof FORM === 'undefined' || $('#s-sira')) return; const { W, R, son } = haftaSira(cat), FB = 'Fenerbahçe', f = R[FB]; if (!f || W.length < 3 || son.some((t) => !R[t])) return; if (SIC !== cat) { SIC = cat; SIS = null; }
    const N = son.length, sa = TEL ? 24 : 27, G = Math.max(250, $('#view').clientWidth - (TEL ? 32 : 40)), L = 22, RR = TEL ? 112 : 170, UST = 14, HH = UST + sa * (N - 1) + 36, x = (i) => L + i * (G - L - RR) / (W.length - 1), y = (s) => UST + (s - 1) * sa, il = f.findIndex(Boolean), a = f[il], b = f[f.length - 1], sr = (n) => TRE(`${n}.`, n + (n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th'));
    const yol = (r) => r.map((v, i) => { if (!v) return ''; if (!i || !r[i - 1]) return `M${x(i).toFixed(1)} ${y(v)}`; const o = ((x(i - 1) + x(i)) / 2).toFixed(1); return `C${o} ${y(r[i - 1])} ${o} ${y(v)} ${x(i).toFixed(1)} ${y(v)}`; }).join(''), nok = (r) => r.map((v, i) => (v ? `<circle cx="${x(i).toFixed(1)}" cy="${y(v)}" r="4"/>` : '')).join('');
    const et2 = TRE(a === b ? `Fenerbahçe ${W.length} hafta sonra da ${b}. sırada` : `Fenerbahçe ${W.length} haftada ${a}. sıradan ${b}. sıraya ${b < a ? 'geldi' : 'indi'}`, a === b ? `Fenerbahçe are still ${sr(b)} after ${W.length} matchdays` : `Fenerbahçe went from ${sr(a)} to ${sr(b)} in ${W.length} matchdays`);
    const ad = (t) => (TEL ? TN(t) : esc(t)), k = document.createElement('section'); k.className = 'card'; k.id = 's-sira';
    k.innerHTML = `<h2>${cat} · ${TRE('hafta hafta sıra', 'position by matchday')}</h2><p class="o" aria-live="polite">${et2}</p><svg viewBox="0 0 ${G} ${HH}" role="group" aria-label="${et2}"><line class="im" y1="4" y2="${HH - 24}"/>${[1, 5, 10, 15, N].filter((q, i, A) => q <= N && A.indexOf(q) === i && (q === N || N - q > 1)).map((q) => `<text class="s" x="13" y="${y(q) + 4}">${q}</text>`).join('')}${W.map((w, i) => (!i || i === W.length - 1 || (w % 4 === 0 && W.length - 1 - i > 1) ? `<text class="w" x="${x(i).toFixed(1)}" y="${HH - 5}">${w}</text>` : '')).join('')}${son.filter((t) => t !== FB).map((t) => `<path class="c" data-t="${esc(t)}" d="${yol(R[t])}"/>`).join('')}<g class="sc"></g><path class="f" d="${yol(f)}"/><g class="f">${nok(f)}</g>${son.map((t, i) => `<g class="a${t === FB ? ' f' : ''}" ${t === FB ? '' : `data-sit="${esc(t)}" role="button" tabindex="0" aria-pressed="false" aria-label="${TRE(`${esc(t)} ile karşılaştır`, `Compare with ${esc(t)}`)}"`}><rect x="${G - RR + 6}" y="${y(i + 1) - sa / 2}" width="${RR - 6}" height="${sa}"/><text x="${G - RR + 12}" y="${y(i + 1) + 4}">${ad(t)}</text></g>`).join('')}</svg><p class="note">${TRE('Takım adına dokununca o takımın çizgisi de belirginleşir.', "Tap a team to highlight its line too.")}</p>`;
    const yer2 = $('#view .ptwin') || $('#view > section.card'); if (!yer2) return; yer2.after(k); const s = $('svg', k), o = $('.o', k), im = $('.im', k); let hf = -1;
    const yaz = () => { if (hf < 0) { im.style.display = 'none'; o.textContent = SIS ? TRE(`${et2}. ${SIS}: şimdi ${R[SIS][W.length - 1]}.`, `${et2}. ${SIS}: now ${sr(R[SIS][W.length - 1])}.`) : et2; return; } im.style.display = ''; im.setAttribute('x1', x(hf)); im.setAttribute('x2', x(hf)); const d = (t) => (R[t][hf] ? `${t} ${sr(R[t][hf])}` : TRE(`${t} oynamadı`, `${t} yet to play`)); o.textContent = `${TRE(`${W[hf]}. hafta`, `Matchday ${W[hf]}`)}: ${[FB, ...(SIS ? [SIS] : [])].map(d).join(', ')}`; };
    const secim = () => { $$('[data-sit]', s).forEach((g) => { const e = g.dataset.sit === SIS; g.classList.toggle('on', e); g.setAttribute('aria-pressed', e); }); $('.sc', s).innerHTML = SIS ? `<path d="${yol(R[SIS])}"/>${nok(R[SIS])}` : ''; yaz(); };
    const im2 = (e) => { const q = s.getBoundingClientRect(), px = (e.clientX - q.left) * G / q.width; const n = px > G - RR + 6 ? -1 : Math.max(0, Math.min(W.length - 1, Math.round((px - L) / (x(1) - x(0))))); if (n !== hf) { hf = n; yaz(); } };
    const tk = (g) => { SIS = SIS === g.dataset.sit ? null : g.dataset.sit; hf = -1; secim(); };
    s.addEventListener('pointermove', im2); s.addEventListener('pointerdown', im2); s.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') { hf = -1; yaz(); } });
    s.addEventListener('click', (e) => { const g = e.target.closest('[data-sit]'); if (g) tk(g); }); s.addEventListener('keydown', (e) => { const g = e.target.closest('[data-sit]'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); tk(g); } });
    if (SIS && !R[SIS]) SIS = null; secim(); }

  /* ---- takım sayfaları ---- */
  function takimBas() { /* takım adı forma numarası gibi */
    const i = $('.card.head .idn'), e = $('#dnf1'); if (!i || cat === 'ALL') return e?.remove(); if (e?.dataset.dn === cat + TEL) return; e?.remove();
    const p = pos(cat, 'Fenerbahçe'), r = p && ST[cat].r[p - 1], l = LIG[cat].split(' · '), gr = l.length > 1, sira = p + (['', 'st', 'nd', 'rd'][p] || 'th') + (gr ? ' in the group' : ' in the league');
    i.insertAdjacentHTML('afterbegin', `<div id="dnf1" data-dn="${cat + TEL}"><b aria-hidden="true">${cat}</b><p>${TEL ? `<b>${r ? TRE(`${gr ? 'Grupta' : 'Ligde'} ${p}., ${r[7]} puan`, `${sira}, ${r[7]} points`) : 'Fenerbahçe ' + cat}</b><span>${esc(l.join(', '))}</span><small>Teknik sorumlu: ${esc(TD0[cat])}</small>` : `<span class="ad">${tb('Fenerbahçe', 'mini')}Fenerbahçe</span>${r ? `<span>${TRE(`<strong>${gr ? 'Grupta' : 'Ligde'} ${p}.</strong> ${r[1]} maçta ${r[7]} puan`, `<strong>${sira}.</strong> ${r[7]} points from ${r[1]} matches`)}</span>` : ''}<small>${esc(l.join(' '))}, ${TRE('teknik sorumlu', 'head coach')} ${esc(TD0[cat])}</small>`}</p></div>`); }
  function siradaki() { /* bilgisayar: sıradaki maç enine kart */
    const c = $('.card.nxc'), u = c && SIRADAKI(cat); if (!u || !tek(c, 't3')) return; const v = VEN(u), g = gunAd(u.d), a = $('.iki', c), n = $('.nxa', c), sc = $('h2 .saatc', c), kn = $$('.nxs small', c).map((e) => e.textContent).find((t) => /TFF/.test(t)), d = document.createElement('div'), T = (o) => `<span>${tb(o, 'mini')}${TN(o)}</span>`, [h, k] = taraf(u); d.className = 'dnnp';
    d.innerHTML = `<div class="z"><p>${TRE(`${g[0]} ${g[1]}`, `${g[1]} ${g[0]}`)}</p>${CNB(u) ? `<b data-lv="${u.id}">${CNS(u, CNB(u))}</b>` : u.t ? `<b>${saat(u)}</b>` : ''}<small>${CDURUM(u) || (u.t ? '' : 'Saat henüz belli değil. ')}${CDURUM(u) ? '<br>' : ''}${haftaNo(u)}</small></div><div class="r"><p class="t">${T(h)}<i>${TRE('karşı', 'v')}</i>${T(k)}</p><p class="v">${v ? `<b>${esc(v.v)}</b> ` : ''}(${TRE(u.h ? 'iç saha' : 'deplasman', u.h ? 'home' : 'away')})${v ? '' : TRE('. Saha bilgisi henüz sitede yok', '. Venue not on the site yet')}</p>${kn ? `<small>${esc(kn)}</small>` : ''}<div class="bb"></div></div>`; $('.bb', d).append(...(a ? a.children : []), ...(n ? n.children : [])); if (sc) $('.z', d).append(sc); c.replaceChildren(d); }
  function ucListe() { if (pg || cat === 'ALL' || tab !== 'genel') return; const L = $$('#view .lb'); if (L.length < 2 || !tek(L[0], 'u5')) return; L[0].classList.add('dnlb'); L.slice(1).forEach((c) => { L[0].append(...c.children); c.remove(); }); $$('.vv', L[0]).forEach((v) => { v.textContent = say(v.textContent); }); }
  function macSaati() { $$('.mrow[data-up]').forEach((b) => { const u = UPS[+b.dataset.up]; if (!u || u.uz || !tek(b, 'h3')) return; const v = $('.vs', b), s = $('.dd small', b); if (v) { v.classList.add('dnst'); v.textContent = saat(u); } if (s) s.textContent = GUNU[pd(u.d).getDay()]; }); }
  function sezon() { /* her maç bir çubuk */
    const z = $('#view .szs'); if (!z || cat === 'ALL' || !tek(z, 'f5')) return; const L = M.filter((m) => m.c === cat && m.fb != null), k = Math.min(TEL ? 12 : 13, (TEL ? 84 : 118) / Math.max(1, ...L.map((m) => Math.abs(m.fb - m.op)))), ad = { W: TRE('Galibiyet', 'win'), D: TRE('Beraberlik', 'draw'), L: TRE('Mağlubiyet', 'loss') };
    z.className = 'dnsz5'; z.removeAttribute('aria-hidden'); z.style.gridTemplateColumns = `repeat(${L.length},minmax(20px,1fr))`; z.innerHTML = L.map((m) => `<button class="dnb" data-m="${m.id}" aria-label="${esc(m.o)} ${SKT(m)}, ${ad[res(m)]}"><b>${m.fb}-${m.op}</b><i class="${res(m)}" style="height:${Math.max(5, Math.abs(m.fb - m.op) * k)}px"></i>${tb(m.o, 'mini')}</button>`).join(''); z.scrollLeft = 9999; }
  function golDakika() { /* attığımız yukarı, yediğimiz aşağı */
    const c = $('#view .bars:not(.mbars)')?.closest('.card'); if (!c) return; const G = $$('.bars', c); if (G.length < 2) return; const [a, b] = G.map((g) => $$(':scope>div', g).map((d) => [+$('b', d).textContent, d.lastChild.textContent])), n = $('.note', c), t = (L) => L.reduce((s, x) => s + x[0], 0), mx = (L) => Math.max(1, ...L.map((x) => x[0])), kb = TEL ? 120 : 170, k = Math.min(kb / mx(a), kb / mx(b), TEL ? 99 : 34), alt = Math.max(...b.map((x) => x[0])) * k + 24, ust = Math.max(...a.map((x) => x[0])) * k + 26;
    c.classList.add('dngl'); c.innerHTML = `<h2>Goller hangi dakikalarda?</h2><p class="l"><span><i></i>${TRE(`${t(a)} attık`, `${t(a)} scored`)}</span><span><i class="y"></i>${TRE(`${t(b)} yedik`, `${t(b)} conceded`)}</span></p><div class="s">${a.map((x, i) => `<div><span class="u" style="height:${ust}px"><b>${x[0]}</b><i style="height:${x[0] * k}px"></i></span><small>${x[1]}</small><span class="a" style="height:${alt}px"><i style="height:${b[i][0] * k}px"></i><b>${b[i][0]}</b></span></div>`).join('')}</div>`; c.append(n); }
  function golLideri() { /* lider büyük fotoğraf; altında maçı, dakikası, 90 dakikadaki golü. Bilgisayarda dört liste yanında */
    const c = $('#view .boards .lb'), r = c && $('.row', c); if (!r || $('#view .dnlk') || !tek(c, 't10')) return; c.classList.add('dnld'); if (cat !== 'ALL') c.classList.add('tk'); const n = r.dataset.p, v = $('.vv', r).textContent, p = players(cat, cpx()).find((q) => q.n === n); r.classList.add('l'); r.innerHTML = `${avi(n, IKNO(n))}<span><b>${v}</b><em>${esc(n)}</em></span>`;
    if (!TEL) { const B = c.parentElement, K = $$(':scope>.lb', B).slice(1, 5), w = document.createElement('div'), y = document.createElement('div'); if (K.length < 4) return; w.className = 'dnlk dnes'; y.className = 'y'; B.before(w); w.append(c, y); y.append(...K); K.forEach((k) => { const R = $$('.row', k); k.classList.add('dnkc'); if (R.length === 5) R[4].remove(); R.forEach((r) => { const x = $('.vv', r); x.textContent = vir(x.textContent); }); }); }
    if (p) r.insertAdjacentHTML('afterend', `<div class="dnlz"><span><b>${p.mp}</b>${et(p.mp, 'maç', 'match', 'matches')}</span><span><b>${say(p.min)}</b>${et(p.min, 'dakika', 'minute', 'minutes')}</span><span><b>${vir(p.g90.toFixed(2))}</b>${TRE('90 dakikada gol', 'goals per 90')}</span></div>`); }
  function turkceSayi() { $$('#view :is(.ptn b,.pn)').forEach((e) => e.childNodes.forEach((n) => { if (n.nodeType === 3 && n.data.includes('Küçükosman')) n.data = kir(n.data); })); $$('#view .lb .vv').forEach((v) => { if (/^\d{4,}$/.test(v.textContent)) v.textContent = say(v.textContent); }); if (EN) return; [...$$('#view .szn b,#view .lb .vv,#view .big b,#view .kt td,#view .cmq b'), ...$$('#view .kv').filter((k) => /yüzdesi|başına/.test(k.textContent)).map((k) => $('b', k))].forEach((e) => { const h = e.children.length === 1 && e.firstElementChild.tagName === 'B' ? e.firstElementChild : e; if (h.children.length) return; const s = h.textContent, y = s.replace(/^(\d+)%$/, '%$1').replace(/^(\d+)\.(\d{1,2})$/, '$1,$2'); if (y !== s) h.textContent = y; }); }

  /* ---- maç sayfası ---- */
  function form() { const h = { W: TRE('G', 'W'), D: TRE('B', 'D'), L: TRE('M', 'L') }; $$('.card:has(>.frow)').forEach((c) => { if (!tek(c, 'p9')) return; c.classList.add('dnhf'); $$('.fm', c).forEach((b) => b.lastElementChild.insertAdjacentHTML('beforebegin', `<i>${h[b.classList.contains('W') ? 'W' : b.classList.contains('L') ? 'L' : 'D']}</i>`)); }); }
  function macOyuncusu() { $$('.motw').forEach((w) => { if (!tek(w, 't6')) return; if (w.children.length === 1) w.classList.add('bir'); $$('small', w).forEach((s) => { s.textContent = s.textContent.replace(/ · /g, ', '); }); }); }

  /* ---- oyuncu sayfası ---- */
  function yol() { /* Geri düğmesinin yanında oyuncunun en çok oynadığı takım ve kadrosu */
    const n = $('#view .pgnav'); if (!pg.n || !tek(n, 'p7')) return; const k = {}; A.forEach((a) => { if (a.p !== pg.n) return; const c = MID[a.m].c; k[c] = (k[c] || 0) + (a.min || 0) + 1; }); const c = Object.keys(k).sort((a, b) => k[b] - k[a])[0] || [...(players('ALL').find((p) => p.n === pg.n)?.cats || [])][0]; if (!c) return;
    $('.back', n).insertAdjacentHTML('afterend', `<span class="dnyol">${TEL ? '' : '<button class="dnb" data-go="ALL">Ana sayfa</button><i>/</i>'}<button class="dnb" data-go="${c}">Fenerbahçe ${c}</button><i>/</i><button class="dnb" data-dnkd="${c}">Kadro</button>${TEL ? '' : `<i>/</i><span>${esc(pg.n)}</span>`}</span>`); }
  function forma() { /* bilgisayar: büyük fotoğraf, arkada dev forma numarası */
    const c = $('#view .phd'); if (!tek(c, 'f3')) return; const n = pg.n, P = players('ALL').find((p) => p.n === n), no = String(IKNO(n) || P.no || ''), r = $('.rpl', c), tg = $('.tags', c), y = $('.tg:not(.up)', tg || c), i = document.createElement('div'), u = document.createElement('div'); c.classList.add('dnfp'); i.className = 'dnic'; i.append($('h1', c));
    i.insertAdjacentHTML('beforeend', `<p>${['Fenerbahçe ' + yasSira(P.cats).join(', '), POS[n] ? PNF(n).toLocaleLowerCase(LC) : '', y ? y.textContent.trim() : ''].filter(Boolean).join(', ')}</p>`); if (y) y.remove(); if (tg && tg.children.length) i.append(tg); i.append(r); u.className = 'us1'; u.innerHTML = `<b class="n${no.length > 1 ? ' iki' : ''}" aria-hidden="true">${no}</b>${avi(n, no, 'av')}`; u.append(i); c.replaceChildren(u); }
  function sayilar() { /* sezon sayıları ve gol attığı maçlar */
    const g = $('#view .card:not(.phd) .ppn[data-pp="l"] .big'), n = pg.n, P = g && players('ALL').find((p) => p.n === n); if (!P) return; const l = g.closest('.ppn'), m = $('.ppn[data-pp="m"]', g.closest('.card')), mc = (k) => TRE(`${k} maç`, `${k} ${+k === 1 ? 'match' : 'matches'}`);
    const ortak = [(k) => et(k, 'maç', 'match', 'matches'), (k) => et(k, 'ilk 11', 'start', 'starts'), (k) => et(k, 'dakika', 'minute', 'minutes'), ...(POS[n] === 'KL' ? [() => TRE('yediği gol', 'conceded'), (k) => et(k, 'gol yemediği maç', 'clean sheet', 'clean sheets'), () => TRE('maç başına yediği', 'conceded per match')] : [(k) => et(k, 'gol', 'goal', 'goals'), () => TRE('90 dakikada gol', 'goals per 90')])], milli = [ortak[0], (k) => et(k, 'gol', 'goal', 'goals'), () => TRE('galibiyet-beraberlik-mağlubiyet', 'wins-draws-losses')];
    const ciz = (k, ad) => { const V = $$(':scope>div>b', k).map((b) => b.textContent), H = V.map((a, i) => { if (ad) return [a, ad[i](a)]; if (i === V.length - 1) { const [y, r] = a.split('/'); return +r ? [a, TRE('sarı/kırmızı kart', 'yellow/red cards')] : [y, et(y, 'sarı kart', 'yellow card', 'yellow cards')]; } return [i === 2 ? say(a) : vir(a), ortak[i](a)]; }); return `<div class="dnsc" style="--n:${H.length}">${H.map(([a, b]) => `<span><b>${a}</b>${b}</span>`).join('')}</div>`; };
    const cats = yasSira(P.cats), K = P.mp && cats.length > 1 ? cats.map((k) => [k, players(k).find((p) => p.n === n)]).filter((q) => q[1] && q[1].mp).map(([k, q]) => `${k}: ${mc(q.mp)}, ${say(q.min)} ${et(q.min, 'dakika', 'minute', 'minutes')}${q.g ? ', ' + golS(q.g) : ''}`) : [];
    const G = {}; DATA.G.forEach((x) => { if (x.pid === n && !x.own && MID[x.m]) G[x.m] = (G[x.m] || 0) + 1; }); const L = Object.keys(G).map((i) => MID[i]).sort((a, b) => pd(b.d) - pd(a.d)), ue = $$('.big', l)[1], UE = ue ? ciz(ue) : '', LG = P.mp ? ciz(g) : `<p class="dnnt">${TRE('Bu sezon henüz lig maçı yok.', 'No league matches yet this season.')}</p>`;
    l.innerHTML = `<h2>${TRE('Lig, 2026-27', 'League, 2026-27')}</h2>${LG}${K.length > 1 ? `<p class="dnnt">${K.join('; ')}</p>` : ''}${L.length ? `<div class="dnga"><p>${TRE('Gol attığı maçlar', 'Matches with a goal')}</p><div>${L.map((q) => `<button class="dnb" data-m="${q.id}">${tb(q.o, 'mini')}<span><b>${TN(q.o)}</b><small>${KT(q.d)}${G[q.id] > 1 ? ', ' + golS(G[q.id]) : ''}</small></span></button>`).join('')}</div></div>` : ''}${UE ? `<h2 class="ue">UEFA Gençlik Ligi</h2>${UE}` : ''}`;
    const mb = m && $('.big', m); if (mb) { const MK = $$('tbody tr', m).map((t) => { const d = [...t.children].map((q) => q.textContent.trim()); return `${d[0]}: ${mc(d[1])}${d[2] ? ', ' + golS(d[2]) : ''}`; }).join('; '); m.innerHTML = `<h2>Milli takım</h2>${ciz(mb, milli)}<p class="dnnt">${MK}</p>`; } }
  function kariyer() { /* bilgisayar: kariyer yolu soldan sağa */
    const K = $('#kmk .ktl'); if (!tek(K, 'f7')) return; const T = $$('.kti', K); T.forEach((t, j) => { const b = $('b', t), s = $('small', t), i = b.textContent.indexOf(' · '); let ta = i > 0 ? b.textContent.slice(0, i) : '', ad = i > 0 ? b.textContent.slice(i + 3) : b.textContent;
      if (j === T.length - 1) { const m = s && s.textContent.match(/^(U\d+): ([^:]+)$/); ta = 'Bugün'; if (m) { ad = m[2].replace(/ · /g, ', '); s.textContent = m[1]; } } b.insertAdjacentHTML('beforebegin', `<span class="ta">${esc(ta)}</span>`); b.textContent = ad; }); }
  function macTablosu() { /* dakika çubuğu maç satırında; ayrı dakika grafiği kalkar */
    const t = $('#view .pmt.pml'); if (t) {
      const S = $$('tbody tr', t).map((r) => { const u = 'u' in r.dataset; return [r, u, u ? UM.find((x) => x.id === r.dataset.u) : MID[r.dataset.m]]; }).filter((x) => x[2]), COK = new Set(S.map(([, u, m]) => (u ? 'UYL' : m.c))).size > 1;
      const R = S.map(([r, u, m]) => { const d = $$(':scope>td', r), du = !u && (m.c === 'U14' || m.c === 'U15') ? 80 : 90, a = (u ? UA : A).find((x) => x.m === m.id && x.p === pg.n), g = d[5].textContent.trim(), kr = d[6].innerHTML, dk = a && a.pl ? a.min : 0, c = u ? 'UYL' : m.c, cb = `<i style="width:${Math.min(100, dk / du * 100)}%"></i>`, dy = !a ? 'Kadro yok' : dk ? TRE(dk + ' dk', dk + ' min') : 'Oynamadı', sk = `<b class="s ${m.fb == null ? '' : res(m)}">${m.fb == null ? '?' : SKT(m)}</b>`, at = `<button class="dnb" data-${u ? 'u' : 'm'}="${m.id}">`;
        return TEL ? `${at}<span class="t">${KT(m.d)}<i>${c}</i></span>${tb(m.o, 'mini')}<span class="o"><span><b>${TN(m.o)}</b>${g ? `<em>${golS(g)}</em>` : ''}${kr.trim() ? `<span class="k">${kr}</span>` : ''}</span><span class="c"><i>${cb}</i><small>${dy}</small></span></span>${sk}</button>`
          : `${at}<span class="t">${KT(m.d)}${COK ? ` <i>${c}</i>` : ''}</span>${tb(m.o, 'mini')}<span class="o"><b>${TN(m.o)}</b> <small>${TRE(m.h ? 'iç saha' : 'deplasman', m.h ? 'home' : 'away')}</small></span>${sk}<i class="c">${cb}</i><span class="dk">${dy}${dk && !a.xi ? `<small>, ${TRE('girdi', 'on')} ${a.in}'</small>` : ''}</span><b>${g}</b><span class="kr">${kr}</span></button>`; });
      const d = document.createElement('div'); d.className = TEL ? 'dnmt' : 'dnmp'; d.innerHTML = (TEL ? '' : `<div class="bas"><span>Tarih</span><span></span><span>Rakip</span><span>Skor</span><span>Süre</span><span></span><span>${TRE('Gol', 'G')}</span><span>Kart</span></div>`) + R.join(''); t.closest('.scroll').replaceWith(d); }
    $('#kmk .mbars')?.closest('.card').remove(); }

  /* ---- karşılaştırma ---- */
  function oneri() { /* aynı takımdan, aynı mevkiden üç öneri */
    const k = $('#view .kadd'); if (!KAR.length || !tek(k, 'p4')) return; const P = players('ALL'), S = KAR.map((n) => P.find((p) => p.n === n)).filter(Boolean), pu = (p) => S.reduce((t, s) => t + (POS[s.n] === POS[p.n] ? 2 : 0) + ([...p.cats].some((c) => s.cats.has(c)) ? 1.5 : 0), 0);
    const L = P.filter((p) => !KAR.includes(p.n) && p.mp > 0 && POS[p.n] !== 'AY').map((p) => [pu(p), p]).sort((a, b) => b[0] - a[0] || b[1].min - a[1].min).slice(0, 3); if (!TEL) k.classList.add('dnkd');
    k.insertAdjacentHTML('beforeend', `<div class="dnek">${TEL ? '' : `<span>${TRE('Öneriler:', 'Suggestions:')}</span>`}${L.map(([, p]) => `<button data-kar="${esc(p.n)}" aria-label="${TRE(`${esc(p.n)} ekle`, `Add ${esc(p.n)}`)}">+ ${esc(TEL ? KAD(p.n) : p.n)}</button>`).join('')}</div>`); }
  function kiyas() { /* eşit sütunlar, farklar çubukla */
    const w = $('#view .kscroll'); if (!tek(w, 't8')) return; const t = $('.kt', w), N = $$('thead td .kpl', t).map((b) => b.dataset.p), R = $$('tbody tr', t).map((r) => [r.firstElementChild.textContent, ...$$('td', r).map((d) => d.textContent.trim())]);
    w.innerHTML = `<div class="dnkt" style="--n:${N.length}"><span></span>${N.map((n) => { const a = n.split(' '), s = a.pop(); return `<div class="b"><button class="kx" data-krm="${esc(n)}" aria-label="${TRE(`${esc(n)} çıkar`, `Remove ${esc(n)}`)}">✕</button><button class="dnb" data-p="${esc(n)}">${avi(n, IKNO(n), 'av')}${TEL ? `<b>${esc(a.join(' '))}</b><small>${kir(esc(s))}</small>` : `<b>${kir(esc(n))}</b>`}</button></div>`; }).join('')}${R.map((r, i) => { const v = r.slice(1).map((x) => parseFloat(x.replace(',', '.')) || 0), m = Math.max(...v), c = i > 1 && !/kart|card/i.test(r[0]), es = v.every((x) => x === m); /* ilk iki satır kategori ve mevki */
      return `<span class="l">${r[0]}</span>${r.slice(1).map((x, j) => `<div class="d${c && !es && m > 0 && v[j] === m ? ' e' : ''}"><b>${esc(/^\d{4,}$/.test(x) ? say(x) : vir(x))}</b>${c ? `<i style="width:${m ? v[j] / m * 100 : 0}%"></i>` : ''}</div>`).join('')}`; }).join('')}</div>`;
    const q = w.nextElementSibling; if (q?.matches('.note')) q.textContent = q.textContent.replace('Sarıyla işaretli', 'Sarı'); }

  /* ---- haftanın özeti ---- */
  function oneCikan() { const k = $('#hone .kml'); if (!tek(k, 'u9')) return; const R = $$('.kmr', k).map((b) => [b.dataset.p, $('small', b).textContent, b.dataset.i === 'yildiz']), a = R.filter((r) => r[2]), b = R.filter((r) => !r[2]);
    k.classList.add('dnon'); k.innerHTML = `${a.length ? `<p>${TRE('Maçın oyuncusu seçilenler', 'Players of the match')}</p><div class="y">${a.map(([n, t]) => `<button class="dnb" data-p="${esc(n)}">${avi(n, IKNO(n))}<b>${esc(n)}</b><small>${esc(t.split(' · ').pop())}</small></button>`).join('')}</div>` : ''}${b.length ? `<div class="d">${b.map(([n, t]) => `<button class="dnb" data-p="${esc(n)}"><b>${esc(n)}</b><span>${esc(t.replace(' · ', ', '))}</span></button>`).join('')}</div>` : ''}`; }
  function sorular() { const C = $$('#view>.sssg'); if (!C.length || !tek(C[0], 'u10')) return; const d = document.createElement('div'), S = [document.createElement('div'), document.createElement('div')], b = [0, 0], L = C.map((c) => [c, c.offsetHeight]); d.className = 'dnss'; d.append(...S); C[0].before(d); L.forEach(([c, h]) => { const i = b[0] <= b[1] ? 0 : 1; S[i].append(c); b[i] += h; }); }

  /* bilgisayarda arama ne aradığını söyler ("/" tuşuyla açılır), sosyal simgelerin yerinde Bildirimler */
  /* yazı boyutu büyütülmüş telefonda takım adları sığmıyorsa saat ya da skor üste, iki takım altına geçer */
  const darOl = (e) => { e.classList.remove('dar'); e.classList.toggle('dar', TEL && e.scrollWidth > e.clientWidth + 1); }, DARO = new ResizeObserver((L) => L.forEach((x) => darOl(x.target)));
  document.fonts?.addEventListener?.('loadingdone', () => dar()); addEventListener('load', () => dar()); /* yazı tipi ya da stil geç inerse yeniden ölç */
  function dar() { DARO.disconnect(); $$('.upt,.nx,.pdg,.hfbg,.hfs,.pgnav,.flinks').forEach((e) => DARO.observe(e)); }
  /* arama kutusunda ne aranabileceği yazar; dar telefonda sığan en uzun yazı seçilir */
  let IPG = null;
  function ipucu(q, L) { const c = document.createElement('canvas').getContext('2d'), s = getComputedStyle(q), en = q.offsetWidth - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight) - 3; c.font = `500 ${getComputedStyle(q, '::placeholder').fontSize} Inter,sans-serif`; return L.find((x) => c.measureText(x).width <= en) || L[L.length - 1]; }
  function ustBar() { const q = $('#q'); const ipU = EN ? ['Search players, teams, matches', 'Players, teams, matches', 'Players, matches', 'Find'] : ['Oyuncu, takım ya da maç ara', 'Oyuncu, takım, maç ara', 'Oyuncu, takım, maç', 'Oyuncu, maç ara', 'Oyuncu ara', 'Ara'], ipYaz = () => { q.placeholder = ipucu(q, ipU); }; IPG?.disconnect(); if (TEL) { IPG = new ResizeObserver(ipYaz); IPG.observe(q); document.fonts?.ready.then(ipYaz); } q.placeholder = TEL ? ipucu(q, ipU) : TRE('Oyuncu, takım ya da maç ara', 'Search players, teams or matches'); if (TEL || $('#dnbl')) return; $('.brand .search').insertAdjacentHTML('beforeend', '<kbd id="dnkb" aria-hidden="true">/</kbd>'); $('.brand .soc').insertAdjacentHTML('beforebegin', `<button id="dnbl" data-bilac>${cizgi('<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20.500h4"/>', 20)}Bildirimler</button>`); }

  const v = document.getElementById('view'), oku = new MutationObserver(() => DZ());
  DZ = () => { oku.disconnect(); const S = pg ? pg.k : 't';
    const L = S === 't' ? [skor, sonraki, deste, yeniler, takvim, sira, fikstur, takimBas, ucListe, macSaati, sezon, golDakika, golLideri, ...(TEL ? [] : [oylama, yaris, siradaki])] : S === 'm' ? [macOyuncusu, ...(TEL ? [] : [form])] : S === 'p' ? [yol, macTablosu, sayilar, ...(TEL ? [] : [forma, kariyer])] : S === 'k' ? [oneri, kiyas] : S === 'h' ? [oneCikan] : TEL ? [] : [sorular];
    for (const f of [...L, turkceSayi, dar]) try { f(); } catch (e) { console.error('düzen', f.name, e); } /* bir kart bozulursa eski hâliyle kalsın */
    if (!TEL && !pg && tab === 'maclar') $('#view>.grid')?.classList.add('dnyp');
    oku.observe(v, { childList: true, subtree: true }); };
  document.addEventListener('click', (e) => { const T = (s) => e.target.closest(s), o = T('[data-dnkay]'), kd = T('[data-dnkd]'), z = T('[data-dnsz],[data-dnyr]');
    if (o) { const k = $(`[data-dnkd2="${$('.ssa')?.getAttribute('aria-expanded') === 'true' ? 'tabela' : 'skor'}"]`); k?.scrollBy({ left: +o.dataset.dnkay * k.clientWidth * .8, behavior: RM() ? 'instant' : 'smooth' }); }
    else if (T('[data-ssa]')) setTimeout(() => { kayYer('tabela'); kayYer('skor'); }, 0);
    else if (kd) { const k = kd.dataset.dnkd; go(k); tab = 'kadro'; render(); scrollTo(0, 0); }
    else if (z) { const y = 'dnyr' in z.dataset; if (y) yer = z.dataset.dnyr; else suz = z.dataset.dnsz; const t = document.createElement('div'); t.innerHTML = fikListe(); $('.fkl').replaceWith(t.firstElementChild); DZ(); $(y ? `[data-dnyr="${yer}"]` : `[data-dnsz="${suz}"]`)?.focus({ preventScroll: true }); } });
  document.addEventListener('keydown', (e) => { if (e.key === '/' && !TEL && !e.ctrlKey && !e.metaKey && !e.target.closest('input,textarea,select,[contenteditable]') && !$('dialog[open]')) { e.preventDefault(); $('#q').focus(); } });
  MQ.addEventListener('change', () => { TEL = MQ.matches; ustBar(); render(); });
  if (DEN && !EN) { /* deneme turu: ilgili sayfaya götürür */
    window.FKF = (k) => { if (HF !== k) { HF = k; render(); } };
    const d = document.createElement('script'); d.src = '/testtur.js'; d.dataset.m = (SIRADAKI('ALL') || {}).id || ''; document.head.append(d);
  }
  ustBar(); DZ();
}
}
