import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class CssTutorialPage extends BasePage {
  url: 'https://www.w3schools.com/css';

  learnCssBtn: Locator;
  cssTutorialHeader: Locator;
  constructor(protected page: Page) {
    super(page);
    this.learnCssBtn = this.page.getByText(/Learn CSS/);
    this.cssTutorialHeader = this.page.getByRole('heading', {
      name: /Learn CSS/,
    });
  }

  async verifyIsOpen() {
    await expect(this.cssTutorialHeader).toBeVisible();
    await expect(this.page).toHaveTitle(/CSS Tutorial/);
    await expect(this.page).toHaveURL(/css/);
  }
}
