import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { FormSubmittedPage } from './FormSubmittedPage';

export class HtmlFormsPage extends BasePage {
  url = 'https://www.w3schools.com/html/html_forms.asp';
  formsHeader: Locator;
  form: Locator;
  firstNameInput: Locator;
  lastNameInput: Locator;
  submitBtn: Locator;
  htmlRadioBtn: Locator;
  cssRadioBtn: Locator;
  jsRadioBtn: Locator;
  bikeCheckbox: Locator;
  carCheckbox: Locator;
  boatCheckbox: Locator;

  constructor(protected page: Page) {
    super(page);
    this.formsHeader = this.page.locator('//span[text()="Forms"]');
    this.form = this.page.locator('form[action="/action_page.php"]').nth(0);
    this.firstNameInput = this.form.getByLabel('First Name:').nth(0);
    this.lastNameInput = this.form.getByLabel('Last Name:').nth(0);
    this.submitBtn = this.form.locator('input[type="submit"]');
    this.htmlRadioBtn = this.page.getByRole('radio', { name: 'HTML' });
    this.cssRadioBtn = this.page.getByRole('radio', { name: 'CSS' });
    this.jsRadioBtn = this.page.getByRole('radio', { name: 'JavaScript' });
    this.bikeCheckbox = this.page.getByRole('checkbox', {
      name: 'I have a bike',
    });
    this.carCheckbox = this.page.getByRole('checkbox', {
      name: 'I have a car',
    });
    this.boatCheckbox = this.page.getByRole('checkbox', {
      name: 'I have a boat',
    });
  }

  async submitForm(): Promise<FormSubmittedPage> {
    const [popup] = await Promise.all([
      this.page.waitForEvent('popup'),
      this.submitBtn.click(),
    ]);
    return new FormSubmittedPage(
      popup,
      await this.firstNameInput.innerText(),
      await this.lastNameInput.innerText()
    );
  }

  async verifyIsOpen() {
    await expect(this.formsHeader).toBeVisible();
    await expect(this.page).toHaveTitle(/HTML Forms/);
    await expect(this.page).toHaveURL(/html_forms/);
  }

  async fillAndVerifyInput(input: Locator, text: string) {
    await expect(input).toBeVisible();
    await input.fill('');
    await input.fill(text);
    await expect(input).toHaveValue(text);
  }

  async selectAndVerifyOption(option: Locator) {
    await expect(option).toBeVisible();
    await option.check();
    await expect(option).toBeChecked();
  }

  async selectAndVerifyCheckbox(checkbox: Locator) {
    await expect(checkbox).toBeVisible();
    await checkbox.check();
    await expect(checkbox).toBeChecked();
  }

  async selectAndVerifyRadio(radio: Locator) {
    const radioButtons = [this.htmlRadioBtn, this.cssRadioBtn, this.jsRadioBtn];
    await expect(radio).toBeVisible();
    await radio.check();
    await expect(radio).toBeChecked();
    for (const btn of radioButtons) {
      if (btn !== radio) {
        await expect(btn).not.toBeChecked();
      }
    }
  }
}
