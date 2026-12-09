const BaseComponent = require('./../common/base.component')
class AddMenuDialogComponent extends BaseComponent {
    constructor(){
        super('#add-menu-dialog')
    }
    get title (){
        return this.rootEl.$('#add-menu-dialog_title')
    }
    get closeBtn (){
        return this.rootEl.$('.e-dlg-closeicon-btn')
    }
    get submitBtn (){
        return this.rootEl.$('.e-footer-content button.e-menu-add')
    }
     menuCard (name){
        return this.rootEl.$(`.//div[contains(@class,"e-menu-card") and normalize-space(.)="${name}"]`)
    }
    async waitForOpened (minWidth = 400){
        return browser.waitUntil(
            async () => (await this.rootEl.getSize('width')) > minWidth,
            { timeoutMsg: 'Dialog did not finish opening' }
        )
    }
}
module.exports = AddMenuDialogComponent;