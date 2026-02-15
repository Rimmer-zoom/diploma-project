import { expect } from '@playwright/test';

export class CheckboxesPage {
  constructor(page) {
    this.page = page;
    this.url = 'https://practice.expandtesting.com/checkboxes';
    this.checkboxes = page.locator('input[type="checkbox"]');
  }

  async open() {
    await this.page.goto(this.url);
  }

  async checkCheckbox(index) {
    const checkbox = this.checkboxes.nth(index);
    if (!(await checkbox.isChecked())) {
      await checkbox.check();
    }
  }

  async uncheckCheckbox(index) {
    const checkbox = this.checkboxes.nth(index);
    if (await checkbox.isChecked()) {
      await checkbox.uncheck();
    }
  }

  async assertCheckboxState(index, expectedState) {
    const checkbox = this.checkboxes.nth(index);
    await expect(checkbox).toHaveJSProperty('checked', expectedState);
  }

  async assertCheckboxesCount(expectedCount) {
    await expect(this.checkboxes).toHaveCount(expectedCount);
  }
}