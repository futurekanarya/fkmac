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
const LOGO={'Fenerbahçe':'fb','Beşiktaş':'bjk','Galatasaray':'gs','Başakşehir':'bas','Eyüpspor':'eyp','Esenler Erokspor':'erk','Erzurumspor':'erz','Göztepe':'gzt','Ümraniyespor':'umr','Alanyaspor':'als','Amedspor':'amd','Rizespor':'riz','Çorum FK':'cor','Gaziantep FK':'gfk','Gençlerbirliği':'gb','Kasımpaşa':'kas','Kocaelispor':'koc','Konyaspor':'kon','Samsunspor':'sam','Trabzonspor':'ts','Roma':'roma','Liverpool':'liv','Aston Villa':'avl','Slavia Prag':'sla','Shakhtar Donetsk':'sha','LASK':'lask','Barcelona':'bar','Real Madrid':'rm','Arsenal':'ars','Napoli':'nap','Atlético Madrid':'atm','Villarreal':'vil','Real Betis':'bet','Feyenoord':'fey','PSV':'psv','Porto':'por','Sporting CP':'scp','Club Brugge':'bru','Viking':'vik','Bodø/Glimt':'bod','Lens':'lens','PSG':'psg','Lille':'lil','Dortmund':'bvb','Stuttgart':'vfb','Bayern Münih':'fcb','RB Leipzig':'rbl','Manchester City':'mci','Manchester United':'mun','AEK Atina':'aek','Como':'como','Inter':'int','Fatih Karagümrük':'fkg','Pendikspor':'pen','İstanbulspor':'ist','Bursaspor':'bur','Sakaryaspor':'sak','Sarıyer':'sar','Slovan Bratislava':'slo','Sabah':'sab'};
const tb=(n,cls='tb')=>LOGO[n]?`<span class="${cls} img"><img src="logos/${LOGO[n]}.webp" alt="${esc(n)}" width="128" height="128" loading="lazy" decoding="async"></span>`:`<span class="${cls}">${esc(ini(n))}</span>`;
let cat='U19',tab='genel',open={};
const PH={'Toprak Kök':'toprak','Galip Efe Aydın':'galip','Yunus Emre Alkan':'yunus','Ayaz Özbuğutu':'ayaz','Kuzey Sapaz':'u19_kuzey','Ömer Yiğit Tiryakigil':'u19_omer','Doruk Özsaraç':'u19_doruk','Ercan Tuncel':'u19_ercan','Üveys Yasir Satık':'u19_uveys','Efe Yılmaz':'u19_efey','Güner Ekici':'u19_guner','Mustafa Serhan Kök':'u19_serhan','Emin Eren Sayar':'u19_eren','Alaettin Ekici':'u19_alaettin','Çağrı Hakan Balta':'u19_cagri','Gökmen Özdemir':'u19_gokmen','Ercüment Sancaklı':'u19_ercument','Yağız Bedirhan Korkmaz':'u19_bedirhan','Baran Yolaçan':'u19_baran','Adnan Efe Fettahoğlu':'u19_efef','Ali Demirbilek':'u19_ali'};
const avi=(n,no,cls='av',st='')=>PH[n]?`<span class="${cls} ph"${st?` style="${st}"`:''}><img src="photos/${PH[n]}.webp" alt="" width="160" height="160" loading="lazy" decoding="async"></span>`:`<span class="${cls}"${st?` style="${st}"`:''}>${no||esc(ini(n))}</span>`;
const LU={U19:{f:'4-3-3',L:[[1],[19,4,15,3],[10,5,8],[16,9,17]]},U17:{f:'4-3-3',L:[[1],[22,4,6,3],[8,10,30],[9,28,7]]},U16:{f:'4-3-3',L:[[1],[2,4,22,24],[8,6,30],[11,23,16]]},U15:{f:'4-3-3',L:[[1],[15,18,4,3],[6,8,14],[2,30,10]]}};
const byNo=(c,no)=>{const k={};A.forEach(a=>{if(a.no===no&&MID[a.m].c===c)k[a.p]=(k[a.p]||0)+1});return(Object.entries(k).sort((x,y)=>y[1]-x[1])[0]||[''])[0]};
function lineupCard(c){
  const u=LU[c];if(!u)return'';const P=players(c,GC(c)),st=n=>P.find(p=>p.n===n)||{xi:0,g:0};
  const rows=u.L.slice().reverse().map(line=>`<div class="ln">${line.slice().reverse().map(no=>{const n=byNo(c,no),q=st(n);return n?`<button class="pp" data-p="${esc(n)}">${avi(n,no,'pa')}<span class="pi"><i class="xi">${q.xi} maç</i>${q.g?`<i>⚽ ${q.g}</i>`:''}</span><span class="pn"><b>${no}</b> ${esc(n.split(' ').slice(-1)[0])}</span></button>`:''}).join('')}</div>`).join('');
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
  document.getElementById('bcat').textContent=cat==='ALL'?'FB':cat;
  document.getElementById('hcat').textContent=cat==='ALL'?'Akademi':cat;
  document.getElementById('hlig').textContent=cat==='ALL'?'Tüm yaş kategorileri · 2026-27':LIG[cat]+' · 2026-27 · Teknik sorumlu: '+TD0[cat];
  document.getElementById('cats').innerHTML=[...CATS,'ALL'].map(c=>`<button class="cat${c===cat?' on':''}" data-c="${c}" aria-pressed="${c===cat}">${c==='ALL'?'Tümü':c}</button>`).join('');
  const T=[['genel','Genel bakış'],['puan','Puan durumu'],['maclar','Maçlar'],['kadro','Kadro'],['oyuncu','Oyuncu istatistikleri'],['takim','Takım istatistikleri']];
  if(tab==='uyl')tab='puan';
  document.getElementById('tabs').innerHTML=T.map(([k,l])=>`<button class="tab${k===tab?' on':''}" data-t="${k}"${k===tab?' aria-current="page"':''}>${l}</button>`).join('');
}
const CNAME=m=>m.uyl?'UEFA Gençlik Ligi':LIG[m.c];
const CL=(m,cls='cl')=>`<img class="${cls}" src="logos/${m.uyl?'c-uyl':'c-tff'}.webp" alt="${esc(CNAME(m))}" title="${esc(CNAME(m))}" width="128" height="128" loading="lazy" decoding="async">`;
let mcomp='all';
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
  const show=n||(all?L.length:5);
  return`<section class="card lb"><h2>${t} ${n?`<button class="lnk" data-t="oyuncu">Tümü</button>`:`<span style="font-size:12px;color:var(--mute);font-weight:500">${cap||''}</span>`}</h2>${L.slice(0,show).map((p,i)=>`<button class="row" data-p="${esc(p.n)}"><span class="rk">${i+1}</span>${avi(p.n,p.no)}<span class="nm">${esc(p.n)}<small>${[...p.cats].sort().join(', ')}</small></span><span class="vv">${fmt(p)}</span></button>`).join('')||'<p class="note">Veri yok.</p>'}${!n&&L.length>5?`<button class="lnk" data-more="${k+c}">${all?'Daha az':'Tümünü gör ('+L.length+')'}</button>`:''}</section>`;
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
    return`<div class="grid"><div>${nextCard('ALL')}${recent('ALL')}${seasonPlayers('ALL')}</div>
    <div>${board('ALL','g','Golcüler <small style="font-size:12px;color:var(--mute);font-weight:500">lig + UEFA</small>',p=>p.g,p=>p.g>0,'',5,'all')}${board('ALL','min','En çok dakika',p=>p.min,p=>p.min>0,'',3,'all')}${venue()}</div></div>`;
  }
  return`<div class="grid"><div>${nextCard(cat)}${recent(cat)}${difficulty(cat)}${lineupCard(cat)}${seasonPlayers(cat)}</div>
  <div>${board(cat,'g','Golcüler'+(GC(cat)==='all'?' <small style="font-size:12px;color:var(--mute);font-weight:500">lig + UEFA</small>':''),p=>p.g,p=>p.g>0,'',3,GC(cat))}${board(cat,'min','En çok dakika',p=>p.min,p=>p.min>0,'',3,GC(cat))}${board(cat,'xi','En çok ilk 11',p=>p.xi,p=>p.xi>0,'',3,GC(cat))}${coach(cat)}${venue()}</div></div>`;
}
function puan(){const cs=cat==='ALL'?CATS:[cat];return cs.map(c=>`<section class="card"><h2>${LIG[c]}</h2>${tableHTML(c,false)}</section>`+(c==='U19'?`<section class="card"><h2>UEFA Gençlik Ligi 2026/27 <span style="font-size:12px;color:var(--mute);font-weight:500">lig aşaması · 5. hafta sonu</span></h2>${uylTable(false)}</section>`:'')).join('')}
function mrow(m,up){
  const h=m.h?'Fenerbahçe':m.o,a=m.h?m.o:'Fenerbahçe';
  const mid=up?`<span class="tim">${esc(m.t)}</span>`:`<span class="sc ${res(m)}">${m.fb==null?'?':m.h?m.fb+' - '+m.op:m.op+' - '+m.fb}</span>`;
  return`<button class="mrow" ${up?'':`${m.uyl?'data-u':'data-m'}="${m.id}"`}><span class="dt" title="${day(m.d)} ${m.d}${m.w?' · '+m.w+'. hafta':''}">${CL(m)}<span class="dd"><b>${+m.d.slice(0,2)}</b><small>${day(m.d)}${cat==='ALL'?' · '+m.c:''}${up&&m.n?'<em>ertelendi</em>':''}</small></span></span><span class="h ${m.h?'me':''}">${esc(h)}</span><span class="mid">${mid}</span><span class="a ${m.h?'':'me'}">${esc(a)}</span></button>`;
}
function maclar(){
  const f=x=>cat==='ALL'||x.c===cat;
  const byMon=(L,up)=>{let out='',cur='';L.forEach(m=>{const[,mm,yy]=m.d.split('.');const k=AY[+mm-1]+' '+yy;if(k!==cur){out+=`<div class="mon">${k}</div>`;cur=k}out+=mrow(m,up)});return out};
  const fc=x=>mcomp==='all'||(mcomp==='uyl'?!!x.uyl:!x.uyl),hasU=cat==='U19'||cat==='ALL';
  const U=UPS.filter(f).filter(x=>!hasU||fc(x)),P=allM(cat).slice().reverse().filter(x=>!hasU||fc(x));
  const mchips=hasU?`<div class="ctab">${[['all','Tümü'],['lig',cat==='ALL'?'Ligler':'U19 PAF Ligi'],['uyl','UEFA Gençlik Ligi']].map(([k,l])=>`<button class="cat${mcomp===k?' on':''}" data-mcomp="${k}" aria-pressed="${mcomp===k}">${k==='uyl'?'<img class="cl xs" src="logos/c-uyl.webp" alt="" width="128" height="128">':k==='lig'?'<img class="cl xs" src="logos/c-tff.webp" alt="" width="128" height="128">':''}${l}</button>`).join('')}</div>`:'';
  return`${mchips}<div class="grid"><div><section class="card"><h2>Gelecek maçlar</h2>${U.length?byMon(U,true):'<p class="note">Planlanmış maç yok.</p>'}</section><section class="card"><h2>Oynanan maçlar</h2>${byMon(P,false)}</section></div><div>${cat==='ALL'?'':recent(cat)}${cat==='ALL'?'':`<section class="card"><h2>Puan durumu <button class="lnk" data-t="puan">Tam tablo</button></h2>${tableHTML(cat,true)}</section>`}</div></div>`;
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
function uylTable(snip){
  const R=UYL.ST,i=R.findIndex(r=>r[0]==='Fenerbahçe');let rows=R.map((r,k)=>[k+1,...r]);
  if(snip){const st=Math.max(0,Math.min(i-2,R.length-5));rows=rows.slice(st,st+5)}
  return`<div class="scroll"><table class="${snip?'snip':''}"><thead><tr><th>#</th><th>Takım</th><th>O</th><th class="hide-s">G</th><th class="hide-s">B</th><th class="hide-s">M</th><th>+/-</th><th>Av</th><th>P</th></tr></thead><tbody>${rows.map(([p,t,o,g,b,m,a,y,pt])=>`<tr class="${t==='Fenerbahçe'?'us':''}"${p===22&&!snip?' style="box-shadow:inset 0 -2px var(--yel)"':''}><td>${p}</td><td><span class="tnm">${tb(t,'mini')}${esc(t)}</span></td><td>${o}</td><td class="hide-s">${g}</td><td class="hide-s">${b}</td><td class="hide-s">${m}</td><td>${a}-${y}</td><td>${a-y>0?'+':''}${a-y}</td><td><b>${pt}</b></td></tr>`).join('')}</tbody></table></div><p class="note">${esc(UYL.note)}${snip?'':' Sarı çizgi: tur atlama sınırı.'} Kaynak: fr12.nl, 5. hafta sonu.</p>`;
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
function showUyl(id){
  stack.push(['u',id]);const m=UYL.M.find(x=>x.id===id),h=m.h?'Fenerbahçe':m.o,aw=m.h?m.o:'Fenerbahçe',hs=m.h?m.fb:m.op,as=m.h?m.op:m.fb;
  openSheet(`<div class="ph"><button class="back" id="bk">← Geri</button><p style="margin-top:12px" class="shc">${CL({uyl:1},'cl sm')}${m.w}. hafta · ${day(m.d)} ${m.d}${m.t?' '+esc(m.t):''}</p>
  <div class="score"><div class="tm">${tb(h)}${esc(h)}</div><div><div class="s">${hs} - ${as}</div><div class="d" style="color:var(--mute);font-size:12px;margin-top:4px">Maç sonu</div></div><div class="tm">${tb(aw)}${esc(aw)}</div></div></div>
  <div class="pb"><section class="card"><h2>Goller</h2><div class="tl"><div class="ax"></div>${m.g.map(g=>`<div class="g ${g[2]?'us':'th'}" style="left:${Math.min(97,Math.max(3,g[0]/90*100))}%">${g[2]?g[0]+"'<i></i>":"<i></i>"+g[0]+"'"}</div>`).join('')}</div>
  ${m.g.map(g=>`<div class="ev"><span class="m">${g[0]}'</span><span>${g[2]?'<b>'+esc(g[1])+'</b>':esc(g[1])}${g[3]?`<span class="tag">${esc(g[3])}</span>`:''}</span><span style="margin-left:auto;color:var(--mute);font-size:12px">${g[2]?'Fenerbahçe':esc(m.o)}</span></div>`).join('')}</section>
  ${(()=>{const ap=UA.filter(x=>x.m===m.id),nOf=n=>{const k={};A.forEach(a=>{if(a.p===n&&a.no&&MID[a.m].c==='U19')k[a.no]=(k[a.no]||0)+1});return(Object.entries(k).sort((x,y)=>y[1]-x[1])[0]||[''])[0]};
   const gl=n=>m.g.filter(g=>g[2]&&g[1]===n).length,cd=n=>m.c.filter(c=>c[1]===n).map(c=>` <span class="${c[2]==='sarı'?'yc':'rcd'}"></span>`).join('');
   const pr=(a,lab)=>`<button data-p="${esc(a.p)}"><span class="no">${nOf(a.p)}</span><span>${esc(a.p)}${gl(a.p)?' ⚽'+(gl(a.p)>1?'×'+gl(a.p):''):''}${cd(a.p)}</span><span class="inf">${lab}</span></button>`;
   const xi=ap.filter(a=>a.xi),sb=ap.filter(a=>!a.xi&&a.pl).sort((x,y)=>x.in-y.in),un=ap.filter(a=>!a.pl);
   return`<section class="card"><h2>İlk 11 <span style="font-size:12px;color:var(--mute);font-weight:500">Mustafa Ertem</span></h2><div class="lu">${xi.map(a=>pr(a,a.out!=null?'↓ '+a.out+"'":"90'")).join('')}</div></section><section class="card"><h2>Oyuna girenler</h2><div class="lu">${sb.map(a=>pr(a,'↑ '+a.in+"'"+(a.out!=null?' ↓ '+a.out+"'":'')+' · '+a.min+' dk')).join('')||'<p class="note">Değişiklik yok.</p>'}</div>${un.length?`<p class="note">Yedekte: ${un.map(a=>esc(a.p)).join(', ')}</p>`:''}</section>`})()}
  
  <section class="card"><h2>Maç bilgisi</h2><div class="kv"><span>Saha</span><b>${esc(m.v)||'–'}</b></div><div class="kv"><span>Kaynak</span><b>UEFA.com</b></div></section><button class="btn wide" data-rep="uyl|${m.id}">⚑ Bu maçta hata mı var? Bildir</button></div>`);
}

const IG_SVG='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none"/></svg>';
const PN={KL:'Kaleci',DF:'Defans',OS:'Orta saha',FV:'Forvet',AY:'Takımdan ayrıldı'};
const IGDM='https://ig.me/m/futurekanarya';
const FORM=false; // Cloudflare'de form altyapısı kurulunca açılacak; şimdilik Instagram mesajı
function report(ctx){
  stack.push(['r',ctx]);const[k,a,b]=ctx.split('|');let title='Öneri / sorun bildir',subj='',extra='';
  if(k==='pos'){const cur=POS[a]||'OS';title='Mevki düzeltmesi öner';subj=`${b} · ${a} · Şu an: ${PN[cur]}`;
    extra=`<label class="fl">Doğru mevki<select id="rpPos">${Object.entries(PN).map(([c,l])=>`<option value="${c}"${c===cur?' selected':''}>${l}</option>`).join('')}</select></label>`}
  else if(k==='player'){title='Oyuncu bilgisini düzelt';subj=`${a}`}
  else if(k==='match'){const m=MID[a];title='Maçta hata bildir';subj=`${m.c} · ${m.d} · ${m.h?'Fenerbahçe - '+m.o:m.o+' - Fenerbahçe'} (${m.fb==null?'?':m.h?m.fb+'-'+m.op:m.op+'-'+m.fb})`}
  else if(k==='uyl'){const m=UYL.M.find(x=>x.id===a);title='Maçta hata bildir';subj=`UEFA Gençlik Ligi · ${m.d} · ${m.h?'Fenerbahçe - '+m.o:m.o+' - Fenerbahçe'}`}
  else{subj=a||'Genel'}
  openSheet(`<div class="ph"><button class="back" id="bk">← Geri</button><h3 style="margin:12px 0 4px">${esc(title)}</h3><p>${esc(subj)}</p></div>
  <div class="pb"><section class="card rp">${extra}
  ${k==='gen'?`<label class="fl">Konu<select id="rpType"><option>Hatalı bilgi</option><option>Eksik maç / gol</option><option>Öneri</option><option>Diğer</option></select></label>`:''}
  <label class="fl">${k==='pos'?'Not (isteğe bağlı)':'Ne yanlış ya da ne önerirsin?'}<textarea id="rpNote" rows="4" maxlength="600" placeholder="${k==='match'||k==='uyl'?'Örn. 2. golü X değil Y attı':k==='pos'?'Örn. sol bek oynuyor':'Yaz…'}"></textarea></label>
  ${FORM?`<label class="fl">Sana nasıl dönelim? (isteğe bağlı)<input id="rpWho" maxlength="80" placeholder="Instagram kullanıcı adın ya da e-posta"></label>
  <div class="rpb"><button class="btn pri" id="rpSend">Gönder</button><a class="btn" id="rpIg" href="${IGDM}" target="_blank" rel="noopener"><i class="si ig">${IG_SVG}</i>Instagram'dan yaz</a></div>
  <p class="note" id="rpMsg">Mesajın doğrudan FutureKanarya ekibine gider.</p><pre id="rpOut" hidden></pre>`:`<div class="fl">Gönderilecek mesaj<pre id="rpOut"></pre></div>
  <div class="rpb"><a class="btn pri" id="rpIg" href="${IGDM}" target="_blank" rel="noopener"><i class="si ig">${IG_SVG}</i>Kopyala ve Instagram'dan gönder</a><button class="btn" id="rpCp">Sadece kopyala</button></div>
  <p class="note" id="rpMsg">Mesaj panoya kopyalanır ve @futurekanarya ile Instagram mesajın açılır. Mesaj kutusuna yapıştırıp göndermen yeterli.</p>`}</section></div>`);
  const out=document.getElementById('rpOut'),upd=()=>{const pos=document.getElementById('rpPos'),ty=document.getElementById('rpType'),note=document.getElementById('rpNote').value.trim();
    out.textContent=`FK Maç Merkezi · ${title}${ty?' · '+ty.value:''}\n${subj}${pos?'\nÖnerilen mevki: '+PN[pos.value]:''}${note?'\nNot: '+note:''}`};
  panel.querySelectorAll('select,textarea').forEach(el=>el.addEventListener('input',upd));upd();
  const copy=async()=>{const t=out.textContent;let ok=false;try{await navigator.clipboard.writeText(t);ok=true}catch(e){}
    if(!ok){const r=document.createRange();r.selectNodeContents(out);const sel=getSelection();sel.removeAllRanges();sel.addRange(r);try{ok=document.execCommand('copy')}catch(e){}}
    document.getElementById('rpMsg').textContent=ok?'Kopyalandı ✓ Instagram mesajına yapıştırıp gönder.':'Otomatik kopyalanamadı; yukarıdaki mesajı basılı tutup kopyala.';return ok};
  document.getElementById('rpIg').addEventListener('click',()=>{copy()});
  document.getElementById('rpCp')?.addEventListener('click',copy);
  const sb=document.getElementById('rpSend');if(sb)sb.addEventListener('click',async()=>{
    const msg=document.getElementById('rpMsg'),note=document.getElementById('rpNote').value.trim(),pos=document.getElementById('rpPos'),ty=document.getElementById('rpType');
    if(!note&&!(pos&&pos.value!==(POS[a]||'OS'))){msg.textContent='Lütfen ne yanlış olduğunu kısaca yaz.';return}
    sb.disabled=true;sb.textContent='Gönderiliyor…';
    const body=new URLSearchParams({'form-name':'oneri',tur:title+(ty?' · '+ty.value:''),konu:subj,mesaj:out.textContent,iletisim:document.getElementById('rpWho').value.trim(),sayfa:location.href,bot:''});
    try{const r=await fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:body.toString()});if(!r.ok)throw 0;
      panel.querySelector('.rp').innerHTML='<h2>Teşekkürler! 💛💙</h2><p class="note" style="margin:0">Mesajın bize ulaştı. Kontrol edip siteyi güncelleyeceğiz.</p>';
    }catch(e){sb.disabled=false;sb.textContent='Tekrar dene';msg.textContent='Gönderilemedi. İstersen "Instagram\'dan yaz" ile de iletebilirsin.'}
  });
}
function render(){if(document.startViewTransition&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&render.ready){return document.startViewTransition(()=>_render())}_render()}
function _render(){render.ready=1;head();const v=document.getElementById('view');v.innerHTML=(tab==='genel'?genel():tab==='puan'?puan():tab==='maclar'?maclar():tab==='kadro'?kadroV():tab==='oyuncu'?oyuncu():tab==='uyl'?uyl():takim())+`<div class="fbx"><span>Bir hata mı gördün ya da önerin mi var?</span><button class="btn" data-rep="gen|${cat==='ALL'?'Tümü':cat} · ${esc(document.querySelector('.tab.on')?.textContent||'')}">⚑ Bildir / öner</button></div>`}
const sheet=document.getElementById('sheet'),panel=document.getElementById('panel'),stack=[];
function openSheet(h){panel.innerHTML=h;if(!sheet.open)sheet.showModal();sheet.scrollTop=0;panel.querySelector('.back')?.focus()}
function shut(){stack.length=0;if(sheet.open)sheet.close()}
function back(){stack.pop();if(stack.length){const[t,x]=stack.pop();t==='m'?showMatch(x):t==='u'?showUyl(x):t==='r'?report(x):showPlayer(x)}else shut()}
function showMatch(id){
  stack.push(['m',id]);const m=MID[id],r=res(m),dur=(m.c==='U14'||m.c==='U15')?80:90;
  const gs=DATA.G.filter(g=>g.m===id).sort((a,b)=>(a.n??999)-(b.n??999)),cs=DATA.C.filter(c=>c.m===id&&c.fb);
  const ap=A.filter(a=>a.m===id),xi=ap.filter(a=>a.xi).sort((a,b)=>(a.no||99)-(b.no||99)),sb=ap.filter(a=>!a.xi&&a.pl).sort((a,b)=>a.in-b.in),un=ap.filter(a=>!a.xi&&!a.pl);
  const h=m.h?'Fenerbahçe':m.o,aw=m.h?m.o:'Fenerbahçe',hs=m.h?m.fb:m.op,as=m.h?m.op:m.fb,timed=gs.filter(g=>g.n!=null);
  const gOf=n=>gs.filter(g=>g.pid===n).length,cOf=n=>cs.filter(c=>c.p===n);
  const pr=(a,lab)=>{const g=gOf(a.p);return`<button data-p="${esc(a.p)}"><span class="no">${a.no||''}</span><span>${esc(a.p)}${g?` <span title="gol">⚽${g>1?'×'+g:''}</span>`:''}${cOf(a.p).map(k=>` <span class="${k.k==='sarı'?'yc':'rcd'}" title="${esc(k.k)} ${esc(k.mi)}"></span>`).join('')}</span><span class="inf">${lab(a)}</span></button>`};
  openSheet(`<div class="ph"><button class="back" id="bk">← Geri</button><p style="margin-top:12px" class="shc">${CL(m,'cl sm')}${m.w}. hafta · ${day(m.d)} ${m.d} ${esc(m.t)}</p>
  <div class="score"><div class="tm">${tb(h)}${esc(h)}</div><div><div class="s">${m.fb==null?'?':hs+' - '+as}</div><div class="d" style="color:var(--mute);font-size:12px;margin-top:4px">${m.fb==null?'Sonuç yok':'Maç sonu'}</div></div><div class="tm">${tb(aw)}${esc(aw)}</div></div></div>
  <div class="pb"><section class="card"><h2>Goller</h2>${timed.length?`<div class="tl"><div class="ax"></div>${timed.map(g=>`<div class="g ${g.fb?'us':'th'}" style="left:${Math.min(97,Math.max(3,g.n/dur*100))}%">${g.fb?esc(g.mi)+"'<i></i>":"<i></i>"+esc(g.mi)+"'"}</div>`).join('')}</div>`:''}
  ${gs.map(g=>`<div class="ev"><span class="m">${g.mi?esc(g.mi)+"'":''}</span><span>${g.fb?'<b>':''}${esc(g.p)}${g.own?' (k.k.)':''}${g.fb?'</b>':''}${g.k==='P'?'<span class="tag">penaltı</span>':''}${g.ig?'<span class="tag">Instagram</span>':''}</span><span style="margin-left:auto;color:var(--mute);font-size:12px">${g.fb?'Fenerbahçe':esc(m.o)}</span></div>`).join('')||'<p class="note">Gol yok.</p>'}${m.fb!=null&&gs.filter(g=>!g.fb).length<m.op?'<p class="note">Rakip golcülerinin bir kısmı TFF\'de yok.</p>':''}</section>
  ${ap.length?`<section class="card"><h2>İlk 11 <span style="font-size:12px;color:var(--mute);font-weight:500">${esc(m.td)}</span></h2><div class="lu">${xi.map(a=>pr(a,a=>a.out!=null?'↓ '+a.out+"'":dur+"'")).join('')}</div></section><section class="card"><h2>Oyuna girenler</h2><div class="lu">${sb.map(a=>pr(a,a=>'↑ '+a.in+"'"+(a.out!=null?' ↓ '+a.out+"'":'')+' · '+a.min+' dk')).join('')||'<p class="note">Değişiklik yok.</p>'}</div>${un.length?`<p class="note">Yedekte: ${un.map(a=>esc(a.p)).join(', ')}</p>`:''}</section>`:`<section class="card"><p class="note" style="margin:0">Bu maçın kadrosu TFF'de yayımlanmadı.</p></section>`}
  <section class="card"><h2>Maç bilgisi</h2><div class="kv"><span>Saha</span><b>${esc(m.v)||'–'}</b></div><div class="kv"><span>Hakem</span><b>${esc(m.ref)||'–'}</b></div><div class="kv"><span>Kaynak</span><b><a style="color:var(--link)" href="https://www.tff.org/Default.aspx?pageID=29&macId=${encodeURIComponent(m.id)}" target="_blank" rel="noopener">TFF maç sayfası</a></b></div></section><button class="btn wide" data-rep="match|${m.id}">⚑ Bu maçta hata mı var? Bildir</button></div>`);
}
function showPlayer(n){
  stack.push(['p',n]);const P=players('ALL').find(p=>p.n===n);if(!P){stack.pop();return}
  const ap=A.filter(a=>a.p===n),ms=new Set(ap.map(a=>a.m));DATA.G.forEach(g=>{if(g.pid===n)ms.add(g.m)});
  const cats=[...P.cats].sort((a,b)=>CATS.indexOf(a)-CATS.indexOf(b));
  const rows=M.filter(m=>ms.has(m.id)).reverse().map(m=>{const a=ap.find(x=>x.m===m.id),g=DATA.G.filter(x=>x.m===m.id&&x.pid===n).length,c=DATA.C.filter(x=>x.m===m.id&&x.fb&&x.p===n);
    return`<tr data-m="${m.id}"><td>${m.c}</td><td>${m.d.slice(0,5)} · ${m.h?'':'@ '}${esc(m.o)}</td><td><span class="sc ${res(m)}">${m.fb==null?'?':m.fb+'-'+m.op}</span></td><td class="hide-s">${!a?'kadro yok':a.xi?'İlk 11':a.pl?'Girdi '+a.in+"'":'Yedek'}</td><td>${a&&a.pl?a.min:''}</td><td><b>${g||''}</b></td><td>${c.map(k=>`<span class="${k.k==='sarı'?'yc':'rcd'}"></span>`).join(' ')}</td></tr>`}).join('');
  const urows=UYL.M.filter(m=>UA.some(a=>a.m===m.id&&a.p===n)).slice().reverse().map(m=>{const a=UA.find(x=>x.m===m.id&&x.p===n),g=UG.filter(x=>x.m===m.id&&x.pid===n).length,c=UC.filter(x=>x.m===m.id&&x.p===n);return`<tr data-u="${m.id}"><td>UYL</td><td>${m.d.slice(0,5)} · ${m.h?'':'@ '}${esc(m.o)}</td><td><span class="sc ${ures(m)}">${m.fb}-${m.op}</span></td><td class="hide-s">${a.xi?'İlk 11':a.pl?'Girdi '+a.in+"'":'Yedek'}</td><td>${a.pl?a.min:''}</td><td><b>${g||''}</b></td><td>${c.map(k=>`<span class="${k.k==='sarı'?'yc':'rcd'}"></span>`).join(' ')}</td></tr>`}).join('');
  openSheet(`<div class="ph"><button class="back" id="bk">← Geri</button><div style="display:flex;gap:14px;align-items:center;margin-top:12px">${avi(n,P.no,'av','width:60px;height:60px;font-size:22px')}<div><h3 style="margin:0">${esc(n)}</h3><p>Fenerbahçe ${cats.join(' · ')}${POS[n]?' · '+PN[POS[n]]:''}</p></div></div><div class="rpl"><button class="btn sm" data-rep="pos|${esc(n)}|${cats.join(', ')}">✎ Mevki öner</button><button class="btn sm" data-rep="player|${esc(n)}">⚑ Hata bildir</button></div></div>
  <div class="pb"><section class="card"><h2>Lig · 2026-27</h2><div class="big"><div><b>${P.mp}</b><span>Maç</span></div><div><b>${P.xi}</b><span>İlk 11</span></div><div><b>${P.min}</b><span>Dakika</span></div><div><b>${P.g}</b><span>Gol</span></div><div><b>${P.min?P.g90.toFixed(2):'–'}</b><span>90 dk'da gol</span></div><div><b>${P.y}/${P.r}</b><span>Sarı/kırmızı</span></div></div>${(()=>{const q=players('U19','uyl').find(p=>p.n===n);return q&&(q.mp||q.g)?`<h2 style="margin:16px 0 8px;font-size:15px">UEFA Gençlik Ligi</h2><div class="big"><div><b>${q.mp}</b><span>Maç</span></div><div><b>${q.xi}</b><span>İlk 11</span></div><div><b>${q.min}</b><span>Dakika</span></div><div><b>${q.g}</b><span>Gol</span></div><div><b>${q.y}/${q.r}</b><span>Sarı/kırmızı</span></div></div><p class="note">Üstteki rakamlar lig maçları; Avrupa ayrı sayılıyor.</p>`:''})()}
  ${cats.length>1?`<div class="scroll" style="margin-top:12px"><table><thead><tr><th>#</th><th>Kategori</th><th>Maç</th><th>Dk</th><th>Gol</th></tr></thead><tbody>${cats.map((c,i)=>{const q=players(c).find(p=>p.n===n);return`<tr><td>${i+1}</td><td><b>${c}</b></td><td>${q.mp}</td><td>${q.min}</td><td><b>${q.g}</b></td></tr>`}).join('')}</tbody></table></div>`:''}</section>
  <section class="card"><h2>Maçlar</h2><div class="scroll"><table><thead><tr><th>Kat.</th><th>Maç</th><th>Skor</th><th class="hide-s">Durum</th><th>Dk</th><th>Gol</th><th>Kart</th></tr></thead><tbody>${rows}${urows}</tbody></table></div><p class="note">Skorda Fenerbahçe önce yazılır. UYL: UEFA Gençlik Ligi.</p></section></div>`);
}
document.addEventListener('click',e=>{
  const r=e.target.closest('[data-rep]');if(r){e.stopPropagation();document.getElementById('res').hidden=true;return report(r.dataset.rep)}
  const t=e.target.closest('[data-mcomp],[data-comp],[data-sort],[data-c],[data-t],[data-u],[data-m],[data-p],[data-more],#bk');if(!t)return;
  if(t.id==='bk')return back();
  if(t.dataset.mcomp){mcomp=t.dataset.mcomp;return render()}
  if(t.dataset.comp){comp=t.dataset.comp;return render()}
  if(t.dataset.sort){const k=t.dataset.sort;if(sk===k)sd=-sd;else{sk=k;sd=(k==='no'||k==='n')?1:-1}return render()}
  if(t.dataset.more){open[t.dataset.more]=!open[t.dataset.more];return render()}
  if(t.dataset.c){cat=t.dataset.c;render();return}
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
render();
}
