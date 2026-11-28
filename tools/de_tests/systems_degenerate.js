// Drag Equation, step 7b: no-solution / infinitely-many systems from patterns keep the old rule (never first, never twice in a row). node tools/de_tests/systems_degenerate.js
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const pg = await b.newPage(); const errs = []; pg.on('pageerror', e => errs.push(e.message));
  await pg.addInitScript(() => { try { localStorage.setItem('an.de', '1'); } catch (e) {} });
  await pg.route(/^https?:/, r => r.abort()); await pg.route(/auth\.js$/, r => r.fulfill({ body: '', contentType: 'text/javascript' }));
  await pg.goto('file://' + require('path').join(__dirname, '../..') + '/a/index.html?id=P-1.4C&ex=q1'); await pg.waitForTimeout(900);
  console.log(await pg.evaluate(() => { const o = []; for (const [tag, setup] of [['fresh (no regular solved yet)', () => { delete prog[LK() + ':sequence:one']; }], ['after a regular one', () => { prog[LK() + ':sequence:one'] = 1; }]]) { setup(); mode = 'sequence'; lastDeg = false; const c = {}; let twice = 0, prev = 'one'; for (let k = 0; k < 400; k++) { const r = makeProblem(); const kd = classify(r); c[kd] = (c[kd] || 0) + 1; if (kd !== 'one' && prev !== 'one') twice++; prev = kd; } o.push(tag + ': ' + JSON.stringify(c) + ' twice in a row: ' + twice); } return o.join('\n'); }), errs.slice(0, 2));
  await b.close(); })();
