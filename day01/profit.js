const productName = "Black Hoodie";
const sellingPrice = "350";
const productionCost = 120;
const shippingCost = "35";
const advertisingCost = 50;
const currency = "MAD";

const totalExpenses = productionCost + Number(shippingCost) + advertisingCost;
const netProfit = Number(sellingPrice) - totalExpenses;

let isProfitable = netProfit > 0;

console.log("===== POD TRACKER =====");
console.log("Product: ", productName);
console.log("Revenue: ", sellingPrice, currency);
console.log("Expenses: ", totalExpenses, currency);
console.log("Net Profit: ", netProfit, currency);
console.log("Profitable: ", isProfitable);
console.log("=======================");
