/**. Objects:
Concept: An object is a collection of related data (properties) and functions (methods).

/---------------------------------------------------------------
Real-world use: In a e-commerce project, a product object can hold properties like name, price, description, and methods like addToCart().
*/

/**student object 
 * 
let Students = {
  name: "Nidhi",
  branch: "computerScienceEngineering",
  Subject: "JavaScript",
  task: function () {
    console.log("complete your task");
  },
  project: function () {
    console.log("Submit your project  ");
  },
};
console.log("Students", Students);
console.log("Students.name", Students.name);
console.log("Students.project", Students.project);
console.log("Students.Subject", Students.Subject);

 */

let carts = {
  name: "Books",
  price: 200,
  Description: "this book is very helpful in my future",
  read: function () {
    console.log("this is dataSturcture  and algorithm books");
  },
};
console.log("carts", carts);
console.log("carts.name", carts.name);
console.log("carts.Description", carts.Description);
carts.read();
