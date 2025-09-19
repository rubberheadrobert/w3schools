import { Page, expect, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class PythonTutorialPage extends BasePage {
  url = 'https://www.w3schools.com/python/';
  learnPythonHeader: Locator;

  constructor(protected page: Page) {
    super(page);
    this.learnPythonHeader = this.page.getByRole('heading', {
      name: /Learn Python/,
    });
  }

  async verifyIsOpen() {
    await expect(this.learnPythonHeader).toBeVisible();
    await expect(this.page).toHaveTitle(/JavaScript Tutorial/);
    await expect(this.page).toHaveURL(/js/);
  }
}
