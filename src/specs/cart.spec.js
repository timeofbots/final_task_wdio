describe('UC-2 Cart Stage Logic', () => {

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

});