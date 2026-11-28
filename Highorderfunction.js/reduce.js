// reduce combines array values into a single result
let numbers = [2, 4, 6, 8];

let sum = numbers.reduce((total, number) => total + number, 0);
console.log("Sum:", sum);

let product = numbers.reduce((total, number) => total * number, 1);
console.log("Product:", product);

let purchases = [
    { item: "Book", price: 250 },
    { item: "Pen", price: 40 },
    { item: "Notebook", price: 120 }
];

let totalCost = purchases.reduce((total, purchase) => total + purchase.price, 0);
console.log("Total cost:", totalCost);

let markCounts = [82, 91, 76, 91, 82, 95].reduce((counts, mark) => {
    counts[mark] = (counts[mark] || 0) + 1;
    return counts;
}, {});

console.log("Mark counts:", markCounts);
