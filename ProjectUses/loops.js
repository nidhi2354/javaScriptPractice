//  for loop - Iterating over arrays, objects, or running a loop with a known number of steps.
// 📦 Example: Loop through API response (array of users)

/** 
const users = [
  { name: "Nidhi", active: true },
  { name: "Ravi", active: false },
  { name: "Priya", active: true },
];

for (let i = 0; i < users.length; i++) {
  if (users[i].active) {
    console.log(users[i].name);
  }
}

*/

/******************************************************* */
//  while Loop — When You Don’t Know How Long
// ✅ Best for: Looping until a condition is met (unknown length).
// 📦 Example: Keep asking user to login until correct password

/** 
let isAuthenticated = false;

while (!isAuthenticated) {
  // In real project, this could be from user input or DB check
  const enteredPassword = "admin"; // from req.body
  const actualPassword = "admin";

  if (enteredPassword === actualPassword) {
    isAuthenticated = true;
    console.log("Login successful");
  } else {
    console.log("Try again");
  }
}
  */

//**************************************************** */
// do...while Loop — Run At Least Once
// ✅ Best for: When the logic must run at least once before checking the condition.
// 📦 Example: Ask user to accept terms (runs at least once)

/** 
let accepted = false;
do {
  console.log("Please accept terms and conditions.");
  // simulate user accepting
  accepted = true;
} while (!accepted);
*/

/********************************* */
// Use: Perform side-effects like logging, saving to DB, sending emails

const users = ["Nidhi", "Amit", "Sara"];
users.forEach((user) => {
  console.log("Welcome", user);
});
// 🟢 Does not return anything
// 🟢 Used in: Loops where you just do something for each item (send email, save, log, etc.)

/********************************* */
// map()
// ✅ Use: Transform each item and return a new array
//  Returns a new array
// 🟢 Doesn’t change original array
/**
const prices = [100, 200, 300];
const withGST = prices.map(price => price * 1.18); // Add 18% GST
console.log(withGST); // [118, 236, 354]

*/

/******************************************* */
// filter()
// ✅ Use: Select items based on condition — returns a subset
//  Returns a new filtered array
// 🟢 Used to filter by status, role, value, etc.

/** 
const users = [
  { name: "Nidhi", active: true },
  { name: "Ravi", active: false }
];

const activeUsers = users.filter(user => user.active);
console.log(activeUsers); // Only Nidhi

*/

/******************************************** */
// reduce()
// ✅ Use: Reduce array to single value (sum, object, grouped result)

const cart = [100, 250, 50];
const total = cart.reduce((acc, curr) => acc + curr, 0);
console.log(total); // 400

// 🟢 Very powerful — can build totals, counters, custom objects
// ✅ Used in real projects:

// Calculate total cart price
// Create object counts (e.g., how many times a product was sold)
// Group data (e.g., students by grade)
