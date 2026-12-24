import asyncio,sys
from playwright.async_api import async_playwright
CSS='.ld{display:none!important}.grain{display:none}*{transition:none!important;animation-play-state:paused!important}.js .ln>span,.js [data-f],.js .cc,.js .pc,.js .steps li{transform:none!important;opacity:1!important}.js .cl,.js .side{clip-path:none!important}.js .cl img{transform:none!important}.fv .bg{clip-path:none!important}.big span{transform:none!important}.new{opacity:1!important;transform:none!important}.js .flogo span{transform:none!important;opacity:1!important}.fix{position:relative!important;transform:none!important}.ig{height:auto!important}.igs{position:relative!important}'
async def m():
  async with async_playwright() as p:
    b=await getattr(p,sys.argv[1] if len(sys.argv)>1 else 'chromium').launch()
    for w,h in ((1440,900),(390,844)):
      pg=await b.new_page(viewport={'width':w,'height':h})
      await pg.goto('file:///home/claude/lumina/index.html');await pg.wait_for_timeout(2600)
      await pg.screenshot(path=f'fvlive_{w}.png')
      await pg.add_style_tag(content=CSS);await pg.evaluate("document.querySelectorAll('img[loading]').forEach(i=>i.loading='eager');document.body.classList.add('ready')")
      await pg.evaluate('document.fonts.ready');await pg.wait_for_timeout(2500)
      await pg.screenshot(path=f'out_{w}.png',full_page=True)
      # ingredient pinned frames
      await pg.close()
    await b.close()
asyncio.run(m())
