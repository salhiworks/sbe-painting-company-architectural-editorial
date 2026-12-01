import { expect, test } from '@playwright/test';
import { PAGES } from './site';

// The demo runs entirely in the browser: no request ever leaves for Supabase,
// Resend or any other host — not while browsing, sending a request, or using
// the demo dashboard.
test('the demo never contacts Supabase, Resend or any third-party host', async ({ page, baseURL }) => {
  test.skip(!!process.env.LIMNER_URL, 'a live build talks to its own backend by design');
  test.setTimeout(90_000);
  const origin = new URL(baseURL!).origin;
  const outside: string[] = [];
  page.on('request', (r) => {
    const url = r.url();
    if (!url.startsWith(origin) && !url.startsWith('data:') && !url.startsWith('blob:')) outside.push(url);
  });
  for (const path of PAGES) await page.goto(path, { waitUntil: 'networkidle' });
  await page.goto('/quote/?service=cabinet-painting', { waitUntil: 'networkidle' });
  await page.getByLabel('Roughly how many doors and drawer fronts?').fill('24');
  await page.getByRole('radio', { name: 'Varnished or stained wood' }).check();
  await page.getByRole('group', { name: 'Are you changing the colour?' }).getByRole('radio', { name: 'Yes' }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByLabel('Area or neighbourhood').fill('Redland');
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByLabel('Your name').fill('Iso Example');
  await page.getByRole('textbox', { name: /^Email/ }).fill('iso@limner-visitor.example');
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('button', { name: 'Send request' }).click();
  await expect(page.locator('.receipt')).toBeVisible();
  await page.goto('/admin/');
  await page.getByRole('button', { name: /sign in/i }).first().click();
  await page.getByRole('button', { name: 'Sign out' }).first().waitFor();
  for (const hash of ['#/leads', '#/website', '#/services', '#/projects', '#/settings']) {
    await page.goto(`/admin/${hash}`, { waitUntil: 'networkidle' });
  }
  expect(outside.filter((u) => /supabase|resend/i.test(u)), 'Supabase or Resend').toEqual([]);
  expect(outside, 'any other host').toEqual([]);
});
