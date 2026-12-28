import { expect, test } from '@playwright/test';

// Quick end-to-end checks of the main journeys. Unit tests cover the logic in src/lib.

test('home shows the room with the visible books and projects list', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText("Sneha's Workstation");
  await expect(page.locator('[data-project-id]')).toHaveCount(3);
  await expect(page.locator('.card')).toHaveCount(3);
});

test('clicking a book opens its notebook on the desk', async ({ page }) => {
  await page.goto('/');
  await page.locator('[data-project-id="socratic-dialectic"]').click();
  const notebook = page.locator('[data-notebook="socratic-dialectic"]');
  await expect(notebook).toBeVisible();
  await expect(page.locator('[data-notebook]:visible')).toHaveCount(1);
  await expect(page.locator('[data-project-id="socratic-dialectic"]')).toHaveAttribute('aria-pressed', 'true');

  // The highlighted link in the notebook leads to the project's row in the list
  await notebook.getByRole('link', { name: 'See it in the project list' }).click();
  await expect(page.locator('#project-socratic-dialectic')).toBeFocused();
});

test('finished work leads and a short list has no filter panel', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.card').first()).toHaveAttribute('id', 'project-sun-and-soil-planner');
  await expect(page.locator('#project-burn-rate-tycoon')).toContainText('In progress');
  await expect(page.locator('[data-notebook="sun-and-soil-planner"]')).toBeVisible();
  await expect(page.locator('[data-filters]')).toHaveCount(0);
});

test('the lamp switches between day and evening and remembers it', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  await page.getByRole('button', { name: 'Turn on the lamp' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'evening');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'evening');
  await expect(page.getByRole('button', { name: 'Evening. Switch to day' })).toBeVisible();
});

test('a project page has its details and a way back', async ({ page }) => {
  await page.goto('/projects/sun-and-soil-planner/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Sun & Soil Planner');
  await expect(page.getByRole('navigation', { name: 'More projects' })).toBeVisible();
  await page.getByRole('navigation', { name: 'Breadcrumb' }).getByRole('link').first().click();
  await expect(page.locator('[data-project-id]')).toHaveCount(3);
});

test('hidden projects are not published', async ({ page }) => {
  const response = await page.goto('/projects/kata-and-stillness/');
  expect(response?.status()).toBe(404);
});

test('unknown pages show the friendly 404', async ({ page }) => {
  const response = await page.goto('/no-such-page/');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('This page fell behind the bookshelf.');
});

test('nothing scrolls sideways on a small phone', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  for (const path of ['/', '/projects/sun-and-soil-planner/']) {
    await page.goto(path);
    const width = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(width).toBeLessThanOrEqual(320);
  }
});

test('the artwork is on the page and the galaxy opens Astronomy Tools', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('img', { name: /tree on a dark shore/ })).toBeVisible();
  await expect(page.getByRole('link', { name: /galaxy full of stars/ })).toHaveAttribute('href', /astronomy-tools/);
  await expect(page.locator('#about figure img')).toHaveCount(5);
});
