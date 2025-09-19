import { Locator, Page, expect } from '@playwright/test';

export class FormSubmittedPage {
  private receivedInput: Locator;
  submittedFormHeader: Locator;
  firstName: string;
  lastName: string;

  constructor(protected page: Page, fName: string, lName: string) {
    this.receivedInput = this.page.locator(
      'div.w3-container.w3-large.w3-border'
    );
    this.submittedFormHeader = this.page.getByRole('heading', {
      name: 'Submitted Form Data',
      level: 1,
    });
    this.firstName = '';
    this.lastName = '';
  }

  async verifyReceivedInputText() {
    const text = await this.receivedInput.innerText();
    expect(text).toContain(this.firstName);
    expect(text).toContain(this.lastName);
  }

  async verifyIsOpen() {
    await expect(this.submittedFormHeader).toBeVisible();
    await expect(this.receivedInput).toBeVisible();
  }
}
