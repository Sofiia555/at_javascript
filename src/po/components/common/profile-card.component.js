const BaseComponent = require('./base.component')
class ProfileCardComponent extends BaseComponent {
    constructor(){
        super('.e-card.e-custom-card')
    }
    text (value){
        return this.rootEl.$$(`.//*[contains(text(),"${value}")]`)[0]
    }
}
module.exports = ProfileCardComponent;