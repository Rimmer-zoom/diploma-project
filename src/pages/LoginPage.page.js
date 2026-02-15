import { expect } from '@playwright/test';

export class LoginPage {
  constructor(page) {
    this.page = page;
    this.url = 'https://practice.expandtesting.com/login';

    this.usernameInput = page.locator('#username');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.locator('button[type="submit"]');
    this.successMessage = page.locator('.flash.success');
    this.errorMessage = page.locator('.flash.error');
    this.logoutButton = page.locator('a[href="/logout"]');
  }

  async open() {
    await this.page.goto(this.url);
  }

  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async assertSuccessfulLogin() {
    try {
      await expect(this.successMessage).toBeVisible({ timeout: 3000 });
      await expect(this.successMessage).toContainText('You logged into a secure area!');
    } catch {
      // fallback: проверяем URL
      await expect(this.page).toHaveURL(/.*\/secure/);
    }
  }

  async assertLoginError() {
    await expect(this.errorMessage).toBeVisible();
  }

  async logout() {
    if (await this.logoutButton.isVisible()) {
      await this.logoutButton.click();
    }
  }
}