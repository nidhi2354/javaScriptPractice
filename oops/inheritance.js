/** 
 Inheritance:
Concept: Allows a new class (child class) to inherit properties and methods from an existing class (parent class), promoting code reuse.

/------------------------------------
The extends keyword is used to establish a parent-child relationship between classes.

/-----------------------------------------
The super keyword serves two primary purposes within a child class
* Calling the Parent Constructor
* Accessing Parent Methods

/-----------------------------------------
Real-world use: In a game, a Player class might inherit from a Character class, adding specific player abilities.
*/

class Cars {
  constructor(name, colour, price) {
    this.name = name;
    this.colour = colour;
    this.price = price;
    this.quality = function () {
      console.log(" $(name) is is a very good quality");
    };
  }
  speed() {
    console.log("this is vary fast running car");
  }
}
// let myCar = new Cars("Audi", "black", 2500000);
// console.log(myCar);
// myCar.speed();
// myCar.quality();

class ElectricalCars extends Cars {
  constructor(features, colour, price) {
    super(features, colour, price);
    super.speed();
  }
  charge() {
    console.log(" this is charging complete by electric");
  }
}
let myElectricalCars = new ElectricalCars("veryFast", "black", "3Lakh");
console.log("myElectricalCars", myElectricalCars);
myElectricalCars.charge();
myElectricalCars.speed();
