import { test } from '../fixtures/accountFixtures';
import { expect } from '@playwright/test';
import { automationExerciseBaseURL } from '../config/config';
import { CookieConsentHelper } from '../helpers/cookieConsent';

test('should login with newly created account', async ({ page, testUser }) => {

     await page.goto(`${automationExerciseBaseURL}`);
         const cookieConsentHelper = new CookieConsentHelper(page);
         await cookieConsentHelper.acceptCookies();
        await page.getByRole('listitem').filter({ hasText: 'Signup / Login' }).click();
  await page.locator('form').filter({ hasText: 'Login' }).getByPlaceholder('Email Address').fill(testUser.email);
  await page.getByRole('textbox', { name: 'Password' }).fill(testUser.password);
  await page.getByRole('button', {name: 'Login'}).click();
  await expect(page.getByText('Logged in as Patryk')).toBeVisible();
  
});
