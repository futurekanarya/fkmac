from lib import *
import datetime
async def m():
    T0=int(datetime.datetime(2026,12,22,12,0,tzinfo=datetime.timezone.utc).timestamp()*1000);dk=60000
    async with K('T4 canlı',390,844,ls={**HZ,'fk_takip_v1':'{"p":[],"t":["U17"],"l":[]}'},dsf=1) as k:
        st={'v':{}}
        async def h(r):await r.fulfill(status=200,content_type='application/json',body=json.dumps(st['v']))
        await k.c.route('**/api/canli',h);b=T0+2*dk
        for ad,t,v in [('canlı 1-0',T0+20*dk,{'s':[1,0],'g':[['12','Galip Efe Aydın','']],'bas':b}),('bitti',T0+115*dk,{'s':[2,1],'iy':[1,1],'g':[['12','Galip Efe Aydın',''],['31','rakip',''],['58','Uras Gacemer','']],'bas':b,'b2':b+60*dk,'y2':1,'ms':1})]:
            st['v']={'356198':v};await k.g.clock.set_fixed_time(datetime.datetime.fromtimestamp(t/1000,datetime.timezone.utc));await k.go('/',1300)
            print(ad,'| şerit:',(await k.t('.ssi')).replace('\n',' '),'| bugün:',(await k.t('#s-bugun')).replace('\n',' | ')[:130],'| takım:',(await k.t('.tkn')).replace('\n',' | ')[:150]);await k.snap('t4_'+ad[:4].strip())
        st['v']={};await k.g.clock.set_fixed_time(datetime.datetime.fromtimestamp((T0+20*60*dk)/1000,datetime.timezone.utc));await k.go('/',900);print('ertesi gün, sonuç girilmemiş → takım kartı:',(await k.t('.tkn')).replace('\n',' | ')[:150])
asyncio.run(m())
