import asyncio, sys, json
from playwright.async_api import async_playwright
SIZES = {'tiny':(250,540),'phone':(390,844),'fold':(860,850),'tabletL':(1024,768),'desktop':(1920,969)}
async def main(plan):
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--autoplay-policy=no-user-gesture-required'])
        for name,(w,h) in SIZES.items():
            if plan.get('sizes') and name not in plan['sizes']: continue
            pg = await b.new_page(viewport={'width':w,'height':h})
            pg.on('pageerror', lambda e: print('PAGEERROR', e))
            await pg.goto('http://localhost:8081/play.html', wait_until='load')
            await pg.wait_for_timeout(1200)
            for shot in plan['shots']:
                await pg.evaluate("""([g,z,a,demo]) => { const W=window.__WORLD__; W.save.grade=g; W.save.seenIntro=W.save.seenIntro||{}; for(let k=0;k<=6;k++) for (const zz of W.ZONES) W.save.seenIntro['g'+k+':'+zz.key]=1; W.save.demoSeen = demo? {} : {__all:1}; W.save.companion = W.save.companion || {kind:'blob',name:'Gloup',level:1}; try{document.getElementById('cp-overlay')&&document.getElementById('cp-overlay').classList.remove('on')}catch(e){} W.showMap(); W.enterZone(z, a||undefined); }""", [shot['g'], shot['z'], shot.get('a'), shot.get('demo',False)])
                await pg.wait_for_timeout(shot.get('wait',1500))
                if shot.get('js'): await pg.evaluate(shot['js'])
                if shot.get('wait2'): await pg.wait_for_timeout(shot['wait2'])
                fn = f"/tmp/shots/{shot['name']}_{name}.png"
                await pg.screenshot(path=fn)
                print('shot', fn)
            await pg.close()
        await b.close()
asyncio.run(main(json.loads(sys.argv[1])))
