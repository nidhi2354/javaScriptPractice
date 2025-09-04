/** 
console.log("hello first line");
function helloPrint() {
  console.log("hello second line");
}
helloPrint();
console.log("third line");
*/

/** 
console.log("hello first line");
setTimeout(() => {
  console.log("hello using setTimeout function ");
}, 3000);
console.log("hello second line");

*/

/** 
console.log("1");

setTimeout(() => {
  console.log("2");
}, 1000);

setTimeout(() => {
  console.log("3");
}, 0);

console.log("4");

*/

function printWithDelay() {
  for (let i = 1; i <= 5; i++) {
    setTimeout(() => {
      console.log(i);
    }, i * 1000);
  }
}

printWithDelay();
