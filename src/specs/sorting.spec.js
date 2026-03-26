const { page } = require('../po/pages/index');

describe('UC-1 Sorting Validation', () => {
    beforeEach(async () => {
        await page('login').loginAs();
    });

    it('should sort prices low to high', async () => {

        await page('inventory').secondaryHeader.productSort.selectByVisibleText('Price (low to high)');

        //Get all prices
        const prices = await page('inventory').inventory.getPrices();//get all elements with price

        const priceValues = [];

        for (let price of prices) {
            const text = await price.getText();
            const number = parseFloat(text.replace('$', ''));//convert to number
            priceValues.push(number);//add number to the array
        }

        console.log('ActualPrices:', priceValues);

        //Sorting validation
        const sorted = priceValues.slice().sort((a, b) => a - b);

        expect(priceValues).to.deep.equal(sorted);
        console.log('ExpectedPrices:', sorted);
    });
});

