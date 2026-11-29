const assert = require('node:assert/strict');
const {chromium} = require('../.qa-runtime/node_modules/playwright-core');

const guide = 'https://docs.phcode.dev/docs/tutorials/link-to-section';
const prompt = 'Make this link go to the hours at the bottom of the menu.';
const methods = [
  {label: 'Phoenix Pro', edition: 'pro', anchor: 'pro-set-link'},
  {label: 'Community (free)', edition: 'community', anchor: 'community-set-link'},
  {label: 'Ask AI (desktop)', anchor: 'desktop-ask-ai'},
];

async function checkWidth(browser, width) {
  const context = await browser.newContext({
    viewport: {width, height: 800}, reducedMotion: 'reduce', permissions: ['clipboard-read', 'clipboard-write'],
  });
  try {
    await context.route(/googletagmanager|clarity\.ms|google-analytics/, route => route.abort());
    const page = await context.newPage();
    for (const method of methods) {
      await page.goto(guide+'#compare-methods', {waitUntil: 'domcontentloaded'});
      const choices = page.getByRole('navigation', {name: 'Three ways to make the Opening hours link'});
      await page.getByRole('button', {name: /copy code/i}).first().waitFor({state:'attached'});
      assert.deepEqual(await choices.locator('strong').allTextContents(), methods.map(m => m.label));
      const link = choices.getByRole('link').filter({has: page.getByText(method.label, {exact:true})});
      assert.equal(await link.locator('img').evaluate(async img => {await img.decode(); return img.naturalWidth;}), 440);
      await link.focus(); await page.keyboard.press('Enter');
      await page.waitForURL(url => url.hash === '#'+method.anchor && (!method.edition || url.searchParams.get('edition') === method.edition));
      const target = page.locator('#'+method.anchor);
      await target.waitFor({state:'visible'});
      await page.waitForFunction(id => {const r=document.getElementById(id).getBoundingClientRect();return r.top>=-2 && r.top<innerHeight*.75;},method.anchor);
      if (method.edition) assert.equal(await page.getByRole('tab',{name:method.label}).getAttribute('aria-selected'),'true');
    }
    const sample = page.locator('article pre').filter({hasText: prompt});
    assert(await sample.evaluate(pre => pre.scrollWidth <= pre.clientWidth + 1));
    const copy = sample.locator('..').getByRole('button', {name: /copy/i});
    await copy.focus(); await copy.press('Enter');
    assert.equal(await page.evaluate(() => navigator.clipboard.readText()), prompt);
    console.log(process.platform, width, 'all three published methods and copyable prompt passed');
  } finally { await context.close(); }
}

(async () => {
  const browser=await chromium.launch({channel: 'chrome'});
  try { for (const width of [320, 390, 1280]) await checkWidth(browser, width); }
  finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode=1; });
