const cart = [1200, 500, 800]     // cart products

let sum = 0

for (let i = 0; i < 3; i++) {
    sum = sum + cart[i]
}

console.log(`Total Bill = ${sum}`);

let discount = sum * 3 / 100;   // 3% discount

total = sum - discount

console.log(`Bill after 3% discount = ${total}`);      // bill after 3% discount
