// Every assignment's every question in every mode, and the other pages: no page errors. node tools/smoke_all.js
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1400, height: 900 } }); let errs = []; pg.on('pageerror', e => errs.push(e.message.slice(0, 160)));
  await pg.route(/^https?:/, r => r.abort()); await pg.route(/auth\.js$/, r => r.fulfill({ body: '', contentType: 'text/javascript' }));
  await pg.goto('file://' + require('path').join(__dirname, '..') + '/a/index.html?id=P-RevT1'); await pg.waitForTimeout(800);
  const list = await pg.evaluate(() => ACTS.filter(a => VW[a[0]] && VW[a[0]].ls.length || (BUILT[a[0]] && BUILT[a[0]].review && !BUILT[a[0]].practice)).map(a => ({ ab: a[0], n: asgItems(presetRec(a[0])).length })));
  let bad = 0, n = 0;
  for (const it of list) for (let q = 1; q <= it.n; q++) {
    errs = []; await pg.goto('file://' + require('path').join(__dirname, '..') + '/a/index.html?id=P-' + it.ab + '&ex=q' + q); await pg.waitForTimeout(700);
    const modes = await pg.evaluate(() => [...$("modeSel").options].map(o => o.value));
    for (const m of modes) { if (m === 'create') continue; await pg.evaluate(m => { try { setMode0(m); } catch (e) { window.__e = e.message; } }, m); await pg.waitForTimeout(500); n++; }
    const pe = await pg.evaluate(() => window.__e || '');
    if (errs.length || pe) { bad++; console.log('P-' + it.ab + ' q' + q + ': ' + (errs[0] || pe)); }
  }
  for (const u of ['playsolve/index.html', 'playgraph/index.html', 'playdata/index.html', 'index.html', 'q/index.html', 'teacher/build/index.html']) { errs = []; await pg.goto('file://' + require('path').join(__dirname, '..') + '/' + u); await pg.waitForTimeout(800); if (errs.length) { bad++; console.log(u + ': ' + errs[0]); } }
  console.log(list.length + ' assignments, ' + n + ' question/mode opens, ' + bad + ' with errors'); await b.close(); })();
