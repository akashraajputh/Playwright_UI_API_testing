const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

test('Reqres - create, get, update user', async ({ request }) => {
  const payload = { name: 'DemoUser', job: 'qa' };

  // Create user (send JSON)
  const create = await request.post('https://reqres.in/api/users', {
    data: JSON.stringify(payload),
    headers: {
      'Content-Type': 'application/json',
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
    }
  });
  const statusCreate = create.status();
  const textCreate = await create.text();
  // If reqres.in is returning a Cloudflare challenge page (403), skip the test
  if (statusCreate === 403 && /Just a moment|Enable JavaScript|challenge-platform/.test(textCreate)) {
    test.skip('Reqres is blocked by Cloudflare in this environment; skipping API test');
    return;
  }
  expect(statusCreate).toBe(201);
  const created = JSON.parse(textCreate);
  const userId = created.id;
  expect(userId).toBeTruthy();

  // Store created id to output
  const outDir = path.join(__dirname, '..', 'output');
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir);
  fs.writeFileSync(path.join(outDir, 'api_created_user.json'), JSON.stringify(created, null, 2));

  // Try to GET the created user (reqres.in may not persist created users)
  const get = await request.get(`https://reqres.in/api/users/${userId}`);
  // Accept either 200 or 404 depending on backend behavior; if 200 try to validate id
  expect([200, 404, 204]).toContain(get.status());
  if (get.ok()) {
    const got = await get.json();
    // If the API returns a data object, we attempt a basic validation
    if (got.data) expect(got.data.id.toString()).toBe(userId.toString());
  }

  // Update user's name
  const updatedPayload = { name: 'DemoUserUpdated', job: 'qa' };
  const update = await request.put(`https://reqres.in/api/users/${userId}`, { data: updatedPayload });
  expect(update.status()).toBe(200);
  const updated = await update.json();
  expect(updated.name).toBe(updatedPayload.name);

  fs.writeFileSync(path.join(outDir, 'api_updated_user.json'), JSON.stringify(updated, null, 2));
});
