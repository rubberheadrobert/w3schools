import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  url = 'https://www.w3schools.com/';
  learnToCodeHeader: Locator;
  learnHtmlBtn: Locator;
  learnCssBtn: Locator;
  learnPythonBtn: Locator;
  constructor(protected page: Page) {
    super(page);
    this.learnToCodeHeader = this.page.getByText('Learn to Code');
    this.learnHtmlBtn = this.page.getByRole('link', { name: 'Learn HTML' });
    this.learnCssBtn = this.page.getByRole('link', { name: 'Learn CSS' });
    this.learnPythonBtn = this.page.getByRole('link', { name: 'Learn Python' });
  }

  async clickLearnHtmlBtn() {
    return this.learnHtmlBtn.click();
  }

  async clickLearnCssBtn() {
    return this.learnCssBtn.click();
  }

  async clickLearnPythonBtn() {
    return this.learnPythonBtn.clear();
  }

  async verifyIsOpen() {
    await expect(this.page).toHaveTitle(/W3Schools/);
    await expect(this.learnToCodeHeader).toBeVisible();
  }
}
