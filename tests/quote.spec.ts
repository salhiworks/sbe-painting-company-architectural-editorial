import { expect, test, type Page } from '@playwright/test';
import { collectErrors } from './site';

async function openForm(page: Page, query = '') {
  await page.goto('/quote/' + query, { waitUntil: 'networkidle' });
  await expect(page.getByRole('heading', { level: 2, name: /The work/ })).toBeVisible();
}

test('from a service to a receipt: four steps, a review, and a receipt that says it is a demo', async ({ page }) => {
  const errors = collectErrors(page);
  await openForm(page);
  await expect(page.getByRole('listitem').filter({ hasText: 'The work' }).first()).toHaveAttribute('aria-current', 'step');
  await page.getByRole('radio', { name: /Cabinet painting/ }).check();
  await page.getByLabel('Roughly how many doors and drawer fronts?').fill('24');
  await page.getByRole('radio', { name: 'Varnished or stained wood' }).check();
  await page.getByRole('group', { name: 'Are you changing the colour?' }).getByRole('radio', { name: 'Yes' }).check();
  await page.getByRole('button', { name: 'Continue' }).click();

  await expect(page.getByRole('heading', { level: 2, name: /Where/ })).toBeFocused();
  await page.getByLabel('Area or neighbourhood').fill('Redland');
  await page.getByLabel(/Postcode/).fill('BS6 6AA');
  await page.getByLabel(/Anything else we should know/).fill('Shaker doors, about ten years old.');
  await page.getByRole('button', { name: 'Continue' }).click();

  await page.getByLabel('Your name').fill('Rowan Example');
  await page.getByRole('textbox', { name: /^Email/ }).fill('rowan@limner-visitor.example');
  await page.getByRole('radio', { name: 'Email' }).check();
  await page.getByRole('button', { name: 'Continue' }).click();

  await expect(page.getByRole('heading', { level: 2, name: /Check and send/ })).toBeVisible();
  const review = page.locator('.review');
  await expect(review).toContainText('Cabinet painting');
  await expect(review).toContainText('Varnished or stained wood');
  await expect(review).toContainText('Redland, BS6 6AA');
  await expect(page.getByText('This asks for a quotation — it is not a booking.')).toBeVisible();
  await page.getByRole('button', { name: 'Send request' }).click();

  const receipt = page.locator('.receipt');
  await expect(receipt).toBeFocused();
  await expect(receipt).toContainText('Demo request recorded');
  await expect(receipt).toContainText('Demo request — it was not sent to anyone.');
  await expect(receipt.locator('.receipt-reference')).not.toBeEmpty();
  await expect(receipt).toContainText('Nothing is booked unless you accept the quotation.');
  // A new, separate request: the same service stays chosen, every answer is cleared.
  await page.getByRole('button', { name: 'Start another request' }).click();
  await expect(page.getByRole('heading', { level: 2, name: /The work/ })).toBeVisible();
  await expect(page.getByLabel('Roughly how many doors and drawer fronts?')).toHaveValue('');
  expect(errors).toEqual([]);
});

test('a step cannot be skipped: the problems are listed, linked and the first one focused', async ({ page }) => {
  await openForm(page);
  await page.getByRole('button', { name: 'Continue' }).click();
  const summary = page.getByRole('alert');
  await expect(summary).toContainText('Choose a service.');
  await expect(page.getByRole('radio', { name: /Interior painting/ })).toBeFocused();
  await page.getByRole('radio', { name: /Interior painting/ }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('alert')).toContainText('Choose an option.');
  const group = page.getByRole('group', { name: 'What kind of property?' });
  await expect(group).toHaveAttribute('aria-describedby', /error/);
});

test('contact details: an email or a phone is needed, and a chosen reply method needs its detail', async ({ page }) => {
  await openForm(page, '?service=surface-preparation');
  await expect(page.getByRole('radio', { name: /Surface preparation/ })).toBeChecked();
  await page.getByRole('checkbox', { name: 'Cracks or holes' }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByLabel('Area or neighbourhood').fill('Southville');
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByLabel('Your name').fill('Sam Example');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('alert')).toContainText('Enter an email address or a phone number.');
  await page.getByRole('radio', { name: 'Phone call' }).check();
  await page.getByRole('textbox', { name: /^Email/ }).fill('sam@limner-visitor.example');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('alert')).toContainText('Add your phone number, or choose another way to contact you.');
  await page.getByRole('textbox', { name: /^Phone/ }).fill('0117 496 0999');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('heading', { level: 2, name: /Check and send/ })).toBeVisible();
  await page.getByRole('button', { name: /Change\s*the work/ }).click();
  await expect(page.getByRole('heading', { level: 2, name: /The work/ })).toBeFocused();
});

test('while the business pauses requests, the form gives way to the phone and email', async ({ page }) => {
  // The owner pauses requests in the demo dashboard — the same switch as on a live website.
  await page.goto('/admin/');
  await page.getByRole('button', { name: /sign in/i }).first().click();
  await page.goto('/admin/#/settings/inquiries');
  const toggle = page.getByRole('switch', { name: 'Take requests online' });
  await expect(toggle).toBeChecked();
  await toggle.click();
  await expect(toggle).not.toBeChecked();
  await page.locator('form').filter({ has: toggle }).getByRole('button', { name: /^Save/ }).click();
  await expect(page.getByRole('status').or(page.getByRole('alert')).filter({ hasText: /saved/i }).first()).toBeVisible();
  await page.goto('/quote/', { waitUntil: 'networkidle' });
  await expect(page.getByRole('heading', { name: 'Online requests are paused' })).toBeVisible();
  // The built page said "taking requests": the live refresh found the change and drew it.
  await expect(page.locator('html')).toHaveAttribute('data-live-data', 'updated');
  await expect(page.locator('.quote-main').getByRole('link', { name: '0117 496 0418' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Continue' })).toHaveCount(0);
});
