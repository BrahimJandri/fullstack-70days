const test = require("node:test");
const assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const { calculateReport, formatReport } = require("./pod-tracker-v3");

const store = {
    sellingPrice: 20,
    productionCost: 7,
    shippingCost: 3,
    advertisingCost: 20,
    orders: 3,
    targetProfit: 30,
};

test("original demo prints the correct financial and target results", () => {
    const output = execFileSync(process.execPath, [require.resolve("./pod-tracker-v3")], {
        encoding: "utf8",
    });
    assert.match(output, /^Total Revenue: 2000 MAD$/m);
    assert.match(output, /^Total Expenses: 1440 MAD$/m);
    assert.match(output, /^Net Profit: 560 MAD$/m);
    assert.match(output, /^Target Reached: NO$/m);
    assert.match(output, /^Additional Orders Needed: 4$/m);
});

test("profitable store uses its own prices, costs and currency", () => {
    const report = calculateReport(store);
    assert.equal(report.status, "Profitable");
    assert.equal(report.netProfit, 10);
    assert.equal(report.additionalOrders, 2);
    const output = formatReport(report, "Test Store", "EUR");
    assert.match(output, /Store: Test Store/);
    assert.match(output, /Production Cost: 21 EUR/);
    assert.match(output, /Shipping Cost: 9 EUR/);
    assert.match(output, /Advertising Cost: 20 EUR/);
    assert.match(output, /Total Expenses: 50 EUR/);
    assert.match(output, /Net Profit: 10 EUR/);
});

test("zero orders still incur a loss from advertising", () => {
    const report = calculateReport({ ...store, orders: 0 });
    assert.equal(report.status, "Loss");
    assert.equal(report.netProfit, -20);
    assert.equal(report.additionalOrders, 5);
});

test("break even when revenue covers all costs", () => {
    const report = calculateReport({ ...store, orders: 2 });
    assert.equal(report.status, "Break Even");
    assert.equal(report.netProfit, 0);
});

for (const orders of [5, 6]) {
    test(orders === 5 ? "exact target" : "exceeded target", () => {
        const report = calculateReport({ ...store, orders });
        assert.equal(report.targetReached, true);
        assert.equal(report.additionalOrders, 0);
        const output = formatReport(report, "Store", "MAD");
        assert.match(output, /Target Reached: YES/);
        assert.match(output, /Additional Orders Needed: 0/);
    });
}

for (const sellingPrice of [10, 9]) {
    test(`impossible target with contribution of ${sellingPrice - 10} per order`, () => {
        const report = calculateReport({ ...store, sellingPrice });
        assert.equal(report.targetReached, false);
        assert.equal(report.additionalOrders, null);
        assert.match(formatReport(report, "Store", "MAD"), /Additional Orders Needed: N\/A/);
    });
}

test("already reached target takes priority over zero contribution", () => {
    const report = calculateReport({ ...store, sellingPrice: 10, advertisingCost: 0, targetProfit: 0 });
    assert.equal(report.additionalOrders, 0);
});

test("decimal prices do not add an extra order", () => {
    const report = calculateReport({
        ...store, sellingPrice: 10.1, advertisingCost: 0, targetProfit: 0.6,
    });
    assert.equal(report.netProfit, 0.3);
    assert.equal(report.additionalOrders, 3);
});

test("rejects totals outside the safe integer range", () => {
    assert.throws(() => calculateReport({ ...store, orders: Number.MAX_SAFE_INTEGER }), RangeError);
});

test("invalid inputs cannot produce misleading financial reports", () => {
    for (const invalid of [
        { orders: -1 }, { orders: 1.5 }, { shippingCost: -1 }, { sellingPrice: NaN },
        { advertisingCost: "20" }, { targetProfit: Infinity }, { productionCost: 1.234 },
    ]) {
        assert.throws(() => calculateReport({ ...store, ...invalid }), RangeError);
    }
});

test("11 MAD remaining at 10 MAD per order requires two orders", () => {
    const report = calculateReport({ ...store, targetProfit: 21 });
    assert.equal(report.netProfit, 10);
    assert.equal(report.additionalOrders, 2);
});

test("one centime below target still requires one order", () => {
    const report = calculateReport({ ...store, targetProfit: 10.01 });
    assert.equal(report.targetReached, false);
    assert.equal(report.additionalOrders, 1);
});

test("one sale still leaves a displayed loss after advertising", () => {
    const report = calculateReport({ ...store, orders: 1 });
    assert.equal(report.netProfit, -10);
    assert.equal(report.status, "Loss");
    assert.match(formatReport(report, "Store", "MAD"), /^Business Status: Loss$/m);
});

test("zero sales and zero advertising display break even and meet a zero target", () => {
    const report = calculateReport({ ...store, orders: 0, advertisingCost: 0, targetProfit: 0 });
    assert.equal(report.netProfit, 0);
    assert.equal(report.status, "Break Even");
    assert.equal(report.targetReached, true);
    assert.equal(report.additionalOrders, 0);
    assert.match(formatReport(report, "Store", "MAD"), /^Business Status: Break Even$/m);
});

test("decimal costs produce correct financial totals", () => {
    const report = calculateReport({
        ...store, productionCost: 7.15, shippingCost: 3.22, advertisingCost: 20.09,
    });
    assert.equal(report.revenue, 60);
    assert.equal(report.totalProduction, 21.45);
    assert.equal(report.totalShipping, 9.66);
    assert.equal(report.advertisingCost, 20.09);
    assert.equal(report.expenses, 51.20);
    assert.equal(report.netProfit, 8.80);
});

for (const field of Object.keys(store)) {
    test(`missing ${field} identifies the required field`, () => {
        const input = { ...store };
        delete input[field];
        assert.throws(() => calculateReport(input), new RegExp(field, "i"));
    });
}

for (const field of ["sellingPrice", "targetProfit"]) {
    test(`negative ${field} is rejected with a clear reason`, () => {
        assert.throws(() => calculateReport({ ...store, [field]: -0.01 }), {
            name: "RangeError", message: new RegExp(field + ".*negative", "i"),
        });
    });
}

for (const input of [undefined, null]) {
    test(`rejects ${input} with a clear input error`, () => {
        assert.throws(() => calculateReport(input), {
            name: "TypeError", message: /input must be an object/i,
        });
    });
}
