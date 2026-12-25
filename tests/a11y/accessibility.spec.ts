import { expect, test, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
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

const DARK_ROUTES = ['/', '/participar', '/forma', '/identidad'];

const AXE_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

// Reviewed baseline of pre-existing axe violations.
// Keys are route keys ("/") or "dark:/" with counts of violating nodes per rule.
// New rules or increased node counts fail; fixes should shrink the baseline.
export const AXE_BASELINE: Record<string, Record<string, number>> = {
  '/forma': { label: 1 },
  '/identidad': { 'label-content-name-mismatch': 6 },
  '/comunidad': { 'color-contrast': 1 },
  'dark:/forma': { label: 1 },
  'dark:/identidad': {
    'color-contrast': 11,
    'label-content-name-mismatch': 6,
  },
};

async function audit(page: Page, key: string) {
  const results = await new AxeBuilder({ page }).withTags(AXE_TAGS).analyze();
  const actual: Record<string, number> = {};
  for (const violation of results.violations) {
    actual[violation.id] = violation.nodes.length;
    const targets = violation.nodes.slice(0, 3).map((node) => node.target.join(' ')).join(' | ');
    console.log(
      `AXE ${key} ${violation.id} (${violation.impact ?? 'unknown'}) x${violation.nodes.length}: ${targets}`
    );
  }
  return actual;
}

function expectNoNewViolations(key: string, actual: Record<string, number>) {
  const baseline = AXE_BASELINE[key] ?? {};
  const regressions: string[] = [];
  for (const [rule, count] of Object.entries(actual)) {
    const allowed = baseline[rule] ?? 0;
    if (count > allowed) {
      regressions.push(`${rule}: ${count} violations (baseline allows ${allowed})`);
    }
  }
  expect(regressions, `New accessibility violations on ${key}`).toEqual([]);
}

test.describe('automated accessibility baseline', () => {
  for (const route of ROUTES) {
    test(`axe light ${route.name}`, async ({ page }) => {
      await openStable(page, route.path);
      const actual = await audit(page, route.path);
      expectNoNewViolations(route.path, actual);
    });
  }

  for (const routePath of DARK_ROUTES) {
    test(`axe dark ${routePath}`, async ({ page }) => {
      await page.addInitScript(() => {
        try {
          window.localStorage.setItem('enne-theme', 'dark');
        } catch {
          // storage not available
        }
      });
      await openStable(page, routePath);
      const actual = await audit(page, `dark:${routePath}`);
      expectNoNewViolations(`dark:${routePath}`, actual);
    });
  }
});

test.describe('keyboard, focus and motion checks', () => {
  test('skip link receives visible focus and targets main content', async ({ page }) => {
    await openStable(page, '/');
    await page.keyboard.press('Tab');
    const focused = await page.evaluate(() => {
      const el = document.activeElement as HTMLElement | null;
      if (!el) return null;
      const style = window.getComputedStyle(el);
      return {
        text: el.textContent?.trim(),
        href: el.getAttribute('href'),
        outlineStyle: style.outlineStyle,
        outlineWidth: style.outlineWidth,
      };
    });
    expect(focused?.href).toBe('#contenido-principal');
    expect(focused?.text).toContain('Saltar al contenido principal');
    expect(focused?.outlineStyle).not.toBe('none');
    expect(parseFloat(focused?.outlineWidth ?? '0')).toBeGreaterThanOrEqual(2);
  });

  test('navigation menu exposes state and closes with Escape', async ({ page }) => {
    await openStable(page, '/');
    const trigger = page.locator('button[aria-controls="menu-editorial-enne"]');
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await trigger.click();
    const dialog = page.locator('#menu-editorial-enne');
    await expect(dialog).toBeVisible();
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  test('theme control toggles the dark surface and exposes its current label', async ({ page }) => {
    await openStable(page, '/');
    const toggle = page.locator('footer button').first();
    await expect(toggle).toHaveAccessibleName(/Carb.n/);
    await toggle.click();
    await expect(page.locator('html')).toHaveClass(/dark/);
    await expect(toggle).toHaveAccessibleName(/Caliza/);
  });

  test('reduced motion disables smooth scrolling and reduces transitions', async ({ page }) => {
    await openStable(page, '/');
    const styles = await page.evaluate(() => {
      const root = window.getComputedStyle(document.documentElement);
      const button = document.querySelector('a, button');
      const control = button ? window.getComputedStyle(button) : null;
      return {
        scrollBehavior: root.scrollBehavior,
        transitionDuration: control?.transitionDuration ?? '',
      };
    });
    expect(styles.scrollBehavior).toBe('auto');
    expect(styles.transitionDuration).toMatch(/0\.00001s|0\.01ms|1e-05s/);
  });

  test('navigation dialog exposes a name, modal state and keyboard dismissal', async ({ page }) => {
    await openStable(page, '/');
    const trigger = page.locator('button[aria-controls="menu-editorial-enne"]');
    await trigger.focus();
    await page.keyboard.press('Enter');
    const dialog = page.getByRole('dialog', { name: 'Menú editorial' });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAttribute('aria-modal', 'true');
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
  });

  test('participation form exposes labels, pressed states and an alert landmark for errors', async ({ page }) => {
    await openStable(page, '/participar');
    const modelInput = page.getByLabel(/Modelo o descripci.n del sistema/);
    await expect(modelInput).toBeVisible();
    const computeArea = page.getByRole('button', { name: 'Recursos de cómputo' });
    const softwareArea = page.getByRole('button', { name: 'Ingeniería de software' });
    await expect(computeArea).toHaveAttribute('aria-pressed', 'true');
    await softwareArea.click();
    await expect(softwareArea).toHaveAttribute('aria-pressed', 'true');
    await computeArea.click();
    await expect(computeArea).toHaveAttribute('aria-pressed', 'false');
    const gpuFamily = page.getByRole('button', { name: /Acelerador dedicado/ });
    await expect(gpuFamily).toHaveAttribute('aria-pressed', 'true');
    await modelInput.fill('Equipo de prueba');
    await page.getByRole('button', { name: 'Registrar equipo' }).click();
    await expect(page.getByRole('alert')).toBeVisible();
  });

  test('home exploration accordion exposes expanded state during keyboard activation', async ({ page }) => {
    await openStable(page, '/');
    const firstTopic = page.locator('main button[aria-expanded]').first();
    const before = await firstTopic.getAttribute('aria-expanded');
    await firstTopic.focus();
    await page.keyboard.press('Enter');
    await expect(firstTopic).toHaveAttribute('aria-expanded', before === 'true' ? 'false' : 'true');
  });
});
