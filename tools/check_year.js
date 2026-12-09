// 自動檢查：遊戲自己連跑 365 天，看會不會出錯當掉。
// 只看「會不會壞」，不看數值好不好。用法寫在 tools/說明.md。
//
// 用法：node tools/check_year.js            （檢查正式版）
//       node tools/check_year.js beta       （檢查 beta/）
//       node tools/check_year.js "" 730     （正式版跑 730 天）
const http = require('http');
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const SUB = process.argv[2] || '';
const DAYS = Number(process.argv[3] || 365);
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.json': 'application/json' };

function startServer() {
  return new Promise(resolve => {
    const srv = http.createServer((req, res) => {
      let p = decodeURIComponent(req.url.split('?')[0]);
      if (p.endsWith('/')) p += 'index.html';
      const f = path.join(ROOT, p);
      if (!f.startsWith(ROOT) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); }
      res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' });
      fs.createReadStream(f).pipe(res);
    });
    srv.listen(0, () => resolve(srv));
  });
}

(async () => {
  const srv = await startServer();
  const url = `http://localhost:${srv.address().port}/${SUB ? SUB + '/' : ''}index.html`;
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1400, height: 900 } });
  const problems = [];
  page.on('pageerror', e => problems.push('程式錯誤：' + e.message));
  page.on('console', m => { if (m.type() === 'error') problems.push('主控台錯誤：' + m.text()); });
  page.on('requestfailed', r => problems.push('檔案讀不到：' + r.url()));
  page.on('response', r => { if (r.status() >= 400) problems.push(`檔案讀不到（${r.status()}）：` + r.url()); });

  await page.goto(url);
  await page.waitForTimeout(1500);

  const result = await page.evaluate((DAYS) => {
    const out = { problems: [], harvests: 0, sown: 0, treated: 0, deaths: 0, expanded: 0 };
    uiSettings.dayTransitionMs = 0;
    uiSettings.triviaAutoSkip = true;
    try { closeModal(); } catch (e) {}
    const codes = Object.keys(CROPS);
    let k = 0;
    const bad = v => typeof v === 'number' && !Number.isFinite(v);
    for (let d = 0; d < DAYS; d++) {
      try {
        // 測試用：錢和庫存一直補滿，才能把每個系統都走到
        state.cash = Math.max(state.cash, 200000);
        if (canExpandFarm()) { expandFarm(); out.expanded++; }
        state.beds.forEach((b, i) => { if (!b.unlocked) unlockBed(i); });
        const need = getFarmMult();
        state.beds.forEach((b, i) => {
          if (!b.unlocked) return;
          if (b.dead) { clearDeadCrop(i); out.deaths++; return; }
          if ((b.weeds || 0) > 0) { clearWeeds(i); return; }
          if (b.crop && CROPS[b.crop] && b.daysGrown >= CROPS[b.crop].days) { harvestBed(i); out.harvests++; return; }
          if (b.pest) {
            const opts = getPestTreatmentOptions(b);
            opts.forEach(o => { if (o.itemId) state.inv[o.itemId] = Math.max(state.inv[o.itemId] || 0, need * 5); });
            treatBed(i); out.treated++;
          }
          if (!b.crop && !(b.greenManureDays > 0)) {
            const c = CROPS[codes[k++ % codes.length]];
            state.inv[c.seedItem] = Math.max(state.inv[c.seedItem] || 0, need);
            sowCrop(i, c.code); out.sown++;
          }
        });
        waterAllBeds();
        executeAdvanceDaysCore(1);
        renderAll();
        if (bad(state.cash)) out.problems.push(`第 ${d + 1} 天：金錢變成 ${state.cash}`);
        state.beds.forEach((b, i) => {
          for (const key of ['water', 'health', 'fert', 'daysGrown']) {
            if (bad(b[key])) out.problems.push(`第 ${d + 1} 天：第 ${i + 1} 畦的 ${key} 變成 ${b[key]}`);
          }
        });
      } catch (e) {
        out.problems.push(`第 ${d + 1} 天出錯：${e.message}`);
        if (out.problems.length > 20) break;
      }
    }
    out.dayIdx = state.dayIdx;
    out.tier = getFarmTier().name || '';
    return out;
  }, DAYS);

  await browser.close();
  srv.close();
  const all = problems.concat(result.problems);
  console.log(`檢查網址：${url}`);
  console.log(`跑了 ${DAYS} 天（遊戲日序 ${result.dayIdx}）。播種 ${result.sown} 次、採收 ${result.harvests} 次、防治 ${result.treated} 次、清枯株 ${result.deaths} 次、擴建 ${result.expanded} 次。`);
  if (all.length) {
    console.log(`發現 ${all.length} 個問題：`);
    [...new Set(all)].slice(0, 30).forEach(p => console.log('  ' + p));
    process.exit(1);
  }
  console.log('沒有發現問題。');
})();
