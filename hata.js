// Sayfa açılmazsa ziyaretçiye kısa bir açıklama ve Yenile düğmesi gösterir; teknik satırlar kapalı durur (teşhis için).
(function(){var L=[],kutu=null,EN=false;try{EN=localStorage.getItem('fk_dil')==='en'}catch(e){}if(EN){document.documentElement.classList.add('ing');
 // İngilizce sürüm, Türkçesi inip çalışmadan istenir
 document.addEventListener('readystatechange',function(){var s=document.querySelector('script[src*="app.js?"]'),l;if(!s||document.querySelector('link[data-en]'))return;l=document.createElement('link');l.rel='preload';l.as='script';l.dataset.en='1';l.href=s.src.replace('app.js?','app.en.js?');document.head.appendChild(l);});}
function kay(m){L.push(String(m).slice(0,300));}
function acildi(){var v=document.getElementById('view');return v&&v.children.length&&!v.querySelector('.isk');}
function el(t,s,y){var e=document.createElement(t);e.style.cssText=s;if(y)e.textContent=y;return e;}
function goster(){if(kutu||acildi())return;
 kutu=el('div','position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:99999;max-width:460px;margin:0 auto;background:#131b5a;border:1px solid rgba(255,255,255,.22);color:#fff;font:15px/1.45 Inter,-apple-system,sans-serif;padding:16px;border-radius:16px;box-shadow:0 12px 30px rgba(2,4,32,.5)');
 kutu.setAttribute('role','alert');
 kutu.appendChild(el('b','display:block;font-size:17px;margin-bottom:4px',EN?'The page could not load':'Sayfa yüklenemedi'));
 kutu.appendChild(el('span','display:block;color:#c9d1ff',EN?'Check your connection and try again.':'Bağlantını kontrol edip yeniden dene.'));
 var b=el('button','display:block;width:100%;min-height:46px;margin:12px 0 4px;border:0;border-radius:12px;background:#FDB91E;color:#06103f;font:700 16px Inter,-apple-system,sans-serif;cursor:pointer',EN?'Reload':'Yenile');
 b.type='button';b.addEventListener('click',function(){location.reload();});kutu.appendChild(b);
 var d=el('details','font-size:12px;color:#c9d1ff');d.appendChild(el('summary','padding:10px 0 4px;cursor:pointer',EN?'Technical details':'Teknik ayrıntı'));
 d.appendChild(el('div','white-space:pre-wrap;word-break:break-word',(L.join('\n')||'-')+'\nUA: '+navigator.userAgent.slice(0,120)+'\nstandalone: '+(navigator.standalone||matchMedia('(display-mode: standalone)').matches)));
 kutu.appendChild(d);document.body.appendChild(kutu);
 var t=setInterval(function(){if(acildi()){clearInterval(t);kutu.remove();kutu=null;}},1000);}
window.addEventListener('error',function(e){var h=e.target;
 if(h&&h.tagName==='SCRIPT'){kay('yüklenmedi: '+(h.src||'').split('/').pop());if((h.src||'').indexOf(location.origin)===0)setTimeout(goster,1500);return;}
 if(h&&h!==window)return;
 setTimeout(goster,2500);kay((e.message||'hata')+' @ '+(e.filename||'').split('/').pop()+':'+(e.lineno||'')+':'+(e.colno||''));},true);
window.addEventListener('unhandledrejection',function(e){kay('promise: '+(e.reason&&(e.reason.stack||e.reason.message)||e.reason));});
setTimeout(goster,15000);})();
// Oylama bilgisi uygulama dosyalarıyla aynı anda istenir; kart sayfayla birlikte hazır olsun (app.js oyListe kullanır).
if(/^\/(mac\/.+|hafta\/.*)?$/.test(location.pathname))try{var t=localStorage.getItem('fk_oturum');window.fkOy=fetch('/api/oy',{headers:t?{authorization:'Bearer '+t}:{}}).then(function(r){return r.json().then(function(j){j.s=r.status;return j})});window.fkOy.catch(function(){})}catch(e){}
