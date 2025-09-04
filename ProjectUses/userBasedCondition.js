const products = [
  { name: "Pen", price: 10 },
  { name: "Book", price: 100 },
  { name: "Bag", price: 500 },
];
console.log(products);

//  Add 10% discount to all products (map)
const discounted = products.map((p) => ({
  ...p,
  finalPrice: p.price * 0.9,
}));
console.log(discounted);
