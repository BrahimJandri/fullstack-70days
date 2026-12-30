const storeName = "Brahim Store";
const currency = "MAD";
const sellingPrice = 250;
const productionCost = 100;
const shippingCost = 30;
const advertisingCost = 400;
const orders = 8;
const targetProfit = 1000;

let revenue = 0;
let totalProductionCost = 0;
let totalShippingCost = 0;
for (let i = 0; i < orders; i++) {
    revenue += sellingPrice;
    totalProductionCost += productionCost;
    totalShippingCost += shippingCost;
}
const expenses = totalProductionCost + totalShippingCost + advertisingCost;
let netProfit = revenue - expenses;

let businessStatus;
if (netProfit > 0) {
    businessStatus = "Profitable";
} else if (netProfit < 0) {
    businessStatus = "Loss";
} else {
    businessStatus = "Break Even";
}

let reach;
let extraOrder = 0;
let simulatedProfit = netProfit;
const oneOrder = sellingPrice - (productionCost + shippingCost);
if (netProfit >= targetProfit) {
    reach = "YES";
} else if (oneOrder <= 0) {
    reach = "NO";
    extraOrder = "N/A";    
} else {
    while (simulatedProfit < targetProfit) {
        simulatedProfit += oneOrder;
        extraOrder++;
    }
    reach = "NO";
}



console.log("========== POD TRACKER V2 ==========");

console.log("Store: ", storeName);
console.log("Orders: ", orders);

console.log("------------ FINANCIALS ------------");
console.log("Total Revenue: ",revenue, currency);
console.log("Production Cost: ",totalProductionCost, currency);
console.log("Shipping Cost: ",totalShippingCost, currency);
console.log("Advertising Cost: ",advertisingCost, currency);
console.log("Total Expenses: ",expenses, currency);
console.log("Net Profit: ",netProfit, currency);

console.log("------------- STATUS ---------------");
console.log("Business Status: ", businessStatus);
console.log("Target Profit: ",targetProfit, currency);
console.log("Target Reached: ", reach);
console.log("Additional Orders Needed: ", extraOrder);

console.log("====================================");
