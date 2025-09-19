import { Locator, Page, expect } from '@playwright/test';

export abstract class BasePage {
  abstract url: string;
  searchBar: Locator;
  acceptCookiesBtn: Locator;
  constructor(protected page: Page) {
    this.searchBar = this.page.getByRole('textbox', { name: 'Search field' });
    this.acceptCookiesBtn = this.page.locator('//div[@id="accept-choices"]');
  }

  async search(text: string) {
    await this.searchBar.fill(text);
    await this.searchBar.press('Enter');
  }
  async openPage() {
    await this.page.goto(this.url);
  }

  async verifyTitle(title: RegExp) {
    await expect(this.page).toHaveTitle(title);
  }

  async acceptCookies() {
    if (await this.acceptCookiesBtn.isVisible()) {
      await this.acceptCookiesBtn.click();
    }
  }

  abstract verifyIsOpen(): void;
}
