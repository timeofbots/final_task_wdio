const BaseComponent = require("./base.component");

class LoginComponent extends BaseComponent {
    constructor() {
        super('//div[@id="login_button_container"]');
    }

    get logInBtn() {
        return this.rootEl.$('//input[@id="login-button"]');
    }

    input(name) {
        const selectors = {
            userName: '//input[@id="user-name"]',
            password: '//input[@id="password"]'
        };

        return this.rootEl.$(selectors[name]);
    }
}

module.exports = LoginComponent;