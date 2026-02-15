import { test, expect } from '@playwright/test';
import { App } from '../../src/pages/App.page.js';

test('Успешный логин', async ({ page }) => {
  const app = new App(page);

  await app.loginPage.open();
  await app.loginPage.login('practice', 'SuperSecretPassword!');
  await app.loginPage.assertSuccessfulLogin();
  await app.loginPage.logout();
});

test('Работа с числовым input и клавиатурными событиями', async ({ page }) => {
  const app = new App(page);

  await app.inputsPage.open();

  // Вводим число 5
  await app.inputsPage.typeNumber('5');
  await app.inputsPage.assertValue(5);

  // Увеличиваем на 2
  await app.inputsPage.pressArrowUp(2);
  await app.inputsPage.assertValue(7);

  // Уменьшаем на 3
  await app.inputsPage.pressArrowDown(3);
  await app.inputsPage.assertValue(4);
});

test('Работа с чекбоксами на странице Checkboxes', async ({ page }) => {
  const app = new App(page);

  await app.checkboxesPage.open();

  // Проверяем, что есть 2 чекбокса
  await app.checkboxesPage.assertCheckboxesCount(2);

  // Отмечаем первый чекбокс
  await app.checkboxesPage.checkCheckbox(0);
  await app.checkboxesPage.assertCheckboxState(0, true);

  // Снимаем второй чекбокс
  await app.checkboxesPage.uncheckCheckbox(1);
  await app.checkboxesPage.assertCheckboxState(1, false);

  // Меняем состояние первого чекбокса на противоположное
  await app.checkboxesPage.uncheckCheckbox(0);
  await app.checkboxesPage.assertCheckboxState(0, false);
});

test('Проверка и выбор опций в Dropdown', async ({ page }) => {
  const app = new App(page);

  await app.dropdownPage.open();

  // Проверяем количество опций
  await app.dropdownPage.assertOptionsCount(3);

  // Проверяем текст каждой опции
  await app.dropdownPage.assertOptionText(0, 'Please select an option');
  await app.dropdownPage.assertOptionText(1, 'Option 1');
  await app.dropdownPage.assertOptionText(2, 'Option 2');

  // Выбираем Option 1 и проверяем
  await app.dropdownPage.selectOptionByValue('1');
  await app.dropdownPage.assertSelectedOption('1');

  // Выбираем Option 2 и проверяем
  await app.dropdownPage.selectOptionByValue('2');
  await app.dropdownPage.assertSelectedOption('2');
});

test('Проверка аватарок на странице Hovers', async ({ page }) => {
  const app = new App(page);

  // Открываем страницу Hovers
  await app.hoversPage.open();

  // Проверяем, что есть 3 аватара
  await app.hoversPage.assertAvatarsCount(3);

  // Проверяем, что у каждого аватара есть видимое изображение
  for (let i = 0; i < 3; i++) {
    await app.hoversPage.assertAvatarImageVisible(i);
  }
});