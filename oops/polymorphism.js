/**
 * Polymorphism: 
Concept: The ability of objects of different classes to respond to the same method call in different ways.

/------------------------------------------------
Real-world use: In a drawing application, a Shape class might have a draw() method, and Circle, Square, and Triangle classes (inheriting from Shape) would implement draw() differently to render their respective shapes.

 */

class Animal {
  makeSound() {
    console.log("genric animal Sound");
  }
}
class Dog extends Animal {
  makeSound() {
    console.log("Woof!");
  }
}

class cat extends Animal {
  makeSound() {
    console.log("myau");
  }
}

let animals = [new Dog(), new cat()];
console.log(animals.Dog);

/**
class Shape {
  draw() {
    console.log("Draw the picture in different types use shape");
  }
}
class Circle extends Shape {
  draw() {
    console.log("Drwa the picture in circle");
  }
}
class Triangle extends Shape {
  draw() {
    console.log("Draw the picture in triangle ");
  }
}

let shapes = [new Circle()];
console.log(shapes.Circle());
 */
