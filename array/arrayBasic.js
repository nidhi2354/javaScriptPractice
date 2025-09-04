let bookCollection = [
  "computerNetwork",
  "webDevelopment",
  "SoftwareEngineering",
];
console.log(bookCollection);

//array method
// length
let bookCollectionLength = bookCollection.length;
//toString
let tostring = bookCollection.toString();
console.log(tostring);
// at()
let position = bookCollection.at(2);
console.log(position);
// join()
let join = bookCollection.join(" * ");
console.log(join);
// pop()
let popingElement = bookCollection.pop();
console.log(popingElement);
console.log(bookCollection);
//push()
let pushingElement = bookCollection.push("Java", "python");
console.log(pushingElement);
console.log(bookCollection);
//shift()
let shiftingElement = bookCollection.shift();
console.log(shiftingElement);
console.log(bookCollection);
//unshift()
let unshiftingElement = bookCollection.unshift("mongoDb", "PHP");
console.log(unshiftingElement);
console.log(bookCollection);

// changing elements
bookCollection[2] = "OperatingSystem";
bookCollection[bookCollection.length] = "Clanguage";
console.log(bookCollection);
// delete
delete bookCollection[0];
console.log(bookCollection);
//Merging array  ==== concat()
let GirlsEmployee = ["aradhya", "ankita", "anshika"];
let boysEmpoloyee = ["Ankit", "Anuj", "Abhinav"];
let companyEmployee = [GirlsEmployee.concat(boysEmpoloyee)];
console.log(companyEmployee);
//copyWithin()
// bookCollection.copyWithin(2, 0);
// console.log(bookCollection);

//flat()
//flatMap()
const myArr = [1, 2, 3, 4, 5, 6];
const newArr = myArr.flatMap((x) => [x, x * 10]);
console.log(newArr);

//splice()
bookCollection.splice(2, 0, "ComputerArchitecture", "GraphicDesinging");
console.log(bookCollection);

//slice()
console.log(bookCollection);
bookCollection.slice(1);
console.log(bookCollection);

// Array Search Method
let fruits = ["apple", "mango", "banana", "grapes"];
console.log(fruits);
let indexno = fruits.indexOf("apple");
console.log(indexno);
//Array find
const numbers = [4, 9, 16, 25, 29];
let first = numbers.find(myFunction);

function myFunction(value, index, array) {
  return value > 4;
}
console.log(first);
