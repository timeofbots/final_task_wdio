const BaseComponent = require("./base.component");

class SecondaryHeaderComponent extends BaseComponent {
    constructor() {
        super('//div[@data-test="secondary-header"]');
    }

    get productSort() {
        console.log(this.rootEl);
        return this.rootEl.$('//select[@data-test="product-sort-container"]');
    }
}

module.exports = SecondaryHeaderComponent;