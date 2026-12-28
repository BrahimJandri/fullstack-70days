const sellingPrice1 = "200";
const production1 = 80;
const shipping1 = "30";
const advertising1 = 20;

const sellingPrice2 = 350;
const production2 = "150";
const shipping2 = 35;
const advertising2 = "50";

const sellingPrice3 = "120";
const production3 = 60;
const shipping3 = "25";
const advertising3 = 50;

const expenses1 = production1 + Number(shipping1) + advertising1; 
const expenses2 = Number(production2) + shipping2 + Number(advertising2);
const expenses3 = production3 + Number(shipping3) + advertising3;

const netProfit1 = Number(sellingPrice1) - expenses1; 
const netProfit2 = sellingPrice2 - expenses2;
const netProfit3 = Number(sellingPrice3) - expenses3;

const isProfit1 = netProfit1 > 0;
const isProfit2 = netProfit2 > 0;
const isProfit3 = netProfit3 > 0;

const totalRevenue = Number(sellingPrice1) + sellingPrice2 + Number(sellingPrice3);
const totalExpenses = expenses1 + expenses2 + expenses3;
const totalNetProfit = (netProfit1 + netProfit2 + netProfit3);
const isDayProfitable = totalNetProfit > 0;
const currency = "MAD";

console.log("========= POD TRACKER =========");
console.log("");
console.log("Transaction 1 - T-Shirt");
console.log("Expenses: ", expenses1 ,currency);
console.log("Net Profit: ", netProfit1, currency);
console.log("Profitable: ", isProfit1);
console.log("");
console.log("Transaction 2 - Hoodie");
console.log("Expenses: ", expenses2 ,currency);
console.log("Net Profit: ", netProfit2, currency);
console.log("Profitable: ", isProfit2);
console.log("");
console.log("Transaction 3 - Mug");
console.log("Expenses: ", expenses3 ,currency);
console.log("Net Profit: ", netProfit3, currency);
console.log("Profitable: ", isProfit3);
console.log("");
console.log("========= DAILY SUMMARY =========");
console.log("Total Revenue: ", totalRevenue ,currency);
console.log("Total Expenses: ", totalExpenses, currency);
console.log("Total Net Profit: ", totalNetProfit, currency);
console.log("Profitable Day: ", isDayProfitable);
console.log("=================================");