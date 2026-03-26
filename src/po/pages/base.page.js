const PrimaryHeaderComponent = require("../components/primary-header.component");

class BasePage {
    constructor(url) {
        this.url = url;
        this.primaryHeader = new PrimaryHeaderComponent();
    }

    open() {
        return browser.url(this.url);
    }

}

module.exports = BasePage;