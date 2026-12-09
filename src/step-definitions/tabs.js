const { When, Then } = require('@wdio/cucumber-framework');
const { pages } = require('../po');

When('I click {string} tab', async function (tabName) {
  const tab = pages('activities').tabs.item(tabName);
  await tab.waitForClickable();
  await tab.click();
});

Then('the active tab should be {string}', async function (tabName) {
  await expect(pages('activities').tabs.activeItem).toHaveText(tabName, { ignoreCase: true, containing: true });
});

Then(/^"([^"]*)" tab should( not)? be active$/, async function (tabName, not) {
  let assert = expect(pages('activities').tabs.item(tabName));
  if (not) {
    assert = assert.not;
  }
  await assert.toHaveElementClass('e-active');
});

Then('only {int} tab(s) should be active', async function (count) {
  await expect(pages('activities').tabs.activeItems).toBeElementsArrayOfSize(count);
});

Then('active tab content should be displayed', async function () {
  await expect(pages('diet').tabContent.activeItem).toBeDisplayed();
});

Then('active tab content should have at least {int} svg element(s)', async function (count) {
  await expect(pages('diet').tabContent.activeItemSvgs).toBeElementsArrayOfSize({ gte: count });
});