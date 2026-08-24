import { chromium } from '@playwright/test';

const baseUrl = 'https://3000-i2gxsm8uydb4rlufn9ne2-48af3c8f.sg1.manus.computer';
const browser = await chromium.launch({ headless: true, executablePath: '/usr/bin/chromium' });

async function motionCheck(reducedMotion = false) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  if (reducedMotion) await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(`${baseUrl}/?theme=${reducedMotion ? 'night' : 'morning'}`, { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('.sacred-reveal');
  const values = await page.evaluate(() => {
    const reveal = document.querySelector('.sacred-reveal');
    const hero = document.querySelector('.sacred-hero');
    return {
      revealAnimation: reveal ? getComputedStyle(reveal).animationName : 'missing',
      revealDuration: reveal ? getComputedStyle(reveal).animationDuration : 'missing',
      heroAnimation: hero ? getComputedStyle(hero, '::before').animationName : 'missing',
      reducedMotion: matchMedia('(prefers-reduced-motion: reduce)').matches,
    };
  });
  await page.close();
  return values;
}

async function bookingFeedbackCheck() {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await page.route('**/api/trpc/bookings.create**', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([{ result: { data: { json: { id: 999, status: 'new' } } } }]),
    });
  });
  await page.goto(`${baseUrl}/contact?theme=morning`, { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: '送出聯絡資料' }).click();
  const invalid = await page.evaluate(() => ({
    firstError: document.querySelector('#booking-firstName-error')?.textContent?.trim() || '',
    emailError: document.querySelector('#booking-email-error')?.textContent?.trim() || '',
    activeId: document.activeElement?.id || '',
    ariaInvalid: document.querySelector('#booking-firstName')?.getAttribute('aria-invalid') || '',
  }));
  await page.locator('#booking-firstName').fill('Grace');
  await page.locator('#booking-lastName').fill('Chen');
  await page.locator('#booking-email').fill('grace@example.com');
  await page.locator('#booking-message').fill('謝謝你們的同行。');
  await page.getByRole('button', { name: '送出聯絡資料' }).click();
  await page.waitForSelector('[role="status"]');
  await page.waitForFunction(() => document.activeElement?.getAttribute('role') === 'status');
  const success = await page.evaluate(() => ({
    message: document.querySelector('[role="status"]')?.textContent?.replace(/\s+/g, ' ').trim() || '',
    focusedRole: document.activeElement?.getAttribute('role') || '',
  }));
  await page.close();
  return { invalid, success };
}

const normalMotion = await motionCheck();
const reducedMotion = await motionCheck(true);
const bookingFeedback = await bookingFeedbackCheck();

console.log(JSON.stringify({ normalMotion, reducedMotion, bookingFeedback }, null, 2));
await browser.close();
