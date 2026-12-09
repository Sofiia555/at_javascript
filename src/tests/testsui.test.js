const { pages } = require('./../po')

describe('Fitness Tracker app', () => {

  beforeEach(async () => {
    await pages('activities').open();
  });

  describe('General', () => {
    it('Check page title', async () => {
      await expect(browser).toHaveTitle('Fitness Tracker - Syncfusion Angular Components Showcase App');
    });

    it('Page URL is correct and the user profile card is displayed', async () => {
      await expect(browser).toHaveUrl(expect.stringContaining('fitness-tracker-app'));
      await expect(pages('activities').profileCard.text('John Watson')).toBeDisplayed();
      await expect(pages('activities').profileCard.text('Weight')).toBeDisplayed();
    });
  });

  describe('Activities page', () => {
    it('Activities tab is active by default, shows a chart and allows selecting a workout', async () => {
      await expect(pages('activities').tabs.activeItem).toHaveText(/activ/i);

      await expect(pages('activities').chart.svg).toBeDisplayed();

      await pages('activities').workoutsGrid.rootEl.waitForDisplayed({ timeout: 20000 });
      await expect(pages('activities').workoutsGrid.rows).toBeElementsArrayOfSize({ gte: 1 });

      const workoutRow = pages('activities').workoutsGrid.row(0);
      const workoutCell = pages('activities').workoutsGrid.cell(0, 0);
      await workoutCell.waitForClickable();
      await workoutCell.click();

      await expect(workoutRow).toHaveAttribute('aria-selected', 'true');
    });

    it('Activities tab shows the summary cards', async () => {
      const cards = pages('activities').summaryCards;
      await expect(cards.card('Heart Rate')).toBeDisplayed();
      await expect(cards.card('Heart Rate')).toHaveText(expect.stringContaining('Heart Rate'));
      await expect(cards.card('Steps')).toBeDisplayed();
      await expect(cards.card('Steps')).toHaveText(expect.stringContaining('Steps'));
      await expect(cards.card('Calories')).toBeDisplayed();
      await expect(cards.card('Calories')).toHaveText(expect.stringContaining('Calories'));
      await expect(cards.card('Sleep')).toBeDisplayed();
      await expect(cards.card('Sleep')).toHaveText(expect.stringContaining('Sleep'));
    });
  });

  describe('Diet page', () => {
    it('Open Diet tab', async () => {
      const dietTab = pages('diet').tabs.item('diet');
      await dietTab.waitForClickable();
      await dietTab.click();

      await expect(dietTab).toHaveElementClass('e-active');
      await expect(pages('diet').tabContent.activeItem).toBeDisplayed();
      await expect(pages('diet').tabContent.activeItemSvgs).toBeElementsArrayOfSize({ gte: 1 });
      await expect(pages('diet').dietMenu.text('5 Course Meals')).toBeDisplayed();
    });

    it('Open and close the Add Snack Menu dialog on the Diet tab', async () => {
      const dietTab = pages('diet').tabs.item('diet');
      await dietTab.waitForClickable();
      await dietTab.click();

      const addMenuBtn = pages('diet').snackCard.addMenuBtn;
      await addMenuBtn.waitForClickable();
      await expect(addMenuBtn).toHaveText(/add menu/i);
      await addMenuBtn.click();

      await pages('diet').addMenuDialog.rootEl.waitForDisplayed();
      await expect(pages('diet').addMenuDialog.title).toHaveText(/add snack menu/i);
      await pages('diet').addMenuDialog.waitForOpened();

      const closeBtn = pages('diet').addMenuDialog.closeBtn;
      await closeBtn.waitForClickable();
      await closeBtn.click();

      await expect(pages('diet').addMenuDialog.rootEl).not.toBeDisplayed({ wait: 20000 });
    });

    it('Add a snack on the Diet tab', async () => {
      const dietTab = pages('diet').tabs.item('diet');
      await dietTab.waitForClickable();
      await dietTab.click();

      const addMenuBtn = pages('diet').snackCard.addMenuBtn;
      await addMenuBtn.waitForClickable();
      await addMenuBtn.click();

      const dialog = pages('diet').addMenuDialog;
      await dialog.rootEl.waitForDisplayed();
      await dialog.waitForOpened();

      const chosenCard = dialog.menuCard('Banana');
      await chosenCard.waitForClickable();
      await chosenCard.click();
      await expect(chosenCard).toHaveElementClass('e-card-select');

      await dialog.submitBtn.waitForClickable();
      await dialog.submitBtn.click();
      await expect(dialog.rootEl).not.toBeDisplayed({ wait: 20000 });
        await addMenuBtn.click();
        const closeBtn = pages('diet').addMenuDialog.closeBtn;
      await closeBtn.waitForClickable();
      await closeBtn.click();
      await expect(pages('diet').snackCard.rootEl).toHaveText(expect.stringContaining('Banana'));
      await expect(pages('diet').snackCard.calories).toHaveText(/105\s*kcal/i);
    });
  });

  describe('Fasting page', () => {
    it('Open Fasting tab', async () => {
      const fastingTab = pages('fasting').tabs.item('fasting');
      await fastingTab.waitForClickable();
      await fastingTab.click();

      await expect(fastingTab).toHaveElementClass('e-active');
      await expect(fastingTab).toHaveText(/fasting/i);
      await expect(pages('fasting').fasting.gaugeSvgs).toBeElementsArrayOfSize({ gte: 1 });
      await expect(pages('fasting').fasting.gauge).toBeDisplayed();
    });

    it('End fasting on the Fasting tab', async () => {
      const fastingTab = pages('fasting').tabs.item('fasting');
      await fastingTab.waitForClickable();
      await fastingTab.click();

      const endFastingBtn = pages('fasting').fasting.endFastingBtn;
      await endFastingBtn.waitForClickable();
      await expect(endFastingBtn).toHaveText(/end fasting/i);
      await endFastingBtn.click();

      await expect(pages('fasting').fasting.completedLabel).toHaveText('Completed');
      await expect(pages('fasting').fasting.elapsed).toHaveText(/100%/);
      await expect(pages('fasting').fasting.left).toHaveText('Left 00h 00m');
    });
  });

  describe('Tab navigation', () => {
    it('Only one tab is active at a time when switching tabs', async () => {
      const fastingTab = pages('fasting').tabs.item('fasting');
      await fastingTab.waitForClickable();
      await fastingTab.click();

      await expect(fastingTab).toHaveElementClass('e-active');
      await expect(pages('fasting').tabs.item('activities')).not.toHaveElementClass('e-active');

      const dietTab = pages('diet').tabs.item('diet');
      await dietTab.waitForClickable();
      await dietTab.click();

      await expect(dietTab).toHaveElementClass('e-active');
      await expect(fastingTab).not.toHaveElementClass('e-active');

      await expect(pages('diet').tabs.activeItems).toBeElementsArrayOfSize(1);
    });

    it('Activities content is hidden after switching to the Fasting tab', async () => {
      await pages('activities').workoutsGrid.rootEl.waitForDisplayed({ timeout: 20000 });

      const fastingTab = pages('fasting').tabs.item('fasting');
      await fastingTab.waitForClickable();
      await fastingTab.click();

      await expect(pages('fasting').fasting.gauge).toBeDisplayed();
      await expect(pages('activities').workoutsGrid.rootEl).not.toBeDisplayed();
    });
  });
});