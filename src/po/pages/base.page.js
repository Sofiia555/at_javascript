const { ProfileCard, Tabs, TabContent } = require('../components');
class BasePage{
    constructor(url){
        this.url = url;
        this.profileCard = new ProfileCard();
        this.tabs = new Tabs();
        this.tabContent = new TabContent();
    }
    async open (){
        return browser.url(this.url);
    }
}
module.exports = BasePage;