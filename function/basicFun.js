// cretate fun
function todo() {
  console.log("hello to do complete task");
}
//todo();

//  add two no of fun
function calc(a, b) {
  console.log(a + b);
  console.log(a - b);
  console.log(a * b);
  console.log(a / b);
  console.log(a % b);
}
//calc(50, 10);

//Anonymous function (without name)
let anonymousFun = function (x, y) {
  return x + y;
};
let sum = anonymousFun(30, 20);
// console.log(sum);

//========Function Constructor()
const ConstructorFun = new Function("a", "b", "return a * b");
let x = ConstructorFun(4, 3);
// console.log(x);

const sumFun = new Function("a", "b", "return a  + b");
let y = sumFun(4, 3);
// console.log(y);

//convert fahrenhit to celsius
function toFahrenhit(fahrenhit) {
  return (5 / 9) * (fahrenhit - 32);
}
let value = toFahrenhit(77);
// console.log(value);
