const { chromium } = require('/opt/npm-tools/node_modules/playwright');
(async () => {
  const b = await chromium.launch();
  const errs = [];
  for (const [w,h,tag] of [[1280,900,'desktop'],[390,844,'mobile']]) {
    const p = await b.newPage({ viewport:{width:w,height:h} });
    p.on('console', m => { if (m.type()==='error') errs.push('['+tag+'] '+m.text()); });
    p.on('pageerror', e => errs.push('['+tag+'] PAGEERROR '+e.message));
    await p.goto('file://'+process.cwd()+'/index.html', { waitUntil:'networkidle' });
    await p.waitForTimeout(1600);
    await p.screenshot({ path:tag+'-top.jpg', quality:80, type:'jpeg' });
    await p.evaluate(()=>document.getElementById('roles').scrollIntoView());
    await p.waitForTimeout(900);
    await p.screenshot({ path:tag+'-roles.jpg', quality:80, type:'jpeg' });
    if (tag==='desktop'){
      await p.evaluate(()=>document.getElementById('features').scrollIntoView());
      await p.waitForTimeout(700); await p.screenshot({ path:'desktop-features.jpg', quality:80, type:'jpeg' });
      await p.evaluate(()=>document.querySelector('.spot').scrollIntoView());
      await p.waitForTimeout(1500); await p.screenshot({ path:'desktop-spot.jpg', quality:80, type:'jpeg' });
      await p.evaluate(()=>document.getElementById('pricing').scrollIntoView());
      await p.waitForTimeout(700); await p.screenshot({ path:'desktop-pricing.jpg', quality:80, type:'jpeg' });
    }
    await p.close();
  }
  await b.close();
  console.log(errs.length ? 'ERRORS:\n'+errs.join('\n') : 'No console/page errors');
})();
