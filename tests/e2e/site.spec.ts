import { test, expect } from '@playwright/test';

const semRolagemHorizontal = (page: import('@playwright/test').Page) =>
  page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);

test('h1 visível', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Céu\s*Aberto/);
});

for (const vp of [{ width: 360, height: 740 }, { width: 390, height: 844 }, { width: 768, height: 1024 }, { width: 1024, height: 768 }, { width: 1280, height: 800 }, { width: 1440, height: 900 }]) {
  test(`sem rolagem horizontal em ${vp.width}x${vp.height}`, async ({ page }) => {
    await page.setViewportSize(vp);
    await page.goto('/');
    await page.waitForTimeout(500);
    expect(await semRolagemHorizontal(page)).toBe(true);
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await page.waitForTimeout(500);
    expect(await semRolagemHorizontal(page)).toBe(true);
  });
}

test('menu mobile abre e fecha', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const botao = page.getByRole('button', { name: /menu/i });
  await expect(botao).toHaveAttribute('aria-expanded', 'false');
  await botao.click();
  await expect(botao).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('#menu-mobile')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(botao).toHaveAttribute('aria-expanded', 'false');
  await botao.click();
  await page.locator('#menu-mobile a[href="#tipos"]').click();
  await expect(botao).toHaveAttribute('aria-expanded', 'false');
});

test('0 erros de console ao rolar até o fim', async ({ page }) => {
  const erros: string[] = [];
  page.on('console', (m) => m.type() === 'error' && erros.push(m.text()));
  page.on('pageerror', (e) => erros.push(e.message));
  await page.goto('/');
  const total = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < total; y += 1500) {
    await page.evaluate((v) => window.scrollTo(0, v), y);
    await page.waitForTimeout(40);
  }
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await page.waitForTimeout(500);
  expect(erros).toEqual([]);
});

test('movimento reduzido mantém vídeo e conteúdo', async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto('/');
  await expect(page.locator('video').first()).toHaveAttribute('src', /noite-/);
  await expect(page.getByText('continua aberto.')).toBeVisible({ timeout: 2000 });
  await expect(page.locator('#curiosidades summary').first()).toBeVisible({ timeout: 2000 });
  await ctx.close();
});

test('alternar tema persiste', async ({ page }) => {
  await page.goto('/');
  const botao = page.getByRole('button', { name: 'Tema claro' });
  const antes = await page.evaluate(() => document.documentElement.dataset.theme);
  await botao.click();
  const depois = await page.evaluate(() => document.documentElement.dataset.theme);
  expect(depois).not.toBe(antes);
  await expect(botao).toHaveAttribute('aria-pressed', String(depois === 'light'));
  await page.reload();
  expect(await page.evaluate(() => document.documentElement.dataset.theme)).toBe(depois);
});

test('todas as âncoras apontam para alvos existentes', async ({ page }) => {
  await page.goto('/');
  const hrefs = await page.$$eval('a[href^="#"]', (as) => [...new Set(as.map((a) => a.getAttribute('href')!))]);
  expect(hrefs.length).toBeGreaterThan(5);
  for (const h of hrefs) expect(await page.locator(h).count(), h).toBe(1);
});

test('toda imagem tem alt', async ({ page }) => {
  await page.goto('/');
  expect(await page.locator('img:not([alt])').count()).toBe(0);
});
