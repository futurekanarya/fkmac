from lib import *
AXE=open('node_modules/axe-core/axe.min.js').read()
async def m():
    async with K('10 ekran okuyucu/klavye',1280,800,ua=None,mob=False,ls=HZ,dsf=1,rm='reduce') as k:
        top={}
        for ad,u,js in [('ana','/',''),('u17','/u17/',''),('puan','/u17/',"document.querySelector('[data-t=puan]').click()"),('maclar','/u17/',"document.querySelector('[data-t=maclar]').click()"),('kadro','/u17/',"document.querySelector('[data-t=kadro]').click()"),('takim','/u17/',"document.querySelector('[data-t=takim]').click()"),('mac','/mac/356201/',''),('gelecek mac','/mac/356198/',''),('oyuncu','/oyuncu/emin-eren-sayar/',''),('kars','/karsilastir/?o=toprak-kok,ayaz-ozbugutu',''),('sss','/sss/',''),('gizlilik','/gizlilik/',''),('404','/yok/',''),('form','/',"document.querySelector('[data-rep]').click()"),('giris','/',"document.querySelector('[data-hesap]').click()"),('takvim','/u17/',"document.querySelector('[data-cal]').click()")]:
            await k.go(u,700)
            if js:await k.js(js);await k.w(500)
            await k.g.add_script_tag(content=AXE) if False else await k.g.evaluate(AXE)
            r=await k.js("async()=>{const r=await axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']});return r.violations.map(v=>({id:v.id,i:v.impact,n:v.nodes.length,h:v.help,e:v.nodes.slice(0,3).map(x=>x.html.slice(0,110)+(x.any[0]&&x.any[0].data&&x.any[0].data.contrastRatio?' kontrast '+x.any[0].data.contrastRatio+' ('+x.any[0].data.fgColor+'/'+x.any[0].data.bgColor+')':''))}))}")
            print('##',ad,', '.join(f"{v['id']}({v['i']},{v['n']})" for v in r) or 'temiz')
            for v in r:
                t=top.setdefault(v['id'],[v['h'],v['i'],0,[]]);t[2]+=v['n']
                if len(t[3])<4:t[3]+=[ad+': '+x for x in v['e'][:2]]
        for a,t in top.items():print('\n',a,t[1],t[2],t[0]);[print('    ',x) for x in t[3][:4]]
asyncio.run(m())
