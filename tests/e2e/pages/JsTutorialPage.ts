import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class JsTutorialPage extends BasePage {
  learnJsHeader: Locator;
  url: 'https://www.w3schools.com/js/';
  constructor(protected page: Page) {
    super(page);
    this.learnJsHeader = this.page.getByRole('heading', {
      name: /Learn JavaScript/,
    });
  }

  async verifyIsOpen() {
    await expect(this.learnJsHeader).toBeVisible();
    await expect(this.page).toHaveTitle(/JavaScript Tutorial/);
    await expect(this.page).toHaveURL(/js/);
  }
}
