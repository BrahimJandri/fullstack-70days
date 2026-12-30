console.log("====== Exercise 1 =====");

for (let i = 1; i <= 10; i++) {
    console.log(i);
}

console.log("====== Exercise 2 =====");

for (let i = 10; i >= 1; i--) {
    console.log(i);
}

console.log("====== Exercise 3 =====");

let total = 0;
for (let i = 1; i <= 100; i++) {
    total += i;
}
console.log(total);

console.log("====== Exercise 4 =====");
console.log("===== POD DAILY REPORT =====");


const sellingPrice = 250;
const productCost = 100;
const orders = 10;

let revenue = 0;
let expenses = 0;
let netProfit = 0;

console.log("Orders:", orders);

for (let i = 1; i <= orders; i++) {
    revenue += sellingPrice;
    expenses += productCost;
    netProfit += sellingPrice - productCost;
}
console.log("Total Revenue: ", revenue ,"MAD");
console.log("Total Expenses: ", expenses ,"MAD");
console.log("Total Net Profit: ", netProfit ,"MAD");

console.log("==================");
