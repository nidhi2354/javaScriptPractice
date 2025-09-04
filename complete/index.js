/**  ---clouuser function  example ------

function outer() {
  let name = "Nidhi"; // This is a local variable

  function inner() {
    console.log("Hello", name); // inner can access 'name'
  }
  return inner;
}

const greet = outer(); // outer() runs and returns inner function
greet(); // Output: Hello Nidhi

 */

/**  ----callback function ---------
function best(name, task) {
  console.log("hi", name);
  task();
}
function hw() {
  console.log("complete your homework");
}
best("nidhi", hw);
*/

// let arr = [1, 3, 4, 5, 6, 2];
// for (i = 0; i <= arr.length - 1; i++) {
//   console.log(arr[i]);
// }
//--------------------
// arr.forEach((i) => {
//   console.log(i);
// });
//--------------------
// for (let i in arr) {
//   console.log(i);
// }

//-----------------
// let obj = { name: "nidhi", branch: "CSE", subject: "JavaScript" };
// for (let i in obj) {
//   console.log(obj[i]);
// }
//--------------------------
// let x = ["a", "b", "c"];
// for (let i in x) {
//   console.log(i); // ?
// }
//----------------------
// let x = ["a", "b", "c"];
// for (let i of x) {
//   console.log(i); // ?
// }

//**********First class function ********* */
// function greet() {
//   return "Hello";
// }
// const sayhi = greet;

// function callfn(fn) {
//   console.log(fn());
// }
// callfn(sayhi);

// function printHello() {
//   return "Hello nidhi how are you";
// }
// const call = printHello;
// function callfn(fn) {
//   console.log(fn());
// }
// callfn(printHello);

//----------callback function -----------------
// function task(name, fn) {
//   console.log(`Hello how are you ${name}`);
//   fn();
// }
// function play() {
//   console.log("let's go start playing");
// }
// task("nidhi", play);

// let arr = [1, 2, 3, 4, 5];
// // console.log(arr.pop());
// console.log(arr.splice(1, 1, 9));
// console.log(arr);

// let arr = [1, 2, 3, 4];

//foreach loop----------------------
// let loop = arr.forEach((i, val) => {
//   console.log(val, i);
// });
// map -------------------------
// let double = arr.map((x) => x + 2);
// console.log(double);

//filter ------------------------
// let fil = arr.filter((x) => x >= 2);
// console.log(fil);

//reduce--------------------------
// let re = arr.reduce((acc, val) => acc + val);
// console.log(re);

//short -----------------------
// let students = [
//   { name: "Nidhi", marks: 85 },
//   { name: "Priya", marks: 42 },
//   { name: "Rohan", marks: 90 },
// ];
// students.sort((b, a) => b.marks - a.marks);
// console.log(students);

//  Sort by name (alphabetically):

// students.sort((a, b) => a.name.localeCompare(b.name));
// console.log(students);

//-----------------------------
// let student = {
//   name: "Nidhi",
//   roll: 101,
//   marks: 85,
// };

// for (let key in student) {
//   console.log(key, ":", student[key]);
// }
//-----------------------
// Object.keys(student).forEach((key) => {
//   console.log(key, ":", student[key]);
// });

//-------------------------
// console.log(Object.entries(student));

//--------------------Destructuring
// const { name, age, marks } = student;
// console.log(name);

/********
 *
 * Async And Await
 *
 *
 */

/** 
const myPromise = new Promise((resolve, reject) => {
  setTimeout(() => {
    const sucess = true;
    if (sucess) {
      resolve("Data successfully  fetched");
    } else {
      reject("Error: Failed ");
    }
  }, 2000);
});

myPromise
  .then((message) => {
    console.log("Success:", message);
  })
  .catch((error) => {
    console.log("Error:", error);
  })
  .finally(() => {
    console.log("Promise operation completed.");
  });
  */

/** 
//async & await
function fetchData() {
  return new Promise((resolve, reject) => {
    setTimeout(() => resolve("Data Received !"), 2000);
  });
}
async function getData() {
  console.log("Fetching ....");
  const result = await fetchData();
  console.log(result);
}
getData();
*/

