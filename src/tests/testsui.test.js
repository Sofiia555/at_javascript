describe('Fitness Tracker app', () => {

  beforeEach(async () => {
    await browser.url('https://ej2.syncfusion.com/showcase/angular/fitness-tracker-app/');
  });
  describe('General', () => {
    it('Check page title', async () => {
      const title = await browser.getTitle();
      console.log(title);
      await expect(browser).toHaveTitle('Fitness Tracker - Syncfusion Angular Components Showcase App');
    });
    it('Page URL is correct and the user profile card is displayed', async () => {
      await expect(browser).toHaveUrl(expect.stringContaining('fitness-tracker-app'));
      await expect($$('//*[contains(text(),"John Watson")]')[0]).toBeDisplayed();
      await expect($$('//*[contains(text(),"Weight")]')[0]).toBeDisplayed();
    });
  });
  describe('Activities page', () => {
    it('Activities tab is active by default, shows a chart and allows selecting a workout', async () => {
      await expect($('.e-tab-header .e-toolbar-item.e-active')).toHaveText(/activ/i);
     
      await expect($('.e-chart svg')).toBeDisplayed();

      
      await $('.e-grid').waitForDisplayed({ timeout: 20000 });
      await expect($$('.e-grid tr.e-row')).toBeElementsArrayOfSize({ gte: 1 });

     
      const workoutRow = $$('//tr[contains(@class,"e-row")]')[0];
      const workoutCell = workoutRow.$$('td')[0];
      await workoutCell.waitForClickable();
      await workoutCell.click();

     
      await expect(workoutRow).toHaveAttribute('aria-selected', 'true');
    });
    it('Activities tab shows the summary cards', async () => {
      await expect($$('//*[contains(text(),"Heart Rate")]')[0]).toBeDisplayed();
      await expect($$('//*[contains(text(),"Steps")]')[0]).toBeDisplayed();
      await expect($$('//*[contains(text(),"Calories")]')[0]).toBeDisplayed();
      await expect($$('//*[contains(text(),"Sleep")]')[0]).toBeDisplayed();
    });
  
  });


  describe('Diet page', () => {
    it('Open Diet tab', async () => {
   
      const dietTab = $$('.e-tab-header .e-toolbar-item')[1];
      await dietTab.waitForClickable();
      await dietTab.click();
      
      await expect(dietTab).toHaveElementClass('e-active');
      await expect($$('.e-tab .e-content .e-item.e-active')[0]).toBeDisplayed();
      await expect($$('.e-tab .e-content .e-item.e-active svg')).toBeElementsArrayOfSize({ gte: 1 });
      await expect($('//*[contains(text(),"5 Course Meals")]')).toBeDisplayed();
    });

    it('Open and close the Add Snack Menu dialog on the Diet tab', async () => {
     
      const dietTab = $$('.e-tab-header .e-toolbar-item')[1];
      await dietTab.waitForClickable();
      await dietTab.click();

      
      const addMenuBtn = $('.e-snack2-add-btn');
      await addMenuBtn.waitForClickable();
      await expect(addMenuBtn).toHaveText(/add menu/i);

      await addMenuBtn.click();

      
      const menuDialog = $('//*[@id="add-menu-dialog"]');
      await menuDialog.waitForDisplayed();
      await expect($('//div[@id="add-menu-dialog_title"]')).toHaveText(/add snack menu/i);

      
      await browser.waitUntil(
        async () => (await menuDialog.getSize('width')) > 400,
        { timeoutMsg: 'Dialog did not finish opening' }
      );

   
      const closeBtn = $('#add-menu-dialog .e-dlg-closeicon-btn');
      await closeBtn.waitForClickable();
      await closeBtn.click();

      await expect(menuDialog).not.toBeDisplayed({ wait: 10000 });
    });
  });

 
  describe('Fasting page', () => {
    it('Open Fasting tab', async () => {
      
      const fastingTab = $$('.e-tab-header .e-toolbar-item')[2];
      await fastingTab.waitForClickable();
      await fastingTab.click();
     
      await expect(fastingTab).toHaveElementClass('e-active');
      await expect(fastingTab).toHaveText(/fasting/i);
      await expect($$('.e-circulargauge svg')).toBeElementsArrayOfSize({ gte: 1 });
      await expect($('//ejs-circulargauge[@id="fastingGaugeId"]')).toBeDisplayed();
    });

    it('End fasting on the Fasting tab', async () => {
     
      const fastingTab = $$('.e-tab-header .e-toolbar-item')[2];
      await fastingTab.waitForClickable();
      await fastingTab.click();

   
      const endFastingBtn = $('//button[contains(@class,"e-fast-end-btn")]');
      await endFastingBtn.waitForClickable();
      await expect(endFastingBtn).toHaveText(/end fasting/i);
      await endFastingBtn.click();

     
      await expect($('//div[contains(@class,"e-fast-completed")]')).toHaveText('Completed');
      await expect($('.e-fast-ellapsed')).toHaveText(/100%/);
      await expect($('.e-fast-left')).toHaveText('Left 00h 00m');
    });
  });


  describe('Tab navigation', () => {
    it('Only one tab is active at a time when switching tabs', async () => {
    
      const fastingTab = $$('.e-tab-header .e-toolbar-item')[2];
      await fastingTab.waitForClickable();
      await fastingTab.click();

      
      await expect(fastingTab).toHaveElementClass('e-active');
      await expect($$('.e-tab-header .e-toolbar-item')[0]).not.toHaveElementClass('e-active');

  
      const dietTab = $$('.e-tab-header .e-toolbar-item')[1];
      await dietTab.waitForClickable();
      await dietTab.click();

    
      await expect(dietTab).toHaveElementClass('e-active');
      await expect(fastingTab).not.toHaveElementClass('e-active');

   
      await expect(
        $$('//*[contains(@class,"e-toolbar-item") and contains(@class,"e-active")]')
      ).toBeElementsArrayOfSize(1);
    });
        it('Activities content is hidden after switching to the Fasting tab', async () => {
      await $('.e-grid').waitForDisplayed({ timeout: 20000 });

      const fastingTab = $$('.e-tab-header .e-toolbar-item')[2];
      await fastingTab.waitForClickable();
      await fastingTab.click();

      await expect($('//ejs-circulargauge[@id="fastingGaugeId"]')).toBeDisplayed();
      await expect($('.e-grid')).not.toBeDisplayed();
    });

  });
});