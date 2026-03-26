const { page } = require('../po/pages/index');
const testData = require('../test-data/cart.data');

describe('UC-2 Cart Stage Logic', () => {
    beforeEach(async () => {
        await browser.reloadSession();
        await page('login').loginAs();
    });


    testData.forEach((data) => {
        it(`should update cart| add: ${data.itemsToAdd.join(', ')} | remove: ${data.itemToRemove}`, async () => {

            // Add to cart
            for (let name of data.itemsToAdd) {
                await page('inventory').inventory.getAddButtonByName(name).click();
            }

            let counter = await page('inventory').primaryHeader.cartBadge.getText();
            expect(counter).to.equal(data.expectedAfterAdd);

            // Remove from cart
            for (let name of data.itemToRemove) {
                await page('inventory').inventory.getRemoveButtonByName(name).click();
            }
            counter = await page('inventory').primaryHeader.cartBadge.getText();
            expect(counter).to.equal(data.expectedAfterRemove);
        });
    });
});
