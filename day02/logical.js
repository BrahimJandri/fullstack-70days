const revenue = 800;
const expenses = 1000;
const orders = 12;
const isStoreActive = false;
const isBanned = true;
const netProfit = revenue - expenses;


const isProfitable = revenue > expenses;
const isSuccessfulDay = orders >= 5 && revenue > expenses;
const canSell = isBanned != true && isStoreActive == true;
const needsAttention = orders < 3 || revenue < expenses;
const isExcellentDay = netProfit >= 500 && orders >= 10;


console.log(isProfitable);
console.log(isSuccessfulDay);
console.log(canSell);
console.log(needsAttention);
console.log(isExcellentDay);
