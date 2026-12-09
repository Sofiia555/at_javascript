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
     button (name){
        const buttons = {
            'add menu': this.submitBtn,
            'close':    this.closeBtn
        }
        return buttons[name.toLowerCase()]
    }
    async clickButton (name){
        const btn = this.button(name)
        await btn.waitForClickable()
        return btn.click()
    }
     menuCard (name){
       return this.rootEl.$(`.//div[contains(@class,"e-menu-card")][.//*[normalize-space(text())="${name}"] or contains(normalize-space(.), "${name}")]`)
    }
    async waitForOpened (minWidth = 400){
        return browser.waitUntil(
            async () => (await this.rootEl.getSize('width')) > minWidth,
            { timeoutMsg: 'Dialog did not finish opening' }
        )
    }
}
module.exports = AddMenuDialogComponent;