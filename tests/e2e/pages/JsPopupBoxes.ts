import { Page, expect, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class JsPopupBoxes extends BasePage {
  url = 'https://www.w3schools.com/js/js_popup.asp';
  popupBoxesHeader: Locator;
  tryItYourselfLink: Locator;

  constructor(protected page: Page) {
    super(page);
    this.popupBoxesHeader = this.page.locator('//span[text()="Popup Boxes"]');
    this.tryItYourselfLink = this.page
      .getByRole('link', {
        name: 'Try it Yourself »',
      })
      .nth(0);
  }

  async verifyIsOpen() {
    await expect(this.popupBoxesHeader).toBeVisible();
    await expect(this.page).toHaveTitle(/JavaScript Popup Boxes/);
    await expect(this.page).toHaveURL(/js_popup/);
  }

  async clickTryItYourself() {
    await this.tryItYourselfLink.click();
  }
}
