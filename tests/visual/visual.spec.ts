import { expect, test } from '@playwright/test';
import { openStable } from '../helpers/stable';

const ROUTES = [
  { name: 'home', path: '/' },
  { name: 'participar', path: '/participar' },
  { name: 'forma', path: '/forma' },
  { name: 'identidad', path: '/identidad' },
  { name: 'compute', path: '/compute' },
  { name: 'proyecto', path: '/proyecto' },
  { name: 'comunidad', path: '/comunidad' },
  { name: 'exploracion', path: '/exploracion' },
  { name: 'recursos', path: '/cuenta/recursos' },
];

for (const route of ROUTES) {
  test(`route ${route.name}`, async ({ page }) => {
    await openStable(page, route.path);
    await expect(page).toHaveScreenshot(`route-${route.name}.png`, {
      fullPage: true,
    });
  });
}

test.describe('home sections', () => {
  test('header', async ({ page }) => {
    await openStable(page, '/');
    await expect(page.locator('header').first()).toHaveScreenshot('home-header.png');
  });

  test('hero', async ({ page }) => {
    await openStable(page, '/');
    await expect(page.locator('main section').first()).toHaveScreenshot('home-hero.png');
  });

  test('origin', async ({ page }) => {
    await openStable(page, '/');
    await expect(page.locator('#origen')).toHaveScreenshot('home-origin.png');
  });

  test('compute', async ({ page }) => {
    await openStable(page, '/');
    const section = page.locator('main section').filter({ hasText: 'Toda capacidad cuenta.' }).first();
    await expect(section).toHaveScreenshot('home-compute.png');
  });

  test('community', async ({ page }) => {
    await openStable(page, '/');
    const section = page.locator('main section').filter({ hasText: 'Nada se construye solo.' }).first();
    await expect(section).toHaveScreenshot('home-community.png');
  });

  test('footer', async ({ page }) => {
    await openStable(page, '/');
    await expect(page.locator('footer')).toHaveScreenshot('home-footer.png');
  });
});

test('open navigation menu', async ({ page }) => {
  await openStable(page, '/');
  const trigger = page.locator('button[aria-controls="menu-editorial-enne"]');
  await trigger.click();
  const dialog = page.locator('#menu-editorial-enne');
  await expect(dialog).toBeVisible();
  await page.waitForTimeout(450);
  await expect(page).toHaveScreenshot('state-menu-open.png');
});
