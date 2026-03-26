const PrimaryHeaderComponent = require("../components/primary-header.component");
const SecondaryHeaderComponent = require("../components/secondary-header.component");
const InventoryComponent = require("../components/inventory.component");
const BasePage = require("./base.page");

class InventoryPage extends BasePage {
    constructor() {
        super('/inventory.html');

        this.primaryHeader = new PrimaryHeaderComponent();
        this.secondaryHeader = new SecondaryHeaderComponent();
        this.inventory = new InventoryComponent();
    }

    open() {
        return browser.url(this.url);
    }

}

module.exports = InventoryPage;