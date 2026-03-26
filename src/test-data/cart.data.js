module.exports = [
    {
        itemsToAdd: ['Sauce Labs Backpack', 'Sauce Labs Bike Light'],
        itemToRemove: 'Sauce Labs Backpack',
        expectedAfterAdd: 2,
        expectedAfterRemove: 1
    },
    {
        itemsToAdd: ['Sauce Labs Bolt T-Shirt', 'Sauce Labs Fleece Jacket'],
        itemToRemove: 'Sauce Labs Bolt T-Shirt',
        expectedAfterAdd: 2,
        expectedAfterRemove: 1
    }
];


// module.exports = [
//     {
//         itemsToAdd: [0, 1],
//         itemToRemove: 0,
//         expectedAfterAdd: 2,
//         expectedAfterRemove: 1
//     },
//     {
//         itemsToAdd: [2, 3],
//         itemToRemove: 1,
//         expectedAfterAdd: 2,
//         expectedAfterRemove: 1
//     }
// ];