const BaseComponent = require("./base.component");

class PrimaryHeaderComponent extends BaseComponent {
    constructor() {
        super('//div[@data-test="primary-header"]');
    }

    get cartBadge() {
        return this.rootEl.$('//span[@data-test="shopping-cart-badge"]');
    }
    async getCartCount() {
        if (await this.cartBadge.isExisting()) {
            return Number(await this.cartBadge.getText());
        }
        return 0;
    }
}

module.exports = PrimaryHeaderComponent;