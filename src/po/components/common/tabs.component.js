const BaseComponent = require('./base.component')
class TabsComponent extends BaseComponent {
    constructor(){
        super('.e-tab-header')
    }
    get activeItem (){
        return this.rootEl.$('.e-toolbar-item.e-active')
    }
    get activeItems (){
        return this.rootEl.$$('.e-toolbar-item.e-active')
    }
    item(param) {
        const selectors = {
            activities: '#e-item-fitness-tab_0',
            diet:       '#e-item-fitness-tab_1',
            fasting:    '#e-item-fitness-tab_2'
        };

        const selector = selectors[param.toLowerCase()];
        

        return this.rootEl.$(selector);
    }
}
module.exports = TabsComponent;