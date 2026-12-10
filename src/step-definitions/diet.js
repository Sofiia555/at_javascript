const { When, Then } = require('@wdio/cucumber-framework');
const { pages } = require('../po');

When('I click add menu button in the Snack card', async function () {
  const btn = pages('diet').snackCard.addMenuBtn;
  await btn.scrollIntoView({ block: 'center' });
  await btn.waitForClickable({ timeout: 20000 });
  await btn.click();
});

When('I select {string} in Add Snack Menu dialog', async function (menuName) {
  const card = pages('diet').addMenuDialog.menuCard(menuName);
  await card.waitForClickable();
  await card.click();
});

When('I click {string} button in Add Snack Menu dialog', function (button) {
  return pages('diet').addMenuDialog.clickButton(button);
});


When('I confirm adding the menu in Add Snack Menu dialog', async function () {
 const { addMenuDialog,snackCard } = pages('diet');

  await addMenuDialog.clickButton('add menu');
  await addMenuDialog.rootEl.waitForDisplayed({
    reverse: true,
    timeout: 30000,
    timeoutMsg: 'Add Snack Menu dialog did not close after clicking "add menu"',
  });

 
  await snackCard.addMenuBtn.waitForClickable();
  await snackCard.addMenuBtn.click();
  await addMenuDialog.rootEl.waitForDisplayed();
  await addMenuDialog.waitForOpened(); 
  await addMenuDialog.clickButton('close');
  await addMenuDialog.rootEl.waitForDisplayed({
    reverse: true,
    timeout: 30000,
    timeoutMsg: 'Add Snack Menu dialog did not close after clicking "close" in the workaround',
  });
});

Then('diet menu should display text {string}', async function (text) {
  await expect(pages('diet').dietMenu.text(text)).toBeDisplayed();
});

Then('Snack card add menu button should have text {string}', async function (text) {
  await expect(pages('diet').snackCard.addMenuBtn).toHaveText(text, { ignoreCase: true, containing: true });
});

Then(/^Add Snack Menu dialog should( not)? be displayed$/, async function (not) {
  const dialog = pages('diet').addMenuDialog;
  if (not) {
    await expect(dialog.rootEl).not.toBeDisplayed({ wait: 10000 });
    return;
  }
  await expect(dialog.rootEl).toBeDisplayed({ wait: 10000 });
  await dialog.waitForOpened();
});

Then('Add Snack Menu dialog title should have text {string}', async function (text) {
  await expect(pages('diet').addMenuDialog.title).toHaveText(text, { ignoreCase: true, containing: true });
});

Then('{string} menu card should be selected in Add Snack Menu dialog', async function (menuName) {
  await expect(pages('diet').addMenuDialog.menuCard(menuName)).toHaveElementClass('e-card-select',{ wait: 10000 });
});

Then('Snack card should contain text {string}', async function (text) {
  await expect(pages('diet').snackCard.rootEl).toHaveText(expect.stringContaining(text));
});

Then('Snack card should show {int} kcal', async function (kcal) {
  await expect(pages('diet').snackCard.calories).toHaveText(expect.stringContaining(`${kcal} kcal`));
});