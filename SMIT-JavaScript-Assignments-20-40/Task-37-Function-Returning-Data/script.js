function applyDiscount(price, discountPercent) {
    var discount = price * discountPercent / 100;
    return price - discount;
}

var finalPrice = applyDiscount(1000, 10);
console.log("Final price: " + finalPrice);
