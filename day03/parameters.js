function showStoreInfo(storeName, currency) {
    console.log("Store: ", storeName);
    console.log("Currency: ", currency);
    
}


showStoreInfo("Brahim Store", "MAD");
showStoreInfo("Atlas Store", "USD");


function showProduct(productName, price, quantity) {
    const revenue = price * quantity;
    console.log("Product: ", productName);
    console.log("Price: ", price);
    console.log("Quantity: ", quantity);
    console.log("Total Revenue: ", revenue);
}

showProduct("T-Shirt", 200, 5);
showProduct("Hoodie", 350, 3);
showProduct("Mug", 100, 10);

function showProfitStatus(revenue, expenses) {
    const netProfit = revenue - expenses;
    let status;
    if (netProfit > 0) {
        status = "Profitable";
    } else if (netProfit < 0) {
        status = "Loss";
    } else {
        status = "Break Even";
    }
    console.log("Net Profit: " ,netProfit);
    console.log("Status: " ,status);
}

showProfitStatus(1500, 1000);
showProfitStatus(800, 1000);
showProfitStatus(500, 500);