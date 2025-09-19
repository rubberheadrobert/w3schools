import { test, Page, expect } from '@playwright/test';
import { HtmlFormsPage } from '../pages/HtmlFormsPage';
import { FormSubmittedPage } from '../pages/FormSubmittedPage';
import { Radio, Checkbox, Option } from '../pages/Option';

async function init(page: Page): Promise<HtmlFormsPage> {
  const htmlFormsPage = new HtmlFormsPage(page);
  await htmlFormsPage.acceptCookies();
  await htmlFormsPage.verifyIsOpen();
  return htmlFormsPage;
}

test.describe('form handling related tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.w3schools.com/html/html_forms.asp');
  });

  test('validate and fill first and last name input examples', async ({
    page,
  }) => {
    const htmlFormsPage = await init(page);

    await htmlFormsPage.fillAndVerifyInput(htmlFormsPage.firstNameInput, 'Bat');
    await htmlFormsPage.fillAndVerifyInput(htmlFormsPage.lastNameInput, 'Man');
    await htmlFormsPage.submitForm();
    const formSubmittedPage = await htmlFormsPage.submitForm();
    await formSubmittedPage.verifyIsOpen();
  });

  test('able to select each radio button', async ({ page }) => {
    const htmlFormsPage = await init(page);
    await htmlFormsPage.selectAndVerifyRadio(htmlFormsPage.htmlRadioBtn);
    await htmlFormsPage.selectAndVerifyRadio(htmlFormsPage.cssRadioBtn);
    await htmlFormsPage.selectAndVerifyRadio(htmlFormsPage.jsRadioBtn);
  });

  test('able to select each checkbox', async ({ page }) => {
    const htmlFormsPage = await init(page);
    await htmlFormsPage.selectAndVerifyCheckbox(htmlFormsPage.bikeCheckbox);
    await htmlFormsPage.selectAndVerifyCheckbox(htmlFormsPage.carCheckbox);
    await htmlFormsPage.selectAndVerifyCheckbox(htmlFormsPage.boatCheckbox);
  });

  test('**testing polymorphism**', async ({ page }) => {
    const htmlFormsPage = await init(page);
    const radioButtons = [
      htmlFormsPage.jsRadioBtn,
      htmlFormsPage.cssRadioBtn,
      htmlFormsPage.htmlRadioBtn,
    ];
    const radios = [
      new Radio(htmlFormsPage.htmlRadioBtn, radioButtons),
      new Radio(htmlFormsPage.cssRadioBtn, radioButtons),
      new Radio(htmlFormsPage.jsRadioBtn, radioButtons),
    ];
    const checkboxes = [
      new Checkbox(page.getByLabel('Bike')),
      new Checkbox(page.getByLabel('Car')),
    ];

    const allOptions: Option[] = [...radios, ...checkboxes];

    for (const option of allOptions) {
      await option.selectAndVerify();
    }
  });
});
