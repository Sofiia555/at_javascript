const { Given, Then } = require('@wdio/cucumber-framework');
const { pages } = require('../po');
const compareText = require('./utils/compare-text');

Given('I open {string} page', function (pageName) {
  return pages(pageName).open();
});

Then('Page title should {string} {string}', async function (shouldBeParam, titleText) {
  const pageTitle = await browser.getTitle();
  return compareText(pageTitle, titleText, shouldBeParam);
});

Then('Page URL should {string} {string}', async function (shouldBeParam, urlText) {
  const pageUrl = await browser.getUrl();
  return compareText(pageUrl, urlText, shouldBeParam);
});

Then('user profile card should display {string}', async function (text) {
  await expect(pages('activities').profileCard.text(text)).toBeDisplayed();
});