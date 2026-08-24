import { chromium } from '@playwright/test';

const baseUrl = 'https://3000-i2gxsm8uydb4rlufn9ne2-48af3c8f.sg1.manus.computer';
const browser = await chromium.launch({ headless: true, executablePath: '/usr/bin/chromium' });

async function interactionCheck(theme, reducedMotion = false) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  if (reducedMotion) await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(`${baseUrl}/?theme=${theme}`, { waitUntil: 'networkidle' });
  const nav = page.locator('.nav-link').first();
  const textLink = page.locator('.sacred-text-link').first();
  const card = page.locator('.sacred-ministry-card').first();
  await nav.hover(); await page.waitForTimeout(260);
  const navHover = await nav.evaluate((node) => ({ transform: getComputedStyle(node).transform, underline: getComputedStyle(node, '::after').transform }));
  await textLink.hover(); await page.waitForTimeout(220);
  const textHover = await textLink.evaluate((node) => ({ transform: getComputedStyle(node).transform, iconTransform: getComputedStyle(node.querySelector('svg')).transform }));
  await card.hover(); await page.waitForTimeout(260);
  const cardHover = await card.evaluate((node) => ({ transform: getComputedStyle(node).transform, background: getComputedStyle(node).backgroundColor }));
  await page.goto(`${baseUrl}/contact?theme=${theme}`, { waitUntil: 'networkidle' });
  const booking = page.locator('.bw-action');
  await booking.hover(); await page.waitForTimeout(220);
  const bookingHover = await booking.evaluate((node) => ({ transform: getComputedStyle(node).transform, boxShadow: getComputedStyle(node).boxShadow }));
  await page.close();
  return { navHover, textHover, cardHover, bookingHover, reducedMotion };
}

const morning = await interactionCheck('morning');
const night = await interactionCheck('night');
const reducedMotion = await interactionCheck('morning', true);
console.log(JSON.stringify({ morning, night, reducedMotion }, null, 2));
await browser.close();
