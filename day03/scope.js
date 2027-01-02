const x = 10;

function test1() {
    const x = 20;
    console.log(x);
}

test1();
console.log(x);

let revenue = 1000;

function updateRevenue() {
    revenue = 2000;
}

updateRevenue();
console.log(revenue);

const price = 100;

function changePrice(price) {
    price = 500;
    return price;
}

console.log(changePrice(price));
console.log(price);

let profit = 100;

if (true) {
    let profit = 500;
    profit += 200;
    console.log(profit);
}

console.log(profit);

function calculate() {
    const expenses = 300;
    return expenses;
}

const result = calculate();

console.log(result);
console.log(expenses);