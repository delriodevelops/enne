import { expect, test } from '@playwright/test';
import { openStable, settleMotion } from '../helpers/stable';

const INTERACTIVE_PROJECTS = new Set(['desktop', 'desktop-dark']);

test.describe('participation form states', () => {
  test.beforeEach(({}, testInfo) => {
    test.skip(
      !INTERACTIVE_PROJECTS.has(testInfo.project.name),
      'Interactive form states are covered at desktop in light and dark themes; route snapshots cover tablet and mobile layouts.'
    );
  });

  test('initial form', async ({ page }) => {
    await openStable(page, '/participar');
    await expect(page.locator('main form')).toHaveScreenshot('form-initial.png');
  });

  test('unified memory hardware family selection', async ({ page }) => {
    await openStable(page, '/participar');
    await page.getByRole('button', { name: /Estaci.n integrada/i }).click();
    await expect(page.getByText('Memoria unificada o compartida total (GB)')).toBeVisible();
    await expect(page.locator('main form')).toHaveScreenshot('form-hardware-unified.png');
  });

  test('server validation error state', async ({ page }) => {
    await openStable(page, '/participar');
    await page.getByLabel(/Modelo o descripci.n del sistema/).fill('Equipo de prueba visual');
    await page.getByRole('button', { name: 'Registrar equipo' }).click();
    await expect(page.getByRole('alert')).toBeVisible();
    await expect(page.locator('main form')).toHaveScreenshot('form-error.png');
  });

  test('success state', async ({ page }) => {
    await page.route('**/api/v1/me/systems', async (route) => {
      if (route.request().method() !== 'POST') {
        await route.continue();
        return;
      }
      await route.fulfill({
        status: 201,
        contentType: 'application/json',
        body: JSON.stringify({ system: { id: 'visual-regression-only' } }),
      });
    });
    await openStable(page, '/participar');
    await page.getByLabel(/Modelo o descripci.n del sistema/).fill('Equipo de prueba visual');
    await page.getByRole('checkbox').check();
    await page.getByRole('button', { name: 'Registrar equipo' }).click();
    await expect(page.getByRole('status')).toBeVisible();
    await expect(page.locator('main form')).toHaveScreenshot('form-success.png');
  });
});

test.describe('Forma Lab controls', () => {
  test.beforeEach(({}, testInfo) => {
    test.skip(
      !INTERACTIVE_PROJECTS.has(testInfo.project.name),
      'Interactive Forma Lab control states are covered at desktop in light and dark themes; route snapshots cover tablet and mobile layouts.'
    );
  });

  const labRoot = (page: import('@playwright/test').Page) =>
    page.locator('main .mineral-grid > div.space-y-10');

  test('Colectividad initial and art direction mode', async ({ page }) => {
    await openStable(page, '/forma');
    const root = labRoot(page);
    await expect(root).toHaveScreenshot('forma-colectividad.png');
    await page.getByRole('button', { name: 'Dirección de arte', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Selección de candidatos' })).toBeVisible();
    await expect(root).toHaveScreenshot('forma-colectividad-direccion.png');
  });

  test('Genoma workspace', async ({ page }) => {
    await openStable(page, '/forma');
    await page.getByRole('button', { name: 'Genoma', exact: true }).click();
    await expect(page.getByText('Ejemplos sintéticos internos:')).toBeVisible();
    await expect(labRoot(page)).toHaveScreenshot('forma-genoma.png');
  });

  test('Continuidad workspace', async ({ page }) => {
    await openStable(page, '/forma');
    await page.getByRole('button', { name: 'Continuidad', exact: true }).click();
    await expect(page.getByText('Modo óptico')).toBeVisible();
    await expect(labRoot(page)).toHaveScreenshot('forma-continuidad.png');
  });

  test('Archivo cultural workspace', async ({ page }) => {
    await openStable(page, '/forma');
    await page.getByRole('button', { name: 'Archivo cultural', exact: true }).click();
    await expect(page.getByText(/Nueve interpretaciones geométricas/)).toBeVisible();
    await expect(labRoot(page)).toHaveScreenshot('forma-archivo.png');
  });
});

test.describe('static animation states', () => {
  test.beforeEach(({}, testInfo) => {
    test.skip(
      !INTERACTIVE_PROJECTS.has(testInfo.project.name),
      'Static animation boundary states are covered at desktop in light and dark themes.'
    );
  });

  test('brand signature initial and final states', async ({ page }) => {
    await openStable(page, '/identidad');
    const section = page.locator('#movimiento');
    await section.scrollIntoViewIfNeeded();
    await expect(section).toHaveScreenshot('motion-origin-final.png');

    await page.getByRole('button', { name: /0\.0 s\s+Origen/ }).click();
    await settleMotion(page, 1300);
    await expect(section).toHaveScreenshot('motion-origin-initial.png');
  });
});
