const BaseComponent = require("./base.component");

class InventoryComponent extends BaseComponent {
    constructor() {
        super('//div[@data-test="inventory-container"]');
    }

    async getPrices() {
        const root = await this.rootEl;
        return await root.$$('//div[@data-test="inventory-item-price"]');
    }

    getItemByName(name) {
        return $(`//div[text()="${name}"]/ancestor::div[@class="inventory_item"]`);
    }

    getAddButtonByName(name) {
        return $(`//div[text()="${name}"]/ancestor::div[@class="inventory_item"]//button[text()="Add to cart"]`);
    }

    getRemoveButtonByName(name) {
        return $(`//div[text()="${name}"]/ancestor::div[@class="inventory_item"]//button[text()="Remove"]`);
    }
}

module.exports = InventoryComponent;