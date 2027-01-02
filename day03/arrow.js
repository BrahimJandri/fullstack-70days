const multiply = (a, b) => 
    a * b;

const calculateRevenue = (price, quantity) => price * quantity;

const isProfitable = (netProfit) => netProfit > 0;

const calculateNetProfit = (revenue, expenses) => revenue - expenses;

const getStatus = (profit) => {
    if (profit > 0) {
        return "Profitable";
    }
    
    if (profit < 0) {
        return "Loss";
    }
    
    return "Break Even";
};

console.log(calculateNetProfit(290, 120));
console.log(isProfitable(-1));
console.log(calculateRevenue(5, 2));
console.log(multiply(5, 2));
console.log(getStatus(29));
console.log(getStatus(-100));
console.log(getStatus(0));