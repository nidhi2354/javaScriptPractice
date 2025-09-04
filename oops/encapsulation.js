/**
 *Concept: Bundling data (properties) and methods that operate on the data within a single unit (object/class), and restricting direct access to some internal components. In JavaScript, this is often achieved through conventions (e.g., using _ for "private" properties) or closures.

 /----------------------------------
 Real-world use: In a banking system, an Account object might encapsulate the balance and provide methods like deposit() and withdraw() to manage it, preventing direct manipulation of the balance.

 /-------------------------------------
 Why Use Encapsulation?
To protect object data from outside modification.
To make code more maintainable, secure, and modular.


/--------------------------------------
Bundling Data and Behavior:
Data Hiding and Access Control
Providing a Public Interface:
Improved Maintainability and Security:

/---------------------------------------------
How encapsulation is achieved in JavaScript:
Closures:
Closures are a powerful mechanism to create private variables and methods within functions, as variables declared inside a function are not accessible from outside that function.


ES6 Classes with Private Fields:
Modern JavaScript (ES2022 and later) introduces private class fields using the # prefix, providing a more explicit way to declare private properties and methods within classes.

 */

function Students(name, marks) {
  let _name = name;
  let _marks = marks;

  return {
    getname: function () {
      return _name;
    },

    getMarks: function () {
      return _marks;
    },

    setMarks: function (newMarks) {
      if (newMarks >= 0 && newMarks < 100) {
        _marks = newMarks;
      } else {
        console.log("Inavlid marks ");
      }
    },
  };
}

const Student = Students("nidhi", 92);
console.log(Student);
console.log(Student.getname());
console.log(Student.getMarks());
Student.setMarks(-20);
console.log(Student.getMarks());
