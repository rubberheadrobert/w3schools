import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class HtmlTutorialPage extends BasePage {
  url: 'https://www.w3schools.com/css';
  learnHtmlHeader: Locator;
  cssTutorialLink: Locator;
  tryItYourselfLink: Locator;
  constructor(protected page: Page) {
    super(page);
    this.learnHtmlHeader = this.page.getByRole('heading', {
      name: 'Learn HTML',
    });
    this.cssTutorialLink = this.page.getByRole('link', { name: 'CSS' });
    this.tryItYourselfLink = this.page.getByRole('link', {
      name: 'Try it Yourself',
    });
  }

  async clickCssTutorialLink() {
    await this.cssTutorialLink.click();
  }

  async clickTryItYourselfBtn() {
    await this.tryItYourselfLink.click();
  }

  async verifyIsOpen() {
    await expect(this.learnHtmlHeader).toBeVisible();
    await expect(this.page).toHaveTitle(/HTML Tutorial/);
    await expect(this.page).toHaveURL(/html/);
  }
}
