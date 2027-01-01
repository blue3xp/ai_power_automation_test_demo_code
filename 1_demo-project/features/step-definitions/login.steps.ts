import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from 'playwright/test';
import type { DemoWorld } from '../support/world';

Given('用户打开登录页', async function (this: DemoWorld) {
  await this.page.goto(`${this.baseUrl}/login`);
});

When('用户使用有效凭证登录', async function (this: DemoWorld) {
  await this.page.getByLabel('邮箱').fill('learner@example.com');
  await this.page.getByLabel('密码').fill('correct-horse');
  await this.page.getByRole('button', { name: '登录' }).click();
});

When('用户使用错误密码登录', async function (this: DemoWorld) {
  await this.page.getByLabel('邮箱').fill('learner@example.com');
  await this.page.getByLabel('密码').fill('wrong-password');
  await this.page.getByRole('button', { name: '登录' }).click();
});

Then('用户进入账户页', async function (this: DemoWorld) {
  await expect(this.page).toHaveURL(/\/account$/);
});

Then('页面显示“我的账户”', async function (this: DemoWorld) {
  await expect(this.page.getByRole('heading', { name: '我的账户' })).toBeVisible();
});

Then('页面显示错误“账号或密码错误”', async function (this: DemoWorld) {
  await expect(this.page.getByRole('alert')).toHaveText('账号或密码错误');
});

Then('用户仍位于登录页', async function (this: DemoWorld) {
  await expect(this.page).toHaveURL(/\/login$/);
});
