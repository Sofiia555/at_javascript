const BaseComponent = require('./../common/base.component')
class SummaryCardsComponent extends BaseComponent {
    constructor(){
        super('.e-activity-card-container')
    }
    card (param){
        const selectors = {
            heartrate: '.e-heart-rate-card',
            steps:     '.e-steps-card',
            calories:  '.e-calories-card',
            sleep:     '.e-sleep-card'
        }
        return this.rootEl.$(selectors[param.toLowerCase().replace(/\s/g, '')])
    }
}
module.exports = SummaryCardsComponent;