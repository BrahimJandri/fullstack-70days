function calculateRevenue(price, quantity) {
    return price * quantity;
}

const revenue = calculateRevenue(250, 8);
console.log(revenue);

function calculateExpenses(production, shipping, advertising) {
    return production + shipping + advertising;
}

const expenses = calculateExpenses(800, 240, 400);
console.log(expenses);

function calculateNetProfit(revenue, expenses) {
    return revenue - expenses;
}

const netProfit = calculateNetProfit(revenue, expenses);
console.log(netProfit);


function getBusinessStatus(netProfit) {
    if (netProfit > 0) {
        return "Profitable";
    }
    if (netProfit < 0) {
        return "Loss";
    }
    return "Break Even";
}

console.log(getBusinessStatus(netProfit));

function isTargetReached(netProfit, target) {
    return netProfit >= target;
}

console.log(isTargetReached(netProfit, 1000));
console.log(isTargetReached(netProfit, 500));
console.log(getBusinessStatus(-200));
console.log(getBusinessStatus(0));
console.log(isTargetReached(1000, 1000));