const { chromium } = require('/opt/npm-tools/node_modules/playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport:{width:1280,height:900} });
  await p.goto('file://'+process.cwd()+'/index.html', { waitUntil:'load' });
  await p.waitForTimeout(2000);
  const info = await p.evaluate(() => {
    const el = document.querySelector('.phone');
    const sc = document.querySelector('.phone .screen');
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    const scr = sc.getBoundingClientRect();
    return { phoneRect:{x:Math.round(r.x),y:Math.round(r.y),w:Math.round(r.width),h:Math.round(r.height)},
      opacity:cs.opacity, anim:cs.animationName, transform:cs.transform.slice(0,40),
      screenRect:{w:Math.round(scr.width),h:Math.round(scr.height)},
      stageH: Math.round(document.querySelector('.stage').getBoundingClientRect().height) };
  });
  console.log(JSON.stringify(info,null,2));
  await b.close();
})();
