import type { Page } from '@playwright/test';

export const STABILIZE_CSS = `
  *, *::before, *::after {
    animation: none !important;
    transition: none !important;
    caret-color: transparent !important;
  }
  html { scroll-behavior: auto !important; }
  nextjs-portal { display: none !important; }
  /* Keep the sticky header from overlaying isolated section screenshots when
     Playwright scrolls an element into view. It still renders at the top of
     full-page captures, and the header has its own snapshot. */
  header { position: static !important; }
`;

export async function openStable(page: Page, routePath: string) {
  await page.goto(routePath, { waitUntil: 'load', timeout: 60_000 });
  await page.addStyleTag({ content: STABILIZE_CSS });
  await page.evaluate(async () => {
    await document.fonts.ready;
    window.scrollTo(0, 0);
  });
  const darkRequested = await page.evaluate(
    () => window.localStorage.getItem('enne-theme') === 'dark'
  );
  if (darkRequested) {
    await page.waitForFunction(() => document.documentElement.classList.contains('dark'));
  }
  await page.waitForTimeout(250);
}

export async function settleMotion(page: Page, ms = 1200) {
  await page.waitForTimeout(ms);
  await page.evaluate(async () => {
    await document.fonts.ready;
  });
}
