const BaseComponent = require("./base.component");

class InventoryComponent extends BaseComponent {
    constructor() {
        super('//div[@data-test="inventory-container"]');
    }

    get addButtons() {
        return this.rootEl.$$('//button[text()="Add to cart"]');
    }
    //div[text()='Sauce Labs Backpack']/ancestor::div[@data-test="inventory-item-description"]
    //div[text()='Sauce Labs Backpack']/ancestor::div[@data-test="inventory-item-description"]//button[text()="Add to cart"]
    //div[text()='Sauce Labs Backpack']/ancestor::div[@data-test="inventory-item-description"]//button[text()="Remove"]


    get removeButtons() {
        return this.rootEl.$$('//button[text()="Remove"]');
    }

    // get prices() {
    //     return this.rootEl.$$('//div[@data-test="inventory-item-price"]');
    // }

    async getPrices() {
        const root = await this.rootEl;
        return await root.$$('//div[@data-test="inventory-item-price"]');
    }

    async addItems(indexes) {
        for (let i of indexes) {
            await this.addButtons[i].click();
        }
    }

    async removeItem(index) {
        await this.removeButtons[index].click();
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
    async addItemsByName(names) {
        for (let name of names) {
            await this.getAddButtonByName(name).click();
        }
    }

    async removeItemByName(name) {
        await this.getRemoveButtonByName(name).click();
    }

}

module.exports = InventoryComponent;