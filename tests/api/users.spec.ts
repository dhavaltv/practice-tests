import { test, expect } from '@playwright/test';

test('GET user 1 returns status 200 and the expected name', async ({ request }) => {
  const response = await request.get('https://jsonplaceholder.typicode.com/users/1');

  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body.id).toBe(1);
  expect(body.name).toBe('Leanne Graham');
});

test('GET a user that does not exist returns status 404', async ({ request }) => {
  const response = await request.get('https://jsonplaceholder.typicode.com/users/9999');

  expect(response.status()).toBe(404);
});
