/**   guessingGame
 *
 * user enter a max number and then tries to guess a random generated number between 1 to max
 *
 */

const max = prompt("enter max number");
const randomNo = Math.floor(Math.random() * max) + 1;
let guess = prompt("enter guess no");
while (true) {
  if (guess == "quit") {
    console.log("quit the user from game");
  }
  if (guess == random) {
    console.log("Congurlation! You are guess correct no ", random);
    break;
  } else if (guess <= number) {
    guess = prompt("hint : your guess no was very small. Please try again");
  } else {
    guess = prompt("hint : your guess no was very large. Please try again");
  }
}
//***********Math Object ***** */
/**1) Math.abs() =>  get absolute value
 * 2)Math.pow(a,b) => get power
 * 3)Math.floor() => roundof value
 * 4)Math.ceil() => larger integer value pr roundof
 * 5)Math.random() => generate new  some value
 */

let step1 = Math.random();
let step2 = step1 * 10;
// console.log(step2);
// console.log(Math.floor(step2));
// console.log(Math.ceil(step2));

// console.log(Math.abs(-5));
// console.log(Math.floor(8.8));
// console.log(Math.ceil(8.8));
// console.log(Math.pow(2, 4));

let mathfun = Math.random() * 10;
let floorVal = Math.floor(Math.random() * 10);
// console.log(floorVal);

//****Random integer 1 to 6 */
let random = Math.floor(Math.random() * 6) + 1;
// console.log(random);
