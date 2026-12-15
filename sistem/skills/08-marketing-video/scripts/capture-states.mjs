// Example deterministic state capture (Kopi Pagi). Adapt CONFIG, selectors,
// scroll positions, and interaction states to the target site before running.
// Requires: npm i playwright && npx playwright install chromium
import { mkdirSync } from 'node:fs';
import { chromium } from 'playwright';
const CONFIG = {
  siteUrl: process.env.SITE_URL || 'file:///ABSOLUTE/PATH/TO/site.html',
  outDir: process.env.OUT_DIR || '/tmp/ades-video/states',
};

const out = CONFIG.outDir;
mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1600, height: 1600 } });
await page.goto(CONFIG.siteUrl);
await page.waitForTimeout(2800);
await page.evaluate(() => {
  document.querySelectorAll('.reveal').forEach((el) => el.classList.add('in'));
  const style = document.createElement('style');
  style.textContent = '*{animation-duration:.01ms!important;transition-duration:.01ms!important}';
  document.head.appendChild(style);
});

async function setTime(value) {
  await page.evaluate((value) => {
    const range = document.getElementById('jam');
    range.value = String(value);
    range.dispatchEvent(new Event('input', { bubbles: true }));
    range.value = String(value + 0.001);
    range.dispatchEvent(new Event('input', { bubbles: true }));
  }, value);
  await page.waitForTimeout(220);
}
async function shot(name) {
  await page.screenshot({ path: `${out}/${name}.jpg`, type: 'jpeg', quality: 94 });
  console.log(name);
}

await page.evaluate(() => window.scrollTo(0, 0));
await setTime(7.71);
await shot('hero-morning');

const steps = 24;
for (let i = 0; i <= steps; i++) {
  const t = i / steps;
  const eased = t < .5 ? 2*t*t : 1 - Math.pow(-2*t + 2, 2) / 2;
  await setTime(7.71 + (16.75 - 7.71) * eased);
  await shot(`slider-${String(i).padStart(2, '0')}`);
}
await shot('hero-afternoon');

for (const [name, y] of [['roast',1600],['menu',2798],['room',4320],['location',4545]]) {
  await page.evaluate((y) => window.scrollTo(0, y), y);
  await page.waitForTimeout(350);
  await shot(name);
  if (name === 'menu') {
    await page.evaluate(() => {
      document.querySelectorAll('.filter-btn')[1].click();
      for (const itemName of ['Espresso','Kopi Susu Pagi']) {
        const item = [...document.querySelectorAll('.menu-card')].find((e) => e.dataset.name === itemName);
        const buttons = [...item.querySelectorAll('button')];
        buttons[buttons.length - 1].click();
      }
    });
    await page.waitForTimeout(450);
    await shot('menu-order');
  }
}

await page.evaluate(() => window.scrollTo(0, 0));
for (let i = 0; i <= 16; i++) {
  const t = i / 16;
  const eased = t < .5 ? 2*t*t : 1 - Math.pow(-2*t + 2, 2) / 2;
  await setTime(16.75 + (7.71 - 16.75) * eased);
  await shot(`return-${String(i).padStart(2, '0')}`);
}

await browser.close();
