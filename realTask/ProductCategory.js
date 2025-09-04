let products = [
  {
    id: 1,
    name: "laptop",
    price: 120000,
    category: "Electronic",
    description: "this is very helpful for coding and editiong video",
  },
  {
    id: 2,
    name: "phone",
    price: 130000,
    category: "Electronic",
    description: "this is very helpful for coding and editiong video",
  },
  {
    id: 3,
    name: "bluetooth",
    price: 11000,
    category: "Electronic",
    description: "this is very helpful for coding and editiong video",
  },
  {
    id: 4,
    name: "tablet",
    price: 150000,
    category: "Electronic",
    description: "this is very helpful for coding and editiong video",
  },
];

// console.log("products", products);
//-----------------
//iterate the product
/** 
products.forEach(function (item, index) {
  console.log("item", item);
});
*/

//------------------------------------------
/** 
products.forEach(function (i) {
  if (i.price >= 11000) {
    console.log("i", i);
  }
});
*/
/** 
//---------------------price based show product name
let filterProductBasedOnPrice = products.filter((i) => i.price >= 120000).map((i) => i.name);
console.log("filterProductBasedOnPrice", );
*/

//----------------------------------------price based show product name and description
let findProductwithName = products.filter();
