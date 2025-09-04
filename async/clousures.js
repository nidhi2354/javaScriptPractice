/**
 * closure --
 *a closure is the combination of a function and the lexical environment within which that function was declared. This means that a closure allows an inner function to access variables from its outer (enclosing) function's scope, even after the outer function has finished executing. 
 *
 */

// function fn() {
//   let name = "nidhi";
//   console.log(name);
// }
// fn();
// console.log(name);

function outerFun() {
  let outerVar = "I am from  outer fn";
  function innerFn() {
    console.log(outerVar);
  }
  return innerFn;
}
const fn = outerFun();
// fn();

/***
 * used for the encapsulation
 */

function customerCounter() {
  let count = 0;
  return function () {
    count++;
    console.log("New customer count is ", count);
  };
}

let counter = customerCounter();
counter();
counter();
counter();
counter();
