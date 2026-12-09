const BasePage = require('./base.page')
const { DietMenu, AddMenuDialog, SnackCard} = require('../components');
class DietPage extends BasePage {
    constructor() {
        super('/showcase/angular/fitness-tracker-app/')
        this.dietMenu = new DietMenu();
        this.addMenuDialog = new AddMenuDialog();
        this.snackCard = new SnackCard(2);
    }
}
module.exports = DietPage;