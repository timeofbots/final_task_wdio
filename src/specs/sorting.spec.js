const { page } = require('../po/pages/index');

describe('UC-1 Sorting Validation', () => {
    // beforeEach(async () => {
    //     await page('login').open();
    //     await page('login').login.input('userName').setValue('standard_user');
    //     await page('login').login.input('password').setValue('secret_sauce');
    //     await page('login').login.logInBtn.click();
    // });

    // it('should open page', async () => {
    //     await page('login').open();
    //     await page('login').login.input('userName').setValue('standard_user');
    //     await page('login').login.input('password').setValue('secret_sauce');
    //     await page('login').login.logInBtn.click();
    // });

    it('should sort prices low to high', async () => {
        await page('login').open();
        await page('login').login.input('userName').setValue('standard_user');
        await page('login').login.input('password').setValue('secret_sauce');
        await page('login').login.logInBtn.click();

        await page('inventory').secondaryHeader.productSort.selectByVisibleText('Price (low to high)');

        //Get all prices
        const prices = await page('inventory').inventory.getPrices();//get all elements with price
        //const prices = await Promise.all(await page('inventory').inventory.prices);//get all elements with 

        const priceValues = [];

        for (let price of prices) {
            const text = await price.getText(); // "$9.99"
            const number = parseFloat(text.replace('$', ''));//превращаю строку в число
            priceValues.push(number);//добавляю число в конец массива, чтобы затем исп. [] для проверки сортировки
        }

        console.log('ActualPrices:', priceValues);

        //Sorting validation
        const sorted = priceValues.slice().sort((a, b) => a - b);

        expect(priceValues).to.deep.equal(sorted);
        console.log('ExpectedPrices:', sorted);
    });
});

/*describe('UC-1 Sorting Validation', () => {

    it('should sort prices low to high', async () => {

        await browser.url('/');
        await $('//input[@id="user-name"]').setValue('standard_user');
        await $('//input[@id="password"]').setValue('secret_sauce');
        await $('//input[@id="login-button"]').click();

        const sortDropdown = await $('//select[@data-test="product-sort-container"]');
        await sortDropdown.selectByVisibleText('Price (low to high)');

        //Get all prices
        const prices = await $$('//div[@data-test="inventory-item-price"]');

        const priceValues = [];

        for (let price of prices) {
            const text = await price.getText(); // "$9.99"
            const number = parseFloat(text.replace('$', ''));//превращаю строку в число
            priceValues.push(number);//добавляю число в конец массива, чтобы затем исп. [] для проверки сортировки
        }

        console.log('Prices:', priceValues);

        //Sorting validation
        const sorted = priceValues.slice().sort((a, b) => a - b);//slice создает копию массива, 
        // sort - сортирует. Только sort - меняет исходный массив

        expect(priceValues).to.deep.equal(sorted);//сравнивает по значениям, а не по ссылке, исп.для[]
    });

});*/