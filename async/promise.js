/**
1. What is a Promise in JavaScript?
Answer:
A Promise is an object representing the eventual completion or failure of an asynchronous operation. It has three states:

Pending

Fulfilled

Rejected




2. What are .then(), .catch(), and .finally() in Promises?
.then(successCallback) → handles resolved value

.catch(errorCallback) → handles errors/rejections

.finally(callback) → runs always (after resolved or rejected)
 */

// Create a function that returns a Promise that resolves after 2 seconds

// function waitTwoSeconds() {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       resolve("Done waiting");
//     }, 2000);
//   });
// }

// waitTwoSeconds().then((msg) => console.log(msg));

//*********************************Promise************************/
// function checkUser(name) {
//   return new Promise((resolve, reject) => {
//     if (name == "nidhi") {
//       resolve("user allowed");
//     }
//     reject("user not allowed");
//   });
// }
// checkUser("rajnish")
//   .then((res) => console.log(res))
//   .catch((err) => console.log(err));

//-------------------------------------------
// function sendEmail(to) {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       if (to.includes("@")) {
//         resolve("send email suceesccfully");
//       }
//       reject("not send email");
//     }, 3000);
//   });
// }
// sendEmail("nisha@gmail.com")
//   .then((message) => {
//     console.log(message);
//   })
//   .catch((message) => {
//     console.log("message");
//   });

//=================================================\

// const promise = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     const success = Math.random() > 0.5;
//     if (success) {
//       resolve("operation complete");
//     }
//     reject("opeartion not complete");
//   });
// });
// promise
//   .then((message) => console.log(message))
//   .catch((message) => console.log(message));

//==========================================Promise chaning
const fs = require("fs").promises;
const promise1 = Promise.resolve;
