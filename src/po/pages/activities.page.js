const BasePage = require('./base.page')
const { Chart, WorkoutsGrid, SummaryCards } = require('../components');
class ActivitiesPage extends BasePage {
    constructor() {
        super('/showcase/angular/fitness-tracker-app/')
        this.chart = new Chart();
        this.workoutsGrid = new WorkoutsGrid();
        this.summaryCards = new SummaryCards();
    }
}
module.exports = ActivitiesPage;