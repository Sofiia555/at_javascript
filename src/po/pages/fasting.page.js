const BasePage = require('./base.page')
const { Fasting } = require('../components');
class FastingPage extends BasePage {
    constructor() {
        super('/showcase/angular/fitness-tracker-app/')
        this.fasting = new Fasting();
    }
}
module.exports = FastingPage;