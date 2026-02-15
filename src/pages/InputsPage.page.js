import { expect } from '@playwright/test';

export class InputsPage {
  constructor(page) {
    this.page = page;
    this.url = 'https://practice.expandtesting.com/inputs';
    this.numberInput = page.locator('input[type="number"]');
  }

  async open() {
    await this.page.goto(this.url);
  }

  async typeNumber(value) {
    await this.numberInput.fill(value);
  }

  async pressArrowUp(times = 1) {
    for (let i = 0; i < times; i++) {
      await this.numberInput.press('ArrowUp');
    }
  }

  async pressArrowDown(times = 1) {
    for (let i = 0; i < times; i++) {
      await this.numberInput.press('ArrowDown');
    }
  }

  async assertValue(expected) {
    await expect(this.numberInput).toHaveValue(String(expected));
  }
}