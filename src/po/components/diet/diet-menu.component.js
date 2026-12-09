const BaseComponent = require('./../common/base.component')
class DietMenuComponent extends BaseComponent {
    constructor(){
          super('#meals-panel-id');
    }
    
    text (value){
        return this.rootEl.$(`.//*[contains(text(),"${value}")]`)
    }
}
module.exports = DietMenuComponent;