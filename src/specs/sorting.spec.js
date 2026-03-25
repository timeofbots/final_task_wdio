describe('UC-1 Sorting Validation', () => {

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

});