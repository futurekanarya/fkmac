/* çeviri düzeltici (yalnızca çeviri sürümlerinde): HTML'deki sabit metinleri çevirir, Türkçe eklerini ve söz dizimini düzeltir */
(function(){const L='__LANG__';document.documentElement.lang=L;
const ST=__STATIC__;
const SUF=/\b(U1[4-9]|UEFA Youth League|[A-ZÇĞİÖŞÜ][A-Za-zçğıöşüÇĞİÖŞÜ]+)['’](?:nda|nde|nın|nin|nun|nün|dan|den|tan|ten|da|de|ta|te|un|ün|in|ın|yi|yı|ye|ya|e|a|i|ı)\b/g;
const R={
 en:[[/TFF puan durumu · (\d+)\. hafta sonu\.?/g,'TFF standings · after matchday $1.'],[/\b(\d+)\. haftadan ertelenen maç/g,'Rearranged from matchday $1'],[/\b(\d+)\. dakika\b/g,'minute $1'],[/^lig · /,'league · '],[/\bpenaltı\b/g,'penalty'],[/Rakip oyuncu/g,'Opponent player'],[/, ailesi\b/g,', family'],[/\basist:/g,'assist:'],[/\(dep\.\)/g,'(away)'],
  [/\b(\d+)\. matchday/gi,'Matchday $1'],[/\bIn the league (\d+)\./g,'#$1 in the league'],[/\b(\d{4}) born and later\b/g,'born $1 or later'],[/\b(\d{4}) born\b/g,'born $1'],[/\b(\d+) under\b/g,'under $1'],
  [/\b1 matches\b/g,'1 match'],[/\b1 goals\b/g,'1 goal'],[/\b1 players\b/g,'1 player'],[/\b1 teams\b/g,'1 team'],[/\b1 leagues\b/g,'1 league'],[/\b1 weeks\b/g,'1 week'],[/\b1 players selected\b/g,'1 player selected'],[/\b1 substitutions\b/g,'1 substitution']],
 de:[[/\bIn der Liga (\d+)\./g,'Platz $1 in der Liga'],[/\b(\d{4}) und jünger\b/g,'Jahrgang $1 und jünger'],[/\b(\d{4}) (?:geboren|Geborene)\b/g,'Jahrgang $1'],[/\b(\d+) unter\b/g,'unter $1'],
  [/\b1 Spiele\b/g,'1 Spiel'],[/\b1 Tore\b/g,'1 Tor'],[/\b1 Teams\b/g,'1 Team'],[/\b1 Ligen\b/g,'1 Liga'],[/\b1 Wochen\b/g,'1 Woche']],
 nl:[[/\b(\d+)\. speelronde/gi,'speelronde $1'],[/\bIn de competitie (\d+)\./g,'#$1 in de competitie'],[/\b(\d{4}) en later geboren\b/g,'geboren in $1 of later'],[/\b(\d{4}) geboren\b/g,'geboren in $1'],[/\b(\d+) onder\b/g,'onder $1'],
  [/\b1 wedstrijden\b/g,'1 wedstrijd'],[/\b1 spelers\b/g,'1 speler'],[/\b1 teams\b/g,'1 team'],[/\b1 competities\b/g,'1 competitie'],[/\b1 weken\b/g,'1 week'],[/\b1 wissels\b/g,'1 wissel']],
 fr:[[/\b1\. journée/g,'1re journée'],[/\b(\d+)\. journée/g,'$1e journée'],[/\bEn championnat (\d+)\./g,'$1e en championnat'],[/\b(\d{4}) et après\b/g,'nés en $1 ou après'],[/\b(\d{4}) nés en\b/g,'nés en $1'],[/\b(\d{4}) né en\b/g,'né en $1'],[/\b(\d+) moins de\b/g,'moins de $1 ans'],
  [/\b1 matchs\b/g,'1 match'],[/\b1 buts\b/g,'1 but'],[/\b1 joueurs\b/g,'1 joueur'],[/\b1 équipes\b/g,'1 équipe'],[/\b1 semaines\b/g,'1 semaine'],[/\b1 remplacements\b/g,'1 remplacement']]
}[L]||[];
const AYT=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
function part(p){if(ST[p]!=null)return ST[p];const m=p.match(/^(\S+)( \d{4})$/);if(m&&AYT.includes(m[1])&&ST[m[1]])return ST[m[1]]+m[2];return p}
function fx(t){const k=t.trim();if(ST[k]!=null&&ST[k]!==k)return t.replace(k,ST[k]);let s=t;if(k.includes(' · ')){const q=k.split(' · ').map(part).join(' · ');if(q!==k)s=t.replace(k,q)}s=s.replace(SUF,'$1');for(const[a,b]of R)s=s.replace(a,b);s=s.replace(/ ([.,])(?=\s|$)/g,'$1').replace(/ 's\b/g,"'s");return s}
function walk(n){if(n.nodeType===3){const v=n.nodeValue;if(v&&/[A-Za-zÇĞİÖŞÜçğıöşü]/.test(v)){const w=fx(v);if(w!==v)n.nodeValue=w}return}
  if(n.nodeType!==1||n.tagName==='SCRIPT'||n.tagName==='STYLE'||n.tagName==='TEXTAREA')return;
  for(const a of['aria-label','title','placeholder']){const v=n.getAttribute&&n.getAttribute(a);if(v){const w=fx(v);if(w!==v)n.setAttribute(a,w)}}
  for(let c=n.firstChild;c;c=c.nextSibling)walk(c)}
let busy=false;const mo=new MutationObserver(ms=>{if(busy)return;busy=true;try{for(const m of ms){if(m.type==='characterData')walk(m.target);else m.addedNodes.forEach(walk)}}finally{busy=false}});
function basla(){walk(document.body);mo.observe(document.body,{childList:true,subtree:true,characterData:true})}
if(document.body)basla();else document.addEventListener('DOMContentLoaded',basla);
let _t=document.title;setInterval(()=>{if(document.title!==_t){const w=fx(document.title);if(w!==document.title)document.title=w;_t=document.title}},400);
})();
