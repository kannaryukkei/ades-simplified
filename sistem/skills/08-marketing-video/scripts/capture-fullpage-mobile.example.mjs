import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync, rmSync } from 'node:fs';
const require = createRequire('/home/hatch/workspace/proof-barbershop/repo/package.json');
const { chromium } = require('playwright');
const W = '/home/hatch/workspace/marketing-ades/work60';
const browser = await chromium.launch();

// Full page native 2880 wide for true-60fps scroll pans
const ctx = await browser.newContext({ viewport: { width: 1600, height: 1600 }, deviceScaleFactor: 1.8 });
const page = await ctx.newPage();
await page.goto('file:///home/hatch/workspace/marketing-ades/kopi-embed.html');
await page.waitForTimeout(3000);
await page.evaluate(async () => {
  document.querySelectorAll('.reveal').forEach((e) => e.classList.add('in'));
  const r = document.getElementById('jam');
  r.value = '16.75'; r.dispatchEvent(new Event('input', { bubbles: true }));
  window.scrollTo(0, document.body.scrollHeight);
});
await page.waitForTimeout(1200);
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(500);
await page.screenshot({ path: `${W}/fullpage.jpg`, type: 'jpeg', quality: 92, fullPage: true });
console.log('fullpage done');
await ctx.close();

// Mobile responsiveness proof via screencast
rmSync(`${W}/mobile`, { recursive: true, force: true });
mkdirSync(`${W}/mobile`, { recursive: true });
const mctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
const mpage = await mctx.newPage();
await mpage.goto('file:///home/hatch/workspace/marketing-ades/kopi-embed.html');
await mpage.waitForTimeout(3000);
await mpage.evaluate(() => {
  document.documentElement.style.scrollBehavior = 'auto';
  const r = document.getElementById('jam');
  if (r) { r.value = '8.5'; r.dispatchEvent(new Event('input', { bubbles: true })); }
  window.scrollTo(0, 0);
});
await mpage.waitForTimeout(600);
const cdp = await mctx.newCDPSession(mpage);
let n = 0;
cdp.on('Page.screencastFrame', async (ev) => {
  writeFileSync(`${W}/mobile/${String(n++).padStart(4, '0')}.jpg`, Buffer.from(ev.data, 'base64'));
  try { await cdp.send('Page.screencastFrameAck', { sessionId: ev.sessionId }); } catch {}
});
await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 88, maxWidth: 1170, maxHeight: 2532, everyNthFrame: 1 });
await mpage.evaluate(async () => {
  const range = document.getElementById('jam');
  const ease = (t) => t < .5 ? 2*t*t : 1 - Math.pow(-2*t + 2, 2) / 2;
  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  const seg = (t, a, b) => ease(clamp01((t - a) / (b - a)));
  const lerp = (a, b, t) => a + (b - a) * t;
  const start = performance.now();
  await new Promise((resolve) => {
    function frame(now) {
      const t = (now - start) / 1000;
      if (range) {
        range.value = String(lerp(8.5, 15.5, seg(t, 0.3, 1.5)));
        range.dispatchEvent(new Event('input', { bubbles: true }));
      }
      window.scrollTo(0, t >= 1.6 ? lerp(0, 1900, seg(t, 1.6, 3.0)) : 0);
      if (t < 3.4) requestAnimationFrame(frame); else resolve();
    }
    requestAnimationFrame(frame);
  });
});
await mpage.waitForTimeout(300);
await cdp.send('Page.stopScreencast');
await mpage.waitForTimeout(300);
console.log('mobile frames', n);
await mctx.close();
await browser.close();
