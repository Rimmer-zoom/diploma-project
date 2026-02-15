import { expect } from '@playwright/test';

export class DropdownPage {
  constructor(page) {
    this.page = page;
    this.url = 'https://practice.expandtesting.com/dropdown';
    this.dropdown = page.locator('#dropdown');
  }

  async open() {
    await this.page.goto(this.url);
  }

  async selectOptionByValue(value) {
    await this.dropdown.selectOption(value);
  }

  async assertSelectedOption(value) {
    const selectedValue = await this.dropdown.inputValue();
    await expect(selectedValue).toBe(value);
  }

  async assertOptionsCount(expectedCount) {
    const options = await this.dropdown.locator('option').count();
    expect(options).toBe(expectedCount);
  }

  async assertOptionText(index, expectedText) {
    const option = this.dropdown.locator('option').nth(index);
    await expect(option).toHaveText(expectedText);
  }
}