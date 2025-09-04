let orders = ["momo", "panipuri", "chat", "springroll"];
// console.log(orders);
//length
console.log(orders.length);
// push and pop order
let addOrder = orders.push("pizza", "burger");
console.log(addOrder);
// console.log(orders);
let removeOrder = orders.pop();
// console.log(removeOrder);
// console.log(orders);

//===== >  priority orders - shift and unshift
let orderList = ["firstOrder", "secondOrder", "thirdOrder"];
let shifting = orderList.shift();
// console.log(shifting);
// console.log(orderList);

let unshifting = orderList.unshift("VIP order");
// console.log(shifting);
// console.log(orderList);

//====>Slice ---pagination or serach result
let orderFromMenu = orders.slice(0, 2);
// console.log(orderFromMenu);

//add tax to price
let prices = [50, 60, 40, 80];
let pricesWithTax = prices.map((p) => p * 1.18);
// console.log(pricesWithTax);

//show vegiterian only
let menu = [
  { name: "momo", veg: true },
  { name: "biryani", veg: false },
  { name: "springroll", veg: true },
  { name: "cake", veg: false },
];
let vegMenu = menu.filter((item) => item.veg);
console.log(menu);
