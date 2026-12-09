const BaseComponent = require('./../common/base.component')
class SnackCardComponent extends BaseComponent {
      constructor(position = 2){
        super(`(//*[@id="meals-panel-id"]//div[contains(concat(" ",normalize-space(@class)," ")," e-meals-card ")][.//*[normalize-space(text())="Snack"]])[${position}]`)
    }
    get addMenuBtn (){
        return this.rootEl.$('.e-snack2-add-btn')
    }
    
    get calories (){
        return this.rootEl.$('.e-calories-gain')
    }
      menuCard (name){
        return this.rootEl.$(`.//div[contains(@class,"e-menu-card") and normalize-space(.)="${name}"]`)
    }
}
module.exports = SnackCardComponent;