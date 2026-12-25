from lib import *
import random,sys,time
async def m():
    seed=int(sys.argv[1]);dil=sys.argv[2];w=int(sys.argv[3]);N=int(sys.argv[4]);random.seed(seed)
    async with K(f'maymun {seed} {dil} {w}',w,844 if w<800 else 900,ua=UAA if w<800 else None,mob=w<800,ls={**HZ,'fk_dil':dil},dsf=1,rm='reduce') as k:
        await k.c.route('**/api/bildir',lambda r:r.fulfill(status=200,content_type='application/json',body='{"ok":true}'))
        k.c.on('page',lambda p:asyncio.ensure_future(p.close()) if p is not k.g else None);k.g.on('dialog',lambda d:asyncio.ensure_future(d.dismiss()))
        await k.go('/',800);say={};t=time.time();son=[];bos=0
        for i in range(N):
            if time.time()-t>100:print('süre doldu',i);break
            n0=len(k.err)
            r=await k.js('''(q)=>{const D=document.querySelector('dialog[open]')||document;const L=[...D.querySelectorAll('button,a[href],[data-m],[data-p],[data-opp],summary,select,input[type=checkbox]')].filter(e=>{if(e.disabled||e.closest('[hidden]')||e.dataset.dil||/^#icerik/.test(e.getAttribute('href')||''))return 0;const a=e.closest('a');if(a&&(a.target==='_blank'||/^(webcal|mailto|https?:\\/\\/(?!127))/.test(a.href)))return 0;const r=e.getBoundingClientRect();return r.width>0&&r.height>0});
              if(!L.length)return null;const e=L[Math.floor(q*L.length)];const s=(e.id?'#'+e.id:'')+[...e.attributes].filter(a=>/^data-/.test(a.name)).map(a=>'['+a.name+'='+a.value.slice(0,20)+']').join('')+' '+(e.innerText||'').replace(/\\s+/g,' ').slice(0,24);e.scrollIntoView({block:'center'});e.click();return s}''',random.random())
            if r is None:
                bos+=1;await k.g.keyboard.press('Escape');await k.w(60);continue
            tip=r.split(']')[0].split('=')[0];say[tip]=say.get(tip,0)+1;son.append(r)
            await k.w(random.choice([30,60,120]))
            try:z=await k.js("()=>{const t=document.body.innerText;return [/undefined|NaN|\\[object/.test(t),document.getElementById('view')?document.getElementById('view').children.length:-1,document.documentElement.scrollWidth-innerWidth,location.pathname]}")
            except Exception as x:print('gezinme',i,r);await k.w(600);continue
            if z[0] or z[1]==0 or z[2]>0 or len(k.err)>n0:print('⚠',i,r,z,k.err[n0:][:2],'önceki',son[-3:-1])
            if random.random()<.06:await k.g.go_back();await k.w(80)
            if not k.g.url.startswith(B):print('dışarı çıktı',r,k.g.url);await k.go('/',400)
        print(i+1,'tıklama; tür sayısı',len(say),sorted(say.items(),key=lambda x:-x[1])[:60]);k.err[:]=[e for e in k.err if 'accounts.google' not in e and 'TUNNEL' not in e]
asyncio.run(m())
