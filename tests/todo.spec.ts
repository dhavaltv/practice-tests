import { test, expect } from '@playwright/test';

test('user can add a to-do item', async ({ page }) => {
  // Open the practice to-do app
  await page.goto('https://demo.playwright.dev/todomvc/');

  // Type a task and press Enter
  const input = page.getByPlaceholder('What needs to be done?');
  await input.fill('Buy eggs');
  await input.press('Enter');

  // Check the task appears in the list
  await expect(page.getByTestId('todo-title')).toHaveText('Buy cheese');
});
