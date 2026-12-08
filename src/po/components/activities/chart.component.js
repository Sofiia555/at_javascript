const BaseComponent = require('./../common/base.component')
class ChartComponent extends BaseComponent {
    constructor(){
        super('.e-chart')
    }
    get svg (){
        return this.rootEl.$('svg')
    }
}
module.exports = ChartComponent;