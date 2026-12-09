const BaseComponent = require('./base.component')
class TabContent extends BaseComponent {
    constructor(){
        super('.e-tab > .e-content')
    }
    get activeItem (){
        return this.rootEl.$$('.e-item.e-active')[0]
    }
    get activeItemSvgs (){
        return this.rootEl.$$('.e-item.e-active svg')
    }
}
module.exports = TabContent;