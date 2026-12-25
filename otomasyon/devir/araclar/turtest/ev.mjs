// app.js verisini node'da calistir: basit yukleyici
import fs from 'fs';import vm from 'vm';
export function yukle(d='site/pub'){const c={console,window:{},document:{},Date,JSON,Math};vm.createContext(c);
 for(const f of ['data.js','uyl.js','pos.js','foto.js','yayin.js','ilk11.js','canli.js','gecmis.js','kariyer.js','milli.js','kariyer-ek.js','form.js']){const s=fs.readFileSync(d+'/'+f,'utf8').replace(/^const /gm,'var ').replace(/;const /g,';var ');try{vm.runInContext(s,c)}catch(e){console.log(f,String(e).slice(0,100))}}
 return c}
