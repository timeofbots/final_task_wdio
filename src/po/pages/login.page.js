const LoginComponent = require("../components/login.component");

class LoginPage {
    constructor() {
        this.url = '/';
        this.login = new LoginComponent();
    }

    open() {
        return browser.url(this.url);
    }

    async loginAs(username = 'standard_user', password = 'secret_sauce') {
        await this.open();
        await this.login.input('userName').setValue(username);
        await this.login.input('password').setValue(password);
        await this.login.logInBtn.click();
    }

}

module.exports = LoginPage;