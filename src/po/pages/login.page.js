const LoginComponent = require("../components/login.component");

class LoginPage {
    constructor() {
        this.url = '/';
        this.login = new LoginComponent();
    }

    open() {
        return browser.url(this.url);
    }

}

module.exports = LoginPage;