/*

  primitive  dataTypes      
 *** nn ss  bb u ****
 n - number
 n - null
 s - string 
 s - symbol
 b - boolean
 b - bigint
 u - undefined




const a = 122;
let b = null;
let c = "Nidhi";
let d = true;
let e = BigInt(555) + BigInt(2);
let f = undefined;
console.log(a, b, c, d, e, f);
console.log(typeof a);


*/

/**
 *
 * nonPrimitive  dataType
 *
 * Objects
 * 
 * let userInfo = {
  name: "Nidhi",
  branch: "computer science Engineering",
  age: 22,
  subject: "javaScript",
};
console.log(userInfo);
 *
 */

/**  Practice Question
 *
 * 1) create a variable of type string and try to add a number to it
 * let a = "hello";
   let b = 1;
   let c = a + b;
   console.log(c);
   console.log(typeof c);

2)  use type of operator  to find the datatType  of the string in the last  question
 */
let a = "hello";
let b = 1;
console.log(a + b);
console.log(typeof (a + b));
