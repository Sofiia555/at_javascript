const { When, Then } = require('@wdio/cucumber-framework');
const { pages } = require('../po');

When('I select workout {int}', async function (number) {
  const cell = pages('activities').workoutsGrid.cell(number - 1, 0);
  await cell.waitForClickable();
  await cell.click();
});

Then('activity chart should be displayed', async function () {
  await expect(pages('activities').chart.svg).toBeDisplayed();
});

Then(/^workouts grid should( not)? be displayed$/, async function (not) {
  let assert = expect(pages('activities').workoutsGrid.rootEl);
  if (not) {
    assert = assert.not;
  }
  await assert.toBeDisplayed({ wait: 20000 });
});

Then('workouts grid should have at least {int} row(s)', async function (count) {
  await expect(pages('activities').workoutsGrid.rows).toBeElementsArrayOfSize({ gte: count });
});

Then('workout {int} should be selected', async function (number) {
  await expect(pages('activities').workoutsGrid.row(number - 1)).toHaveAttribute('aria-selected', 'true');
});

Then('summary card {string} should be displayed', async function (cardName) {
  await expect(pages('activities').summaryCards.card(cardName)).toBeDisplayed();
});

Then('summary card {string} should contain text {string}', async function (cardName, text) {
  await expect(pages('activities').summaryCards.card(cardName)).toHaveText(expect.stringContaining(text));
});