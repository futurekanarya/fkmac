from lib import *
async def m():
    async with K('440',440,956,ls={**HZ,'fk_yeni':'2026-12-22'},dsf=1.5) as k:
        await k.go('/hafta/',1400);await k.g.screenshot(path='rp/sd440.png',full_page=True);print(await k.js("[document.documentElement.scrollHeight,document.documentElement.scrollWidth-innerWidth]"))
    async with K('1280',1280,900,ls={**HZ,'fk_yeni':'2026-12-22'},dsf=1,mob=False,ua=None) as k:
        await k.go('/hafta/',1400);await k.g.screenshot(path='rp/sd1280.png',full_page=True)
asyncio.run(m())
