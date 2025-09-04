/*
let a = 10;
let a = 20;
console.log(a);

error => SyntaxError: Identifier 'a' has already been declared 
Note =>  1) let cant't be redclare  but can be update value====
let a = 10;
a = "hello learner";
console.log(a);


2)  let has blocked scoped ===========
let a = 10;
function sum() {
  let a = 20;
  console.log(a);
}
sum();
console.log(a);
*/
//=======================================================================
/*
var a = 10;
var a = 20;
console.log(a);



Note => 1) var can be redeclare and update value
2) var globally scoped variable 
3)  var keyword not usees mostly


var a = 10;
function sum() {
  console.log(a);
}
sum();
console.log(a);


*/
//=================================================
/*
const a = 10;
const a = 20;
console.log(a);   
note => 1)  const can't be redeclare  & not update value


const a = 10;
a = 20;
console.log(a);
error => TypeError: Assignment to constant variable.


note => 2) const must be initialze
const a ;
console.log(a);
SyntaxError: Missing initializer in const declaration

not => 3) const keyword globally scoped
const a = "hello";
function sum() {
  console.log(a);
}
sum();
console.log(a);
*/
