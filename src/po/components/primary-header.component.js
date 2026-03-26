const BaseComponent = require("./base.component");

class PrimaryHeaderComponent extends BaseComponent {
    constructor() {
        super('//div[@data-test="primary-header"]');
    }

    get cartBadge() {
        return this.rootEl.$('//span[@data-test="shopping-cart-badge"]');
    }
}

module.exports = PrimaryHeaderComponent;