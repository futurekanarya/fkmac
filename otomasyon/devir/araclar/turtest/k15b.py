from lib import *
import datetime
async def m():
    async with K('15b sonuç gecikince',390,844,ls=HZ,dsf=1) as k:
        async def h(r):await r.fulfill(status=200,content_type='application/json',body='{}')
        await k.c.route('**/api/canli',h)
        for ad,t in [('aynı akşam 20:30 TSİ',datetime.datetime(2026,12,22,17,30,tzinfo=datetime.timezone.utc)),('ertesi gün 10:00 TSİ',datetime.datetime(2026,12,23,7,0,tzinfo=datetime.timezone.utc))]:
            await k.g.clock.set_fixed_time(t)
            await k.go('/',800);print('##',ad,'| ana kart:',(await k.t('#s-bugun')).replace('\n',' | ')[:180])
            await k.go('/u17/',800);print('   U17 "Sıradaki maç":',(await k.t('.nxc')).replace('\n',' | ')[:120])
            await k.g.click('#tabs [data-t="maclar"]');await k.w(300);print('   U17 "Gelecek maçlar" ilk satır:',(await k.t('.mrow')).replace('\n',' '));await k.snap('15b'+str(t.day),sel='#view')
asyncio.run(m())
