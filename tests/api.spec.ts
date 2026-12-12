import { test, expect } from '@playwright/test';

/**
 * API tests using Playwright's request context.
 * Target: JSONPlaceholder, a free public fake REST API for testing.
 */
const API_BASE = 'https://jsonplaceholder.typicode.com';

test.describe('API testing', () => {
  test('GET a post returns 200 and the expected shape', async ({ request }) => {
    const response = await request.get(`${API_BASE}/posts/1`);

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body).toMatchObject({ id: 1, userId: 1 });
    expect(typeof body.title).toBe('string');
    expect(body.title.length).toBeGreaterThan(0);
  });

  test('GET users returns a non-empty list with emails', async ({ request }) => {
    const response = await request.get(`${API_BASE}/users`);

    expect(response.ok()).toBeTruthy();
    const users = await response.json();
    expect(users.length).toBeGreaterThan(0);
    for (const user of users) {
      expect(user.email).toContain('@');
    }
  });

  test('POST creates a resource and echoes the payload', async ({ request }) => {
    const payload = { title: 'QA demo post', body: 'Created by Playwright', userId: 1 };
    const response = await request.post(`${API_BASE}/posts`, { data: payload });

    expect(response.status()).toBe(201);
    const body = await response.json();
    expect(body).toMatchObject(payload);
    expect(body.id).toBeTruthy();
  });

  test('GET a missing post returns 404', async ({ request }) => {
    const response = await request.get(`${API_BASE}/posts/99999`);
    expect(response.status()).toBe(404);
  });
});