//-----------------------------------------------------------------------
// setTimeout(() => {
//   console.log("this function is execute  after 3second");
// }, 3000);

// setInterval(() => {
//   console.log("I run every 1 second");
// }, 1000);

/*** 
function task() {
  console.log("this is my work");
  setTimeout(() => {
    console.log("delay 3 second then print line");
  }, 3000);
  setInterval(() => {
    console.log("every 2 second print this line");
  }, 2000);
}
task();
*/

//Callback
/**
function fetchData(callback) {
  setTimeout(() => {
    callback("Data Recived");
  }, 1000);
}
fetchData((msg) => {
  console.log(msg);
});
*/

//callbackHell
/** 
getData(function (a) {
  processData(a, function (b) {
    displayData(b, function (c) {
      console.log(c);
    });
  });
});
*/

//Array
let arr1 = [1, 2, 0, 4, 8, 5];
// console.log(arr1[0]);

//************************ */
// for (let i = 0; i <= arr1.length; i++) {
//   console.log(i);
// }

//******************* */
// arr1.forEach((i) => {
//   console.log(i);
// });

/******************** */
// for (let i of arr1) {
//   console.log(i);
// }

//******************** */
// for (let i in arr) {
//   console.log(i);
// }

//******Modifying arrays  */
// arr1.push(6);
// console.log(arr1);

// arr1.pop();
// console.log(arr1);

// arr1.shift();
// console.log(arr1);

// arr1.unshift(8, 9);
// console.log(arr1);

//splice---------------
// console.log(arr1);
// arr1.splice(2, 2);
// console.log(arr1);

//slice -------------------
// console.log(arr1);
// let a = arr1.slice(2, 4);
// console.log(a);

/** Higher-Order Methods */
// map() – Returns a new array
//-------------------------
// let newarr = arr.map((i) => i + 2);
// console.log(newarr);

//-------------------------
// let even = arr1.filter((n) => n % 2 == 0);
// console.log(even);

//---------------------------
//reduce() – Reduces to a single value
// let sum = arr1.reduce((acc, val) => acc + val);
// console.log(sum);

//-----------------------------
//find() – First element matching condition
// let res = arr1.find((i) => i > 2);
// console.log(res);

//---------------------------
// some() – At least one matches

// let hasEven = arr1.some((n) => n % 2 === 0);
// console.log(hasEven);

//-------------------------------
//every() – All must match
// let allPositive = arr1.every((n) => n > 0);
// console.log(allPositive);

/******* Sorting Arrays */
// arr1.sort();
// console.log(arr1);
// arr1.sort((a, b) => a - b);
// console.log(arr1);

//==========================
// let arr2 = [4, 1, 10];
// arr2.sort((a, b) => a - b);
// console.log(arr2);

//============================
//  Array Destructuring
// let [a, b, c] = [10, 20, 30];
// console.log(b);

//==========================
//  Spread (...) and Rest Operators
// ➤ Spread – Expands elements

// let arr2 = [1, 4, 5];
// let arr3 = [...arr2, 4, 5, 8];
// console.log(arr3);

// ➤ Rest – Collects remaining values
// let [x, ...rest] = [1, 2, 3];
// console.log(x); // 1
// console.log(rest); // [2, 3]

/*****************************Objects*************************************/

//********object literal or object(intitalizer)
// let student = {
//   name: "nidhi",
//   branch: "cse",
//   subject: "js",
//   id: 101,
//   task: function () {
//     console.log("complete your task");
//   },
//   clgName: "AGEI",
// };
// console.log(student);
// console.log(student.name);
// student.task();
// console.log(student["branch"]);

//*************using new object() */
// let student = new Object();
// student.name = "nidhi";
// student.marks = 40;
// student.subject = "javaScript";
// student.branch = "cse";
// console.log(student);
// console.log(student.marks);
// console.log(student["subject"]);

//***********object constructor function */

// function Book(title, author) {
//   this.title = title;
//   this.author = author;
//   this.displayInfo = function () {
//     console.log(`${this.title} by ${this.author}`);
//   };
// }
// const myBook = new Book("the great Gatsby", "F.Scott Fitzegralbd");
// console.log(myBook);
