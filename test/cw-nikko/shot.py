import asyncio
from playwright.async_api import async_playwright
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch()
    for w,s in ((1440,1),(390,2)):
      pg=await b.new_page(viewport={'width':w,'height':900 if w>500 else 844},device_scale_factor=s)
      await pg.goto('file:///home/claude/nikko/index.html');await pg.wait_for_timeout(2500);await pg.evaluate('document.fonts.ready')
      await pg.add_style_tag(content='.js [data-r]{opacity:1!important;transform:none!important;transition:none!important}.fv>img,.cp,.fvb{animation:none!important}.fix{position:relative!important}')
      await pg.wait_for_timeout(500)
      await pg.screenshot(path=f'/home/claude/nikko/out_{w}.png',full_page=True);await pg.close()
    await b.close()
asyncio.run(m())
