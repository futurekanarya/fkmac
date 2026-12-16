// Sayfa açılmazsa hatayı ekranda göster (teşhis için).
(function(){var L=[];function kay(m){L.push(String(m).slice(0,300));}
window.addEventListener('error',function(e){kay((e.message||'hata')+' @ '+(e.filename||'').split('/').pop()+':'+(e.lineno||'')+':'+(e.colno||''));},true);
window.addEventListener('unhandledrejection',function(e){kay('promise: '+(e.reason&&(e.reason.stack||e.reason.message)||e.reason));});
setTimeout(function(){var v=document.getElementById('view');if(v&&v.children.length&&!v.querySelector('.isk'))return;
 var d=document.createElement('div');d.style.cssText='position:fixed;left:12px;right:12px;bottom:12px;z-index:99999;background:#2a0f1f;border:1px solid #e5484d;color:#fff;font:13px/1.4 -apple-system,sans-serif;padding:12px;border-radius:12px;white-space:pre-wrap;word-break:break-word';
 d.textContent='Sayfa yüklenemedi. Bu ekranın görüntüsünü gönder:\n'+(L.join('\n')||'(hata mesajı yok)')+'\nUA: '+navigator.userAgent.slice(0,120)+'\nstandalone: '+(navigator.standalone||matchMedia('(display-mode: standalone)').matches);
 document.body.appendChild(d);},6000);})();
