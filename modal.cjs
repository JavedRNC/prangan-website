const { chromium } = require('/opt/npm-tools/node_modules/playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport:{width:1280,height:900} });
  const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  await p.goto('file://'+process.cwd()+'/index.html', { waitUntil:'load' });
  await p.waitForTimeout(800);
  // click a "Request a demo" nav button
  await p.click('header .btn-primary');
  await p.waitForTimeout(500);
  const vis = await p.evaluate(()=>!document.getElementById('demoModal').hidden);
  await p.screenshot({ path:'modal.jpg', quality:82, type:'jpeg' });
  console.log('modal visible:', vis, '| pageerrors:', errs.length?errs.join('; '):'none');
  await b.close();
})();
