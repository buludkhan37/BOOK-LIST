import { test, expect } from '@playwright/test';

test.describe('Список книг', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/books');
  });

  test('должен отображать заголовок и таблицу книг', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Книги');
    await expect(page.locator('table')).toBeVisible();
    const rows = page.locator('tbody tr');
    await expect(rows).not.toHaveCount(0);
  });

  test('должен фильтровать книги по поиску', async ({ page }) => {
    const searchInput = page.locator('input[placeholder*="названию"]');
    await searchInput.fill('Война');
    await page.waitForTimeout(500);
    const rows = page.locator('tbody tr');
    await expect(rows.first()).toContainText('Война и мир');
  });

  test('должен открывать карточку книги при клике', async ({ page }) => {
    const firstRow = page.locator('tbody tr').first();
    await firstRow.click();
    await expect(page).toHaveURL(/\/books\/\d+/);
    await expect(page.locator('h1')).toContainText('Карточка книги');
  });

  test('должен открывать форму создания книги', async ({ page }) => {
    await page.getByRole('button', { name: 'Добавить книгу' }).click();
    await expect(page).toHaveURL('/books/new');
    await expect(page.locator('h1')).toContainText('Новая книга');
  });
});

test.describe('Авторы', () => {
  test('должен отображать список авторов', async ({ page }) => {
    await page.goto('/authors');
    await expect(page.locator('h1')).toContainText('Авторы');
    await expect(page.locator('table')).toBeVisible();
    const rows = page.locator('tbody tr');
    await expect(rows).not.toHaveCount(0);
  });

  test('должен открывать диалог создания автора', async ({ page }) => {
    await page.goto('/authors');
    await page.getByRole('button', { name: 'Добавить автора' }).click();
    await expect(page.locator('.p-dialog')).toBeVisible();
    await expect(page.locator('.p-dialog-header')).toContainText('Новый автор');
  });
});
