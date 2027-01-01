import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from 'playwright/test';
import type { DemoWorld } from '../support/world';

Given('the user opens the sign-in page', async function (this: DemoWorld) {
  await this.page.goto(`${this.baseUrl}/en/login`);
});

When('the user signs in with valid credentials', async function (this: DemoWorld) {
  await this.page.getByLabel('Email').fill('learner@example.com');
  await this.page.getByLabel('Password').fill('correct-horse');
  await this.page.getByRole('button', { name: 'Sign in' }).click();
});

When('the user signs in with an incorrect password', async function (this: DemoWorld) {
  await this.page.getByLabel('Email').fill('learner@example.com');
  await this.page.getByLabel('Password').fill('wrong-password');
  await this.page.getByRole('button', { name: 'Sign in' }).click();
});

Then('the user reaches the account page', async function (this: DemoWorld) {
  await expect(this.page).toHaveURL(/\/en\/account$/);
});

Then('the page shows {string}', async function (this: DemoWorld, heading: string) {
  await expect(this.page.getByRole('heading', { name: heading })).toBeVisible();
});

Then('the page shows the error {string}', async function (this: DemoWorld, message: string) {
  await expect(this.page.getByRole('alert')).toHaveText(message);
});

Then('the user remains on the sign-in page', async function (this: DemoWorld) {
  await expect(this.page).toHaveURL(/\/en\/login$/);
});
