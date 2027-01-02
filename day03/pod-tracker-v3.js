const storeName = "Brahim Store";
const currency = "MAD";
const sellingPrice = 250;
const productionCost = 100;
const shippingCost = 30;
const advertisingCost = 400;
const orders = 8;
const targetProfit = 1000;

const calculateRevenue = (price, quantity) => price * quantity;
const calculateProduction = (cost, quantity) => cost * quantity;
const calculateShipping = (cost, quantity) => cost * quantity;
const calculateExpenses = (production, shipping, advertising) =>  production + shipping + advertising;
const calculateNetProfit = (revenue, expenses) => revenue - expenses;

const revenue = calculateRevenue(sellingPrice, orders);
const production = calculateProduction(productionCost, orders);
const shipping = calculateShipping(shippingCost, orders);
const expenses = calculateExpenses(production, shipping, advertisingCost);
const profit = calculateNetProfit(revenue, expenses);

const getBusinessStatus = (netProfit) => {
    if (netProfit > 0) {
        return "Profitable";
    } else if(netProfit < 0) {
        return "Loss";
    }
    return "Break Even";
};

const isTargetReached = (netProfit, target) => netProfit >= target;

const calculateProfitPerOrder = (price, production, shipping) => price - (production + shipping);

const status = getBusinessStatus(profit);
const targetReach = isTargetReached(profit, targetProfit);
const profitPerOrder = calculateProfitPerOrder(sellingPrice, productionCost, shippingCost);

const calculateExtraOrders = (netProfit, target, profitPerOrder) => {

    if(isTargetReached(netProfit, target))
        return 0;

    if (profitPerOrder <= 0)
        return "N/A";

    let totalOrder = 0;
    let simulatedProfit = netProfit;
    while (simulatedProfit < target ) {
        simulatedProfit += profitPerOrder;
        totalOrder++;
    }
Ù
    return totalOrder;
};

const printHeader = (storeName, orders) => {
    console.log("========== POD TRACKER V3 ==========");
    console.log("Store: ", storeName);
    console.log("Orders: ", orders);
};

const printFinancials = (revenue, production, shipping, advertising, expenses, profit, currency) => {
    console.log("------------ FINANCIALS ------------");
    console.log("Total Revenue: ", revenue, currency);
    console.log("Production Cost: ", production, currency);
    console.log("Shipping Cost: ", shipping, currency);
    console.log("Advertising Cost: ", advertising, currency);
    console.log("Total Expenses: ", expenses, currency);
    console.log("Net Profit: ", profit,currency);
};

const printStatus = (status, target, reached, extraOrders, currency) => {
    console.log("------------- STATUS ---------------");
    console.log("Business Status: ", status);
    console.log("Target Profit: ", target, currency);
    console.log("Target Reached: ", reached);
    console.log("Additional Orders Needed: ", extraOrders);
    console.log("====================================");
};

printHeader(storeName, orders);
printFinancials(revenue, production, shipping, advertisingCost, expenses, profit, currency);
printStatus(status, targetProfit, targetReach, calculateExtraOrders(profit, targetProfit, profitPerOrder), currency);