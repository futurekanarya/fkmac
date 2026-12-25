from lib import *
async def m():
    async with K('erteleme',440,956,ls=HZ,dsf=2) as k:
        await k.go('/u17/',700);await k.g.click('#tabs [data-t="maclar"]');await k.w(600)
        print(await k.js("()=>[...document.querySelectorAll('#view *')].filter(e=>!e.children.length&&/ERTELEME|erteleme/i.test(e.textContent)&&e.offsetParent).map(e=>[e.tagName,e.className,e.textContent,getComputedStyle(e).color]).slice(0,6)"))
        await k.g.screenshot(path='rp/maclar.png')
        await k.go('/u15/',700);print('U15 ilk 11:',(await k.js("()=>{const h=[...document.querySelectorAll('h2')].find(e=>/Sezonun ilk 11/.test(e.innerText));return h?h.closest('section').innerText.replace(/\\n+/g,' | '):'yok'}")))
        await k.g.click('#tabs [data-t="oyuncu"]');await k.w(500);print((await k.js("()=>{const h=[...document.querySelectorAll('h2')].find(e=>/En çok ilk 11/.test(e.innerText));return h?h.closest('section').innerText.replace(/\\n+/g,' | ').slice(0,500):'yok'}")))
        await k.go('/u14/',500);print('U14 ilk 11 kartı var mı:',await k.js("()=>[...document.querySelectorAll('h2')].some(e=>/Sezonun ilk 11/.test(e.innerText))"))
asyncio.run(m())
