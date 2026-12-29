const revenue = 1500;
const expenses = 1200;
const orders = 8;
const isStoreActive = true;
const isBanned = false;

const isProfitable = revenue > expenses;
const isSuccessfulDay = orders >= 5;
const needsAttention = orders < 3 || orders < 0;
const isExcellentDay = revenue >= 500 && orders >= 10;


console.log(isProfitable);
console.log(isSuccessfulDay);
console.log(isSuccessfulDay);
console.log(needsAttention);
console.log(isExcellentDay);
