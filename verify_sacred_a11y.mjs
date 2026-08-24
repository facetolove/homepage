import { chromium } from '@playwright/test';

const baseUrl = 'https://3000-i2gxsm8uydb4rlufn9ne2-48af3c8f.sg1.manus.computer';
const browser = await chromium.launch({ headless: true, executablePath: '/usr/bin/chromium' });

async function focusCheck(path, viewport, tabCount = 18) {
  const page = await browser.newPage({ viewport });
  await page.goto(`${baseUrl}${path}`, { waitUntil: 'networkidle' });
  const checks = [];
  for (let step = 0; step < tabCount; step += 1) {
    await page.keyboard.press('Tab');
    const result = await page.evaluate(() => {
      const element = document.activeElement;
      const style = getComputedStyle(element);
      return {
        tag: element?.tagName || '',
        controlType: element instanceof HTMLInputElement ? element.type : element instanceof HTMLTextAreaElement ? 'textarea' : '',
        label: element?.getAttribute('aria-label') || element?.textContent?.trim().slice(0, 60) || '',
        outlineStyle: style.outlineStyle,
        outlineWidth: style.outlineWidth,
        outlineColor: style.outlineColor,
      };
    });
    checks.push(result);
  }
  await page.close();
  return checks;
}

async function reducedMotionCheck() {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(`${baseUrl}/?theme=night`, { waitUntil: 'networkidle' });
  const result = await page.evaluate(() => {
    const hero = document.querySelector('.sacred-hero');
    const ministry = document.querySelector('.sacred-ministry-card');
    return {
      heroBeforeAnimation: hero ? getComputedStyle(hero, '::before').animationName : 'missing',
      ministryTransform: ministry ? getComputedStyle(ministry).transform : 'missing',
      reducedMotion: matchMedia('(prefers-reduced-motion: reduce)').matches,
    };
  });
  await page.close();
  return result;
}

const morningDesktop = await focusCheck('/?theme=morning', { width: 1280, height: 900 });
const nightDesktop = await focusCheck('/?theme=night', { width: 1280, height: 900 });
const morningBookingDesktop = await focusCheck('/contact?theme=morning', { width: 1280, height: 900 }, 26);
const nightBookingDesktop = await focusCheck('/contact?theme=night', { width: 1280, height: 900 }, 26);
const morningMobile = await focusCheck('/contact?theme=morning', { width: 375, height: 812 });
const nightMobile = await focusCheck('/contact?theme=night', { width: 375, height: 812 });
const reducedMotion = await reducedMotionCheck();

function focusSummary(items) {
  return {
    visibleFocusCount: items.filter((item) => item.outlineStyle !== 'none' && item.outlineWidth !== '0px').length,
    elements: items.filter((item) => item.outlineStyle !== 'none' && item.outlineWidth !== '0px').map((item) => `${item.tag}${item.controlType ? `:${item.controlType}` : ''} ${item.label}`),
  };
}

console.log(JSON.stringify({
  morningDesktop: focusSummary(morningDesktop),
  nightDesktop: focusSummary(nightDesktop),
  morningBookingDesktop: focusSummary(morningBookingDesktop),
  nightBookingDesktop: focusSummary(nightBookingDesktop),
  morningMobile: focusSummary(morningMobile),
  nightMobile: focusSummary(nightMobile),
  reducedMotion,
}, null, 2));

await browser.close();
