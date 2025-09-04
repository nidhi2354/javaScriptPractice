/**
 *Abstraction:
This focuses on showing only essential features of an object while hiding complex implementation details. In JavaScript, this can be achieved through well-defined interfaces (methods) that interact with the hidden internal logic.

//or

*Abstraction is showing only what is necessary and hiding the complexity.




/------hiding implemention details

/-----------------------------------------
how to achieve abstraction
function and classes
modules
private Members

 */

class Cars {
  constructor(name, model) {
    this.name = name;
    this.model = model;
  }
  startEngine() {}
}
