/** 
Classes:
Concept: A blueprint for creating objects. Introduced in ES6, they provide a more structured way to define objects.

/---------------------------------------------------------
Real-world use: In a social media app, a User class can define properties like username, email, and methods like postStatus(), followUser().
*/

class Cars {
  constructor(name, brand) {
    this.name = name;
    this.brand = brand;
    this.task = function () {
      console.log("complete your cars designing part");
    };
  }
  speed() {
    console.log("this is vary fast running");
  }
}
let myCar = new Cars("adi", "civix");
console.log(myCar);
console.log(myCar.name);
myCar.speed();
myCar.task();
