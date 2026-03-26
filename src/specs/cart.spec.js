const { page } = require('../po/pages/index');
const testData = require('../test-data/cart.data');

describe('UC-2 Cart Stage Logic', () => {
    beforeEach(async () => {
        await browser.reloadSession();

        await page('login').open();
        await page('login').login.input('userName').setValue('standard_user');
        await page('login').login.input('password').setValue('secret_sauce');
        await page('login').login.logInBtn.click();
    });


    testData.forEach((data) => {
        it(`should update cart for ${data.itemsToAdd.join(', ')}`, async () => {

            // ADD
            await page('inventory').inventory.addItemsByName(data.itemsToAdd);

            let badge = await page('inventory').primaryHeader.getCartCount();
            expect(badge).to.equal(data.expectedAfterAdd);

            // REMOVE
            await page('inventory').inventory.removeItemByName(data.itemToRemove);

            badge = await page('inventory').primaryHeader.getCartCount();
            expect(badge).to.equal(data.expectedAfterRemove);
        });
    });
});
/*it(`should update cart for items ${data.itemsToAdd}`, async () => {

    // Add
    await page('inventory').inventory.addItems(data.itemsToAdd);

    let badge = await page('inventory').primaryHeader.getCartCount();
    expect(badge).to.equal(data.expectedAfterAdd);

    // Remove
    await page('inventory').inventory.removeItem(data.itemToRemove);

    badge = await page('inventory').primaryHeader.getCartCount();
    expect(badge).to.equal(data.expectedAfterRemove);
});
});
});
/*it('should update cart badge', async () => {

await page('login').open();
await page('login').login.input('userName').setValue('standard_user');
await page('login').login.input('password').setValue('secret_sauce');
await page('login').login.logInBtn.click();

await page('inventory').inventory.addButtons[0].click();
await page('inventory').inventory.addButtons[1].click();
let badge = await page('inventory').primaryHeader.cartBadge.getText();
expect(badge).to.equal('2');

console.log({ 'ExpectedBadge': '2', 'ActualBadge': badge });

await page('inventory').inventory.removeButtons[0].click();
badge = await page('inventory').primaryHeader.cartBadge.getText();
expect(badge).to.equal('1');

console.log({ 'ExpectedBadge': '1', 'ActualBadge': badge });

});*/

/*describe('UC-2 Cart Stage Logic', () => {

    it('should update cart badge', async () => {

        await browser.url('/');
        await $('//input[@id="user-name"]').setValue('standard_user');
        await $('//input[@id="password"]').setValue('secret_sauce');
        await $('//input[@id="login-button"]').click();

        // Добавляем 2 товара (по тексту кнопки — ВАЖНО)
        const addButtons = await $$('//button[text()="Add to cart"]');

        await addButtons[0].click();//клик по первой кнопке, можно по любой из 6
        await addButtons[1].click();//клик по второй кнопке

        // Проверка badge = 2
        let badge = await $('//span[@data-test="shopping-cart-badge"]').getText();
        expect(badge).to.equal('2');

        // Удаляем 1 товар (по тексту Remove)
        const removeButtons = await $$('//button[text()="Remove"]');

        await removeButtons[0].click();

        // Проверка badge = 1
        badge = await $('//span[@data-test="shopping-cart-badge"]').getText();
        expect(badge).to.equal('1');
    });

});*/