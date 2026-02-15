import { LoginPage } from './LoginPage.page.js';
import { InputsPage } from './InputsPage.page.js';
import { CheckboxesPage } from './CheckboxesPage.page.js';
import { DropdownPage } from './DropdownPage.page.js';
import { HoversPage } from './HoversPage.page.js';

export class App {
  constructor(page) {
    this.page = page;

    // Инициализация всех Page Object
    this.loginPage = new LoginPage(page);
    this.inputsPage = new InputsPage(page);
    this.checkboxesPage = new CheckboxesPage(page);
    this.dropdownPage = new DropdownPage(page);
    this.hoversPage = new HoversPage(page);
  }
}