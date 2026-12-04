// Playwright checks for meridian.html.
//   node meridian-tools/check.js smoke    load the page, list errors, save a screenshot
//   node meridian-tools/check.js stages   click through all 10 stages, print each card, save screenshots
//   node meridian-tools/check.js film     play the whole film and print the stage order
// Add --gpu to run a visible browser on your real graphics card instead of the software renderer.
// Screenshots go to meridian-tools/out/ (ignored by git).
const path = require('path');
const fs = require('fs');
const { pathToFileURL } = require('url');
const { chromium } = require('playwright');

const mode = process.argv[2] || 'smoke';
const gpu = process.argv.includes('--gpu');
const PAGE = pathToFileURL(path.resolve(__dirname, '..', 'meridian.html')).href;
const OUT = path.join(__dirname, 'out');
fs.mkdirSync(OUT, { recursive: true });

(async () => {
  const b = await chromium.launch(gpu ? { headless: false } : { args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  // The software renderer is slow, so the film runs in a small window to keep its frame rate up.
  const size = mode === 'film' && !gpu ? { width: 360, height: 240 } : { width: 1400, height: 850 };
  const p = await b.newPage({ viewport: size, deviceScaleFactor: 1 });
  const errs = [];
  p.on('pageerror', e => errs.push('pageerror: ' + e.message));
  p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
  await p.goto(PAGE, { waitUntil: 'load' });
  await p.waitForTimeout(4000);
  const read = () => p.evaluate(() => ['phaseName', 'cardYear', 'valCtx', 'cardText', 'tripTxt', 'playLbl']
    .map(id => (document.getElementById(id) || {}).textContent || ''));

  if (mode === 'smoke') {
    const info = await p.evaluate(() => ({
      title: document.title,
      canvas: !!document.querySelector('#stage canvas'),
      fail: (document.querySelector('.fail') || {}).textContent || null,
    }));
    console.log(JSON.stringify(info));
    await p.screenshot({ path: path.join(OUT, 'smoke.png') });
  } else if (mode === 'stages') {
    const n = await p.evaluate(() => document.querySelectorAll('[data-step]').length);
    for (let i = 0; i < n; i++) {
      await p.click(`button[data-step="${i}"]`);
      await p.waitForTimeout(2500);
      const r = await read();
      console.log(i + 1, '|', r[0], '|', r[1], '|', r[2], '|', r[3].slice(0, 80));
      await p.screenshot({ path: path.join(OUT, `stage${i + 1}.png`) });
    }
  } else if (mode === 'film') {
    const fps = await p.evaluate(() => new Promise(r => { let n = 0; const t0 = performance.now(); const f = () => { n++; if (performance.now() - t0 < 3000) requestAnimationFrame(f); else r(n / 3); }; requestAnimationFrame(f); }));
    console.log('fps ~', fps.toFixed(1));
    const t0 = Date.now(), seen = [];
    await p.click('#playBtn');
    while (Date.now() - t0 < 1800000) {
      await p.waitForTimeout(1000);
      const r = await read();
      if (r[0] !== 'Changeover' && seen[seen.length - 1] !== r[0]) { seen.push(r[0]); console.log(Math.round((Date.now() - t0) / 1000) + 's', r[0]); }
      if (r[5] === 'Play mission') break;
    }
    console.log('FILM order:', seen.join(' > '));
  }
  console.log(errs.slice(0, 20).join('\n') || 'no errors');
  await b.close();
})();
