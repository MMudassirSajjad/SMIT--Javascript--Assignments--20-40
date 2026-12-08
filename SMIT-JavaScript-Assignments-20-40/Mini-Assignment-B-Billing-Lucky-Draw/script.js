var priceText = prompt("Enter item price:");
var quantityText = prompt("Enter quantity:");

var price = parseFloat(priceText);
var quantity = parseInt(quantityText);

var subtotal = price * quantity;
var discount = subtotal * 0.10;
var afterDiscount = subtotal - discount;
var tax = afterDiscount * 0.05;
var total = afterDiscount + tax;

var luckyCoupon = Math.floor(Math.random() * 10) + 1;

console.log("Subtotal: " + subtotal.toFixed(2));
console.log("Discount (10%): " + discount.toFixed(2));
console.log("Tax (5%): " + tax.toFixed(2));
console.log("Final total: " + total.toFixed(2));
console.log("Lucky coupon number: " + luckyCoupon);
