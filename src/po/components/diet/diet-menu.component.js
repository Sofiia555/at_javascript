const BaseComponent = require('./../common/base.component')
class DietMenuComponent extends BaseComponent {
    constructor(){
          super('#meals-panel-id');
    }
    get addMenuBtn (){
        return this.rootEl.$('.e-snack2-add-btn')
    }
    text (value){
        return this.rootEl.$(`.//*[contains(text(),"${value}")]`)
    }
}
module.exports = DietMenuComponent;