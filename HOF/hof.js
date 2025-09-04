/***

function calculator(operator, a, b) {
  return operator(a, b);
}
console.log(calculator((a, b) => a + b, 5, 6));




function calculateFoodBill(perObject) {
  if (perObject.age > 11) {
    console.log("you food is  RS 900");
  } else {
    console.log("You are small baby, so your bill is 300 only");
  }
}
calculateFoodBill({ name: "Nidhi", age: 99 });

 */

/** 
function getMeGreetFun() {
  return (message) => {
    console.log(`hello, ${message}`);
  };
}
getMeGreetFun()("How are you ?");

*/

// function compostion
const twice = (x) => x * 2;
const sqr = (x) => x * x;

const compose = (fin1, fn2) => (value) => fin1(fn2(value));

console.log(compose(sqr, twice)(2));
