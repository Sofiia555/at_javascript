const BaseComponent = require('./../common/base.component')
class WorkoutsGrid extends BaseComponent {
    constructor(){
        super('.e-grid')
    }
    get rows (){
        return this.rootEl.$$('tr.e-row')
    }
    row (index){
        return this.rootEl.$$('tr.e-row')[index]
    }
    cell (rowIndex, cellIndex){
        return this.row(rowIndex).$$('td')[cellIndex]
    }
}
module.exports = WorkoutsGrid;