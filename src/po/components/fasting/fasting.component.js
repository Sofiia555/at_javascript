const BaseComponent = require('./../common/base.component')
class FastingComponent extends BaseComponent {
    constructor(){
        super('#fasting-panel-id')
    }
    get gauge (){
        return this.rootEl.$('#fastingGaugeId')
    }
    get gaugeSvgs (){
        return this.rootEl.$$('.e-circulargauge svg')
    }
    get endFastingBtn (){
        return this.rootEl.$('button.e-fast-end-btn')
    }
    get completedLabel (){
        return this.rootEl.$('.e-fast-completed')
    }
    get elapsed (){
        return this.rootEl.$('.e-fast-ellapsed')
    }
    get left (){
        return this.rootEl.$('.e-fast-left')
    }
}
module.exports = FastingComponent;