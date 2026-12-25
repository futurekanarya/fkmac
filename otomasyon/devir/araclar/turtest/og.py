from lib import *
async def m():
    async with K('görsel',390,844,ls=HZ,dsf=1) as k:
        for s in ['aytuberk-dincyurek','yigit-pandir']:
            await k.go(f'/oyuncu/{s}/',900)
            async with k.g.expect_download(timeout=15000) as d:await k.g.click('[data-gorsel="p"]')
            await (await d.value).save_as(f'p/og_{s}.png')
asyncio.run(m())
