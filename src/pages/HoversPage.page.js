import { expect } from '@playwright/test';

export class HoversPage {
  constructor(page) {
    this.page = page;

    // Все блоки с аватарками на странице
    this.avatars = page.locator('.figure');
  }

  // Открываем страницу Hovers
  async open() {
    await this.page.goto('https://practice.expandtesting.com/hovers');
  }

  // Проверяем, что заданное количество аватарок присутствует
  async assertAvatarsCount(expectedCount) {
    await expect(this.avatars).toHaveCount(expectedCount);
  }

  // Проверяем, что у аватара есть изображение
  async assertAvatarImageVisible(index) {
    const avatarImg = this.avatars.nth(index).locator('img');
    await expect(avatarImg).toBeVisible();
  }
}