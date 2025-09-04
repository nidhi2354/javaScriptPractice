/*
Destructuring -
holds data together
- array, object



***Destructuring in JavaScript is an expression introduced in ES6 (ECMAScript 2015) that allows for the concise extraction of values from arrays or properties from objects into distinct variables. It simplifies the process of assigning parts of a data structure to new variables, leading to more readable and efficient code.

 */

/** 
 * 
 * array - order matter
let [a, b, c] = [1, 2, 3];
 console.log(c);


 const [a, b, c, d, e] = [1, 2, 3, [4, 5, 6]];
console.log(d[2]);

 */

/**
 *
 * object  - does't order matter
 *
 *
 * */
const obj = {
  name: "nidhi",
  age: 21,
  salary: 10000,

  address: {
    city: "Banglore",
    state: "Karnatak",
    country: "India",
  },
};

let {
  address: { country },
} = obj;
