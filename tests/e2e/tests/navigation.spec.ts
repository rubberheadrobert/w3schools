import { test, expect, Page } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { HtmlTutorialPage } from '../pages/HtmlTutorialPage';
import { CssTutorialPage } from '../pages/CssTutorialPage';
import { JsTutorialPage } from '../pages/JsTutorialPage';
import { PythonTutorialPage } from '../pages/PythonTutorialPage';

test.describe('Basic navigation flows', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.w3schools.com/');
  });

  test('navigate from home page to HTML tutorial', async ({ page }) => {
    const homePage = new HomePage(page);
    const htmlTutorialPage = new HtmlTutorialPage(page);

    await homePage.verifyIsOpen();
    await homePage.clickLearnHtmlBtn();

    await htmlTutorialPage.verifyIsOpen();
  });

  test('navigate from home page to CSS tutorial', async ({ page }) => {
    const homePage = new HomePage(page);
    const cssTutorialPage = new CssTutorialPage(page);

    await homePage.clickLearnCssBtn();
    await cssTutorialPage.verifyIsOpen();
  });

  test('navigate from home page to Python tutorial', async ({ page }) => {
    const homePage = new HomePage(page);
    const pythonTutorialPage = new PythonTutorialPage(page);

    await homePage.clickLearnPythonBtn;
    await pythonTutorialPage.verifyIsOpen();
  });

  test('Navigation between HTML and CSS tutorials', async ({ page }) => {
    const homePage = new HomePage(page);
    const htmlTutorialPage = new HtmlTutorialPage(page);
    const cssTutorialPage = new CssTutorialPage(page);

    await homePage.clickLearnHtmlBtn();
    await htmlTutorialPage.verifyIsOpen();
    await htmlTutorialPage.clickCssTutorialLink();
    await expect(cssTutorialPage.cssTutorialHeader).toBeVisible();
  });

  test('search for Javascript tutorial from home page', async ({ page }) => {
    const homePage = new HomePage(page);
    const jsTutorialPage = new JsTutorialPage(page);

    await homePage.search('Javascript');
    await jsTutorialPage.verifyIsOpen();
  });
});
