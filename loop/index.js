// let product = ["username", "age", "city"];
// console.log(product);
// for (let i = 0; i <= product.length - 1; i++) {
// console.log(product[i]);
// }

//loops in using keyword
// break and continue

for (let i = 0; i <= 20; i++) {
  // if (i == 5) {
  //   console.log(`detected 5`);
  //   break;
  // }
  //********************* */
  // if (i == 5) {
  //   console.log("detected 5");
  //   continue;
  // }
  // console.log(`value of i is ${i}`);
}

/****************while loop  */
// let i = 0;
// while (i <= 10) {
//   console.log(`value of index is ${i}`);
//   i = i + 2;
// }

//************** */
// let product = ["username", "age", "city"];
// let arr = 0;
// while (arr < product.length) {
//   console.log(`value is ${product[arr]}`);
//   arr = arr + 1;
// }

////*******do while loop */
// let score = 1;
// do {
//   console.log(`score is ${score}`);
//   score++;
// } while (score <= 20);

///********  for of */
// const arr = [1, 2, 3, 4, 5, 6];
// for (const num of arr) {
//   console.log(num);
// }

/********** */

// let str = "nidhi";
// for (const i of str) {
//   console.log(i);
// }

/*************** */
// let obj = [
//   {
//     name: "nidhi",
//     age: 21,
//     branch: "computer science & engineering",
//     subject: "javaScript",
//   },
// ];
// for (let i of obj) {
//   console.log(i);
// }

////*****  map */
//map using unique value
// map using same ordering

/********* */
// const map = new Map();
// map.set("IN", "India");
// map.set("USA", "United States of America");
// map.set("Fr", "France");
// // console.log(map);

// for (const [key, value] of map) {
//   console.log(key, ":-", value);
// }

/**************** */
const myObj = {
  js: "javaScipt",
  cpp: "c++",
  rb: "ruby",
  ds: "dataStructure",
  p: "python",
};
// console.log(myObj);
for (const key in myObj) {
  // console.log(myObj[key]);
  // console.log(`${key} shortcut is for ${myObj[key]}`);
}

/**
 * note =>  object pr for in loop ka use
 *
 * note => array pr for of loop ka use
 */
// const programming = ["js", "c", "python", "php"];
// for (const key in programming) {
//   console.log(programming[key]);
// }

//**** forEach  */

const network = ["lan", "man", "wan", "pan"];
// network.forEach(function (value) {
//   console.log(value);
// });

/*********** */

// network.forEach((value) => {
//   console.log(value);
// });

/********* */
// function printMe(item) {
//   console.log(item);
// }
// network.forEach(printMe);

/****************** */
// network.forEach((item, index, arr) => {
//   console.log(item, index, arr);
// });

const myCoding = [
  {
    language: "javaScript",
    languageFileName: "js",
  },
  {
    language: "python",
    languageFileName: "py",
  },
  {
    language: "Clanguage",
    languageFileName: "C",
  },
  {
    language: "javaLanguage",
    languageFileName: "java",
  },
];
// myCoding.forEach((item) => {
//   console.log(item.language);
// });

//********************* */

// const networks = ["lan", "man", "wan", "pan"];
// const store = networks.forEach((item) => {
//   // console.log(item);
//   return item;
// });

// console.log(store);

/********* */

// const myNums = [1, 2, 3, 4, 5, 6, 7, 8];
// const newNums = myNums.filter((num) => {
//   return num > 3;
// });
// console.log(newNums);

////////////////////////////////////////////////////
// const books = [
//   { bookName: "fundamentalOfComputer", price: 300, published: 2012 },
//   { bookName: "python", price: 200, published: 2014 },
//   { bookName: "java", price: 100, published: 2016 },
// ];
// const userBooks = books.filter((bk) => {
//   return bk.price <= 200;
// });
// console.log(userBooks);

/**********map***** */
// const myNumbers = [1, 2, 3, 4, 5, 6, 7, 8];
// const newNumbers = myNumbers.map((nums) => nums + 2);
// console.log(newNumbers);

//****** chaning  */
// const age = [20, 25, 30, 35];
// const updatedAge = age
//   .map((a) => a * 2)
//   .map((a) => a + 2)
//   .filter((a) => a >= 60);
// console.log(updatedAge);
