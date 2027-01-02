// Calculate in centimes so decimal prices don't change the order count.
function toCentimes(amount, field) {
    if (!Number.isFinite(amount)) {
        throw new RangeError(`${field} is required and must be a finite number.`);
    }
    if (amount < 0) {
        throw new RangeError(`${field} cannot be negative.`);
    }
    const centimes = Math.round(amount * 100);
    if (!Number.isSafeInteger(centimes) || centimes / 100 !== amount) {
        throw new RangeError(`${field} must fit in safe integer centimes with at most two decimal places.`);
    }
    return centimes;
}

function getBusinessStatus(netProfit) {
    if (netProfit > 0) return "Profitable";
    if (netProfit < 0) return "Loss";
    return "Break Even";
}

function calculateExtraOrders(remainingProfit, contributionPerOrder) {
    if (remainingProfit <= 0) return 0;
    if (contributionPerOrder <= 0) return null;

    return Math.ceil(remainingProfit / contributionPerOrder);
}

function calculateReport(input) {
    if (!input || typeof input !== "object" || Array.isArray(input)) {
        throw new TypeError("Input must be an object containing the store data.");
    }
    const { orders, sellingPrice, productionCost, shippingCost, advertisingCost, targetProfit } = input;
    if (!Number.isSafeInteger(orders) || orders < 0) {
        throw new RangeError("Orders must be a non-negative whole number.");
    }

    const price = toCentimes(sellingPrice, "sellingPrice");
    const productionPerOrder = toCentimes(productionCost, "productionCost");
    const shippingPerOrder = toCentimes(shippingCost, "shippingCost");
    const revenue = price * orders;
    const totalProduction = productionPerOrder * orders;
    const totalShipping = shippingPerOrder * orders;
    const expenses = totalProduction + totalShipping + toCentimes(advertisingCost, "advertisingCost");
    const netProfit = revenue - expenses;
    const remainingProfit = toCentimes(targetProfit, "targetProfit") - netProfit;
    if (![revenue, expenses, remainingProfit].every(Number.isSafeInteger)) {
        throw new RangeError("Financial totals are too large to calculate accurately.");
    }

    // Advertising is fixed, so only production and shipping increase with each order.
    const contributionPerOrder = price - productionPerOrder - shippingPerOrder;

    // At extreme totals, dividing safe integer centimes by 100 can still
    // lose a centime because JavaScript numbers have limited precision.
    return {
        orders,
        revenue: revenue / 100,
        totalProduction: totalProduction / 100,
        totalShipping: totalShipping / 100,
        advertisingCost,
        expenses: expenses / 100,
        netProfit: netProfit / 100,
        status: getBusinessStatus(netProfit),
        targetProfit,
        targetReached: remainingProfit <= 0,
        additionalOrders: calculateExtraOrders(remainingProfit, contributionPerOrder),
    };
}

function formatReport(report, storeName, currency) {
    const money = amount => `${amount} ${currency}`;
    return [
        "========== POD TRACKER V3 ==========",
        `Store: ${storeName}`,
        `Orders: ${report.orders}`,
        "------------ FINANCIALS ------------",
        `Total Revenue: ${money(report.revenue)}`,
        `Production Cost: ${money(report.totalProduction)}`,
        `Shipping Cost: ${money(report.totalShipping)}`,
        `Advertising Cost: ${money(report.advertisingCost)}`,
        `Total Expenses: ${money(report.expenses)}`,
        `Net Profit: ${money(report.netProfit)}`,
        "------------- STATUS ---------------",
        `Business Status: ${report.status}`,
        `Target Profit: ${money(report.targetProfit)}`,
        `Target Reached: ${report.targetReached ? "YES" : "NO"}`,
        `Additional Orders Needed: ${report.additionalOrders ?? "N/A"}`,
        "====================================",
    ].join("\n");
}

module.exports = { calculateReport, formatReport };

// Run the demo only when this file is executed directly.
if (require.main === module) {
    const report = calculateReport({
        sellingPrice: 250,
        productionCost: 100,
        shippingCost: 30,
        advertisingCost: 400,
        orders: 8,
        targetProfit: 1000,
    });
    console.log(formatReport(report, "Brahim Store", "MAD"));
}
