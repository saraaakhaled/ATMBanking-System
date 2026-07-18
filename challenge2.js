let customerName;
let productCategory;
let productPrice;
let quantity;
let couponCode;
let paymentMethod;

let subtotal;
let categoryDiscount = 0;
let couponDiscount = 0;
let paymentDiscount = 0;
let vat;
let finalPrice;

customerName = prompt("Enter Customer Name:");

productCategory = prompt(
    "Enter Product Category (Electronics, Clothing, Grocery):"
).toLowerCase();

productPrice = Number(prompt("Enter Product Price:"));

quantity = Number(prompt("Enter Quantity:"));

couponCode = prompt("Enter Coupon Code:").toUpperCase();

paymentMethod = prompt(
    "Enter Payment Method (Cash, Card, Wallet):"
).toLowerCase();

subtotal = productPrice * quantity;

if (productCategory === "electronics") {
    categoryDiscount = subtotal * 0.10;
} else if (productCategory === "clothing") {
    categoryDiscount = subtotal * 0.15;
} else if (productCategory === "grocery") {
    categoryDiscount = subtotal * 0.05;
} else {
    categoryDiscount = 0;
}

if (couponCode === "SAVE10") {
    couponDiscount = subtotal * 0.10;
} else if (couponCode === "SAVE20") {
    couponDiscount = subtotal * 0.20;
} else {
    couponDiscount = 0;
}

if (paymentMethod === "card") {
    paymentDiscount = subtotal * 0.05;
} else if (paymentMethod === "wallet") 
    {
    paymentDiscount = subtotal * 0.08;
} else {
    paymentDiscount = 0;
}

finalPrice = subtotal - categoryDiscount - couponDiscount - paymentDiscount;


if (finalPrice < 0) {
    finalPrice = 0;
}
vat = finalPrice * 0.14;
finalPrice += vat;


console.log("Customer Name: " + customerName);
console.log("Product Category: " + productCategory);
console.log("Product Price: " + productPrice);
console.log("Quantity: " + quantity);
console.log("Subtotal: " + subtotal);
console.log("Category Discount: " + categoryDiscount);
console.log("Coupon Discount: " + couponDiscount);
console.log("Payment Discount: " + paymentDiscount);
console.log("VAT: " + vat);
console.log("Final Price: " + finalPrice);
