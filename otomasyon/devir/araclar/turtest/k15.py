from lib import *
import datetime
async def m():
    # 15) canlı maç takibi: U17 Başakşehir 22.12 15:00 TSİ = 12:00 UTC
    T0=int(datetime.datetime(2026,12,22,12,0,tzinfo=datetime.timezone.utc).timestamp()*1000);dk=60000
    async with K('15 canlı takip',390,844,ls=HZ,dsf=1) as k:
        st={'v':{}}
        async def h(r):await r.fulfill(status=200,content_type='application/json',body=json.dumps(st['v']))
        await k.c.route('**/api/canli',h);f=[]
        async def an(ad,t,v,n=None):
            st['v']=v
            await k.g.clock.set_fixed_time(datetime.datetime.fromtimestamp(t/1000,datetime.timezone.utc));await k.go('/',1100)
            a=(await k.t('#s-bugun')).replace('\n',' | ');await k.go('/mac/356198/',1100);b=(await k.t('.uph') if await k.g.locator('.uph').count() else '').replace('\n',' | ')
            ev=await k.js("()=>{const c=[...document.querySelectorAll('.card')].find(c=>/Maç olayları/.test(c.innerText));return c?c.innerText.replace(/\\n+/g,' | ').slice(0,420):null}")
            print('##',ad,'\n   ana:',a[:200],'\n   maç:',b[:260],'\n   olay:',ev)
            if n:f.append(await k.snap('15_'+n))
        await an('maçtan 40 dk önce',T0-40*dk,{})
        await an('saat geldi, panel boş',T0+5*dk,{},'0')
        b=T0+2*dk
        await an('başladı 0-0',T0+10*dk,{'356198':{'s':[0,0],'bas':b}})
        g=[['12','Galip Efe Aydın','Sefa Çetinkaya']]
        await an('gol 1-0',T0+16*dk,{'356198':{'s':[1,0],'g':g,'bas':b}},'1')
        g2=g+[['31','rakip','']];kk=[['25','Eyüp Çetinkaya','sarı']]
        await an('uzatma 45+',T0+50*dk,{'356198':{'s':[1,1],'g':g2,'k':kk,'bas':b}})
        await an('devre',T0+52*dk,{'356198':{'s':[1,1],'iy':[1,1],'g':g2,'k':kk,'bas':b}},'2')
        b2=T0+65*dk;g3=g2+[['58','Nazım Demir Akıncı','']];kk2=kk+[['60','rakip','kırmızı'],['70','Eyüp Çetinkaya','çift sarı']];d=[['65','Galip Efe Aydın','Uras Gacemer'],['65','Sefa Çetinkaya','Ayaz Kökgül']]
        await an('2. yarı olaylar',T0+92*dk,{'356198':{'s':[2,1],'iy':[1,1],'g':g3,'k':kk2,'d':d,'bas':b,'b2':b2,'y2':1}},'3')
        await an('maç bitti',T0+115*dk,{'356198':{'s':[2,1],'iy':[1,1],'g':g3,'k':kk2,'d':d,'bas':b,'b2':b2,'y2':1,'ms':1}},'4')
        await an('panel hiç girmedi, 2 saat 10 dk sonra',T0+130*dk,{})
        await an('ertesi gün sonuç yok',T0+22*60*dk,{})
        # açık sayfada kendiliğinden güncelleniyor mu
        st['v']={'356198':{'s':[0,0],'bas':b}};await k.g.clock.set_fixed_time(datetime.datetime.fromtimestamp((T0+20*dk)/1000,datetime.timezone.utc));await k.go('/mac/356198/',1000)
        print(f)
    async with K('15 açık sayfa',390,844,ls=HZ,dsf=1) as k:
        st={'v':{'356198':{'s':[0,0],'bas':b}}}
        async def h(r):await r.fulfill(status=200,content_type='application/json',body=json.dumps(st['v']))
        await k.c.route('**/api/canli',h)
        await k.g.clock.install(time=datetime.datetime.fromtimestamp((T0+20*dk)/1000,datetime.timezone.utc));await k.go('/mac/356198/',900);await k.g.clock.run_for(1000);await k.w(500);print('açık sayfa önce:',(await k.t('.upc')).replace('\n',' | '))
        st['v']={'356198':{'s':[1,0],'g':[['19','Galip Efe Aydın','']],'bas':b}};await k.js('scrollTo(0,300)');await k.g.clock.run_for(31000);await k.w(700);print('30 sn sonra kendiliğinden:',(await k.t('.upc')).replace('\n',' | '),'kaydırma korundu mu',await k.js('scrollY'))
asyncio.run(m())
