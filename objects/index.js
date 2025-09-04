//object can singleton
// object can literals

//create objects
const person = {
  name: "Nidhi",
  branch: "ComputerScienceEngineering",
  age: 21,
  subject: ["computerNetwork", "softwareEngineering"],
};
// console.log(person.subject);

// create post or thread
const post = {
  userName: "@nidhi",
  content: "this is #post",
  likes: 50,
  repost: 1,
  tags: ["@nidhi", "@softfix", "@LIT"],
};
// console.log(post);

//get value from objets
// let getVal = post["content"];
let getVal = post.content;
// console.log(getVal);

//**********Add, update,delete */
//update value
post.content = "this is insta #post";
//add new item
post.newPost = "this is new post";
//delete properties
delete post.repost;
// console.log(post);

let obj = {
  1: "d",
  null: "a",
  true: "b",
  undefined: "c",
};
// console.log(obj[1]);

//*********************object create,object value access or get,object of update properties,add newProperties  in object

//object of objects
/* storing information of multiple student*/
const classInfo = {
  Nidhi: {
    grade: "A+",
    city: "Lucknow",
  },
  Aman: {
    grade: "B",
    city: "Delhi",
  },
  Preta: {
    grade: "C",
    city: "Deoria",
  },
  Brijesh: {
    grade: "D",
    city: "Deoria",
  },
};
// console.log(classInfo.Aman.city);
classInfo.Nidhi.city = "Bangluru";
// console.log(classInfo);

// //*******array of objects */
// storing of multiple student
const studentInfo = [
  {
    name: "Nidhi",
    grade: "A+",
    city: "Deoriya",
  },
  {
    name: "Brijesh",
    grade: "B+",
    city: "Basti",
  },
  {
    name: "Nisha",
    grade: "A+",
    city: "GKP",
  },
];
// console.log(studentInfo[1]);
// console.log(studentInfo[1].city);
studentInfo[1].city = "Haderabad";
// console.log(studentInfo[1]);
studentInfo[1].gender = "male";
// console.log(studentInfo[1]);

const mySym = Symbol("key1");

const JsUser = {
  name: "nidhi",
  age: 21,
  [mySym]: "myKey",
  location: "Deoria",
  email: "nidhi@gmail.com",
};
// console.log(JsUser.name);
// console.log(typeof JsUser[mySym]);

JsUser.greeting = function () {
  console.log(`hello js user ${JsUser.name}`);
  console.log(`hello js user ${this.email}`);
};
// console.log(JsUser.greeting());

// find keys and values
// ***********************************************************
// console.log(JsUser);
// console.log(Object.keys(JsUser));
// console.log(Object.values(JsUser));
// console.log(Object.entries(JsUser));

// console.log(JsUser.hasOwnProperty("name"));

//============================

// const tinderUser = new Object()  --this is singleton object

// const tinderUser = {} ---- this is non  singleton object
// console.log(tinderUser)

//*************************Nesting object access */

let regUser = {
  fullName: {
    userFullName: {
      firstName: "Nidhi",
      sastName: "singh",
    },
  },
};
// console.log(regUser.fullName.userFullName.firstName);

const obj1 = { 1: "a", 2: "b" };
const obj2 = { 3: "c", 4: "d" };
// const obj3 = Object.assign({}, obj1, obj2);
const obj3 = { ...obj1, ...obj2 };
// console.log(obj3);

const course = {
  courseName: "javaScript",
  price: "999",
  courseInstructor: "Nidhi",
};
// console.log(course.price);
const { courseInstructor, courseName } = course;
// console.log(courseInstructor, courseName);

//============================================================//
const data = {
  a: 10,
  b: {
    b1: 20,
    b2: {
      b21: 30,
      b22: "not a number",
    },
  },
  c: [1, 2, { c1: 3 }],
  d: "ignore me",
  e: 10,
};

// console.log(data);

let sum = 0;

function findSum(value) {
  if (typeof value === "number") {
    sum += value;
  } else if (Array.isArray(value)) {
    for (let item of value) {
      findSum(item);
    }
  } else if (typeof value === "object" && value !== null) {
    for (let key in value) {
      findSum(value[key]);
    }
  }
}

findSum(data);

// console.log("Total Sum:", sum); // Output: Total Sum: 76
