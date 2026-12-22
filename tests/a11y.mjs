// Shared trusted browser tools; fixed-schema results, no document contents.
import { pathToFileURL } from 'node:url';
import { resolve, isAbsolute } from 'node:path';
import { serve, routes } from './a11y-preview.mjs';
const tools = process.env.A11Y_TOOLS;
if (!tools || !isAbsolute(tools)) throw new Error('tool path');
const { scan, TAGS, summarize } = await import(pathToFileURL(resolve(tools, 'scan.mjs')));
const axe = (await import(pathToFileURL(resolve(tools, 'node_modules/axe-core/axe.js')))).default;
const { server, base } = await serve();
let errors = false;
const states = [];
try {
  for (const paths of [[...routes('index.html'), ...routes('guide.html')], routes('sources.html')]) {
    const result = await scan(base, { version: 1, paths }, { inspect: async (page, report) => {
      if (!new URL(page.url()).pathname.endsWith('/index.html')) return;
      let failed = false;
      page.on('request', request => { if (new URL(request.url()).origin !== new URL(base).origin) failed = true; });
      page.on('pageerror', () => { failed = true; });
      page.on('response', response => { if (response.status() >= 400) failed = true; });
      await page.routeWebSocket('**/*', socket => { failed = true; socket.close(); });
      const csv = Array.from({ length: 96 }, (_, index) => `1-1,צריכה,02/10/2026,${String(Math.floor(index / 4)).padStart(2, '0')}:${String(index % 4 * 15).padStart(2, '0')},0.5,0`).join('\n');
      await page.locator('#csv').setInputFiles({ name: 'zz-synthetic.csv', mimeType: 'text/csv', buffer: Buffer.from(csv) });
      await page.click('#go');
      await page.waitForSelector('#plansTable tr');
      await page.addScriptTag({ content: axe.source });
      const findings = await page.evaluate(tags => window.axe.run(document, { runOnly: { type: 'tag', values: tags } }), TAGS);
      if (failed || new URL(page.url()).origin !== new URL(base).origin) throw new Error('interaction failed');
      states.push({ engine: report.engine, width: report.width, page: report.page, state: 'calculation', ...summarize(findings) });
      await page.click('#customPlanBuilder summary');
      await page.fill('#customName', 'Synthetic custom rate');
      await page.click('#customUse');
      if (!(await page.locator('#customStatus').textContent())?.trim() ||
          await page.locator('#customAmount').getAttribute('aria-invalid') !== 'true' ||
          !(await page.locator('#customAmount').getAttribute('aria-describedby')).includes('customStatus')) {
        throw new Error('missing linked validation');
      }
      await page.fill('#customAmount', '0.51');
      await page.fill('#customFixed', '10');
      await page.click('#customUse');
      await page.locator('#plansTable').getByText(/Synthetic custom rate/).waitFor();
      await page.selectOption('#currentPlan', ':custom-plan');
      if (!(await page.locator('#plansTable tr.current').textContent()).includes('Synthetic custom rate')) {
        throw new Error('custom comparison missing');
      }
      const customFindings = await page.evaluate(tags => window.axe.run(document, { runOnly: { type: 'tag', values: tags } }), TAGS);
      await page.selectOption('#customMode', 'discount');
      await page.selectOption('#customDays', 'sun-thu');
      await page.fill('#customAmount', '٢٥');
      await page.fill('#customStart', '23:00');
      await page.click('#customUse');
      if (!(await page.locator('#customStatus').textContent()).includes('Synthetic custom rate') ||
          await page.locator('#customEnd').getAttribute('aria-invalid') !== 'true') throw new Error('stale comparison not disclosed');
      await page.selectOption('#customDays', 'always');
      if (await page.locator('#customEnd').getAttribute('aria-invalid') !== null) throw new Error('obsolete window error');
      await page.selectOption('#customDays', 'sun-thu');
      await page.fill('#customEnd', '07:00');
      await page.fill('#customOutside', '0.80');
      await page.click('#customUse');
      if (!(await page.locator('#customReport').textContent()).includes('23:00')) throw new Error('missing printable terms');
      const timedFindings = await page.evaluate(tags => window.axe.run(document, { runOnly: { type: 'tag', values: tags } }), TAGS);
      const overnightHint = await page.locator('#customWindowHint').textContent();
      await page.selectOption('#customDays', 'fri-sat');
      const weekendHint = await page.locator('#customWindowHint').textContent();
      if (!weekendHint || weekendHint === overnightHint) throw new Error('weekend timing not explained');
      await page.fill('#customStart', '12:00');
      await page.fill('#customEnd', '12:00');
      await page.click('#customUse');
      const weekendLabel = await page.locator('#customDays option:checked').textContent();
      if (!(await page.locator('#customReport').textContent()).includes(weekendLabel) ||
          await page.locator('#customEnd').getAttribute('aria-invalid') !== null) throw new Error('weekend terms not applied');
      const weekendFindings = await page.evaluate(tags => window.axe.run(document, { runOnly: { type: 'tag', values: tags } }), TAGS);
      states.push({ engine: report.engine, width: report.width, page: report.page, state: 'custom-plan-weekend', ...summarize(weekendFindings) });
      if (failed) throw new Error('custom form made an unexpected request');
      states.push({ engine: report.engine, width: report.width, page: report.page, state: 'custom-plan-overnight', ...summarize(timedFindings) });
      states.push({ engine: report.engine, width: report.width, page: report.page, state: 'custom-plan', ...summarize(customFindings) });
      if (process.env.A11Y_SCREENSHOT && report.engine === 'chromium' && report.page === 1 && report.width === 390) await page.screenshot({ path: process.env.A11Y_SCREENSHOT, fullPage: true });
    } });
    console.log(JSON.stringify(result));
    errors ||= result.status !== 'pass';
  }
  console.log(JSON.stringify({ scope: 'automated-only', states }));
  if (errors || states.some(state => state.violations)) process.exitCode = 1;
} catch {
  console.log('{"schema_version":1,"status":"error","scope":"automated-only"}');
  process.exitCode = 2;
} finally { server.close(); }
