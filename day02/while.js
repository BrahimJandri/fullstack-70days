console.log("====== Exercise 1 =====");

let i = 1;
while (i <= 10) {
    console.log(i);
    i++;
}

console.log("====== Exercise 2 =====");

let j = 0;
while (j <= 20) {
    console.log(j);
    j += 2;
}

console.log("====== Exercise 3 =====");

let counter = 1;
let total = 0;
while (counter <= 100) {
    total += counter;
    counter++;
}
console.log(total);

console.log("====== Exercise 4 =====");
const targetProfit = 1800;
const sellingPrice = 250;
const productCost = 50;
let profit = 0; 
let orders = 0;
const profitPerOrder = sellingPrice - productCost;
console.log("===== POD PROFIT TARGET =====")
console.log("Target Profit: ", targetProfit, "MAD");
if(profitPerOrder <= 0) {
    console.log("Target impossible");
} else {
    while(profit < targetProfit) {
        profit += profitPerOrder;
        orders++;
    }
    console.log("Orders Needed: ", orders);
    console.log("Final Profit: ", profit, "MAD");
    console.log("Target Reached: Yes")
}
