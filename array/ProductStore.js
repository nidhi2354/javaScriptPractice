//product information store using
productInfo = [
  {
    id: 1,
    name: "Laptop",
    price: "60000",
    company: "hp",
    processor: "Itel",
    Ram: "8GB",
    Rom: "1TB",
    Description: "This is powerful laptop using coding ",
    ImageURL: "",
  },
  {
    id: 2,
    name: "Laptop",
    price: "50000",
    company: "lenvo",
    processor: "13th",
    Ram: "8GB",
    Rom: "1TB",
    Description: "This is powerful laptop using coding and  Graphic designing ",
    ImageURL: "",
  },
  {
    id: 3,
    name: "Laptop",
    price: "90000",
    company: "apple",
    processor: "i7",
    Ram: "12GB",
    Rom: "1TB",
    Description:
      "This is powerful laptop using coding, designing, videoEditing etc ",
    ImageURL: "",
  },
  {
    id: 4,
    name: "Laptop",
    price: "75000",
    company: "lava",
    processor: "i4",
    Ram: "8GB",
    Rom: "1TB",
    Description: "This is powerful laptop using coding ",
    ImageURL: "",
  },
];

// console.log(productInfo);
//=================accessing elements=================

let product1 = productInfo[0];
let product2 = productInfo[1];
let accesingLastElement = productInfo.length - 2;
//console.log(accesingLastElement);
// console.log(product1);
// console.log(product2);

// ===========Changing an Array Element ===

//====converting an array toString()====\
let convertString = productInfo.toString();
let readableFormat = JSON.stringify(productInfo);
//console.log(convertString);

//====array proerties and methods use====
let findLength = productInfo.length;
//console.log(findLength);

let sortProductInfo = productInfo.sort();
// console.log(sortProductInfo);

//=====looping array elements=====
for (i = 0; i <= findLength; i++) {
  // console.log("this is iterate element ");
  // console.log(productInfo);
}

// ====for each function======
productInfo.forEach(myfunction);
function myfunction(value) {
  // console.log(value);
}

// or
productInfo.forEach((value) => {
  // console.log(value);
});

//====adding array elements====
let addNewProduct = productInfo.push({
  id: 5,
  name: "Laptop",
  price: "66000",
  company: "SAMSUNG",
  processor: "i3",
  Ram: "12GB",
  Rom: "1TB",
  Description: "This is powerful laptop using coding ",
  ImageURL: "",
});
// console.log(addNewProduct);
// console.log(productInfo);

//=====Array Methods========
//arrayLength
//ArraytoString

let findPosition = productInfo.at(2);
//console.log(findPosition);

let joinElement = productInfo.join(" * ");
// console.log(joinElement);

let productMicroPhone = [
  {
    id: 1,
    name: "Shure",
    price: "6000",
    company: "SAMSUNG",
  },
  {
    id: 2,
    name: "Audio-Technia",
    price: "5000",
    company: "Realme",
  },
  {
    id: 3,
    name: "RODE",
    price: "4000",
    company: "Apple",
  },
];

let concatArray = productInfo.concat(productMicroPhone);
// console.log(concatArray);

let popProduct = productInfo.pop();
// console.log(popProduct);
// console.log(productInfo);

let shiftProduct = productInfo.shift();
// console.log(shiftProduct);
// console.log(productInfo);

let unshiftProduct = productInfo.unshift({
  id: 6,
  name: "Laptop",
  price: "51000",
  company: "Micro",
  processor: "i3",
  Ram: "12GB",
  Rom: "1TB",
  Description: "This is powerful laptop using coding ",
  ImageURL: "",
});
// console.log(unshiftProduct);
console.log(productInfo);
