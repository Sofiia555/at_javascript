const { When, Then } = require('@wdio/cucumber-framework');
const { pages } = require('../po');

When('I click End Fasting button', async function () {
  const btn = pages('fasting').fasting.endFastingBtn;
  await btn.waitForClickable();
  await btn.click();
});

Then('fasting gauge should be displayed', async function () {
  await expect(pages('fasting').fasting.gauge).toBeDisplayed();
});

Then('fasting gauge should have at least {int} svg element(s)', async function (count) {
  await expect(pages('fasting').fasting.gaugeSvgs).toBeElementsArrayOfSize({ gte: count });
});

Then('End Fasting button should have text {string}', async function (text) {
  await expect(pages('fasting').fasting.endFastingBtn).toHaveText(text, { ignoreCase: true, containing: true });
});

Then('fasting status should be {string}', async function (text) {
  await expect(pages('fasting').fasting.completedLabel).toHaveText(text);
});

Then('fasting progress should contain {string}', async function (text) {
  await expect(pages('fasting').fasting.elapsed).toHaveText(expect.stringContaining(text));
});

Then('fasting time left should be {string}', async function (text) {
  await expect(pages('fasting').fasting.left).toHaveText(text);
});