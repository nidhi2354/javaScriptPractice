/**
 * function scope====
 variable defined inside a function are not accessible from outside the function
 */
// let sum = 30;
// function calSum(a, b) {
//   let sum = a + b;
//   // console.log(sum);
// }
// calSum(2, 3);
// console.log(sum);

let a = 10;
function sum() {
  // let a = 20;
  console.log(a);
}
sum();
console.log(a);
