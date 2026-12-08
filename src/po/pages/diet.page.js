const BasePage = require('./base.page')
const { DietMenu, AddMenuDialog } = require('../components');
class DietPage extends BasePage {
    constructor() {
        super('/showcase/angular/fitness-tracker-app/')
        this.dietMenu = new DietMenu();
        this.addMenuDialog = new AddMenuDialog();
    }
}
module.exports = DietPage;