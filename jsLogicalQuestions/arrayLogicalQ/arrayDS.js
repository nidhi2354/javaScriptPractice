// Given  an array  of size 'N' find the largest element in the array

/** 
let arr1 = [1, 2, 3, 4, 5];
let n = arr1.length;
let largest = arr1[0];
for (let i = 0; i < n; i++) {
  if (arr1[i] > largest) {
    largest = arr1[i];
  }
}
console.log(largest);
*/

//Reverse an array without using reverse() method
/** 
let arr = [1, 2, 3, 4];
let rev = [];
for (let i = arr.length - 1; i >= 0; i--) {
  rev.push(arr[i]);
}
console.log(rev);
*/

// find unique
/** 
let arr = [1, 2, 2, 3, 4, 4];
let unique = [...new Set(arr)];
console.log(unique);
*/

//find max and min element in array
/** 
let arr = [10, 20, 5, 7];
let max = arr[0];
let min = arr[0];
for (let i = 1; i < arr.length; i++) {
  if (arr[i] > max) {
    max = arr[i];
  }

  if (arr[i] < min) {
    min = arr[i];
  }
}
console.log("mixmum:", max);
console.log("minimum: ", min);
*/

// sum of all elements in array
/** 
let arr = [1, 2, 3, 4, 5];
let sum = arr.reduce((acc, val) => acc + val, 0);
console.log(sum);
*/

// 1. Simple / Homogeneous Array
// Array with same type of values.
// let numbers = [1, 2, 3, 4, 5];
// let fruits = ["apple", "banana", "mango"];
// console.log(fruits);

//for loop
/** 
for (let i = 0; i <= fruits.length - 1; i++) {
  console.log(fruits[i]);
}
  */

//for in loop
/** 
for (let i in fruits) {
  console.log(fruits[i]);
}
*/

//foreach loop
/** 
fruits.forEach((i) => {
  console.log(i);
});
*/

/** 
let nums = [1, 2, 3];
let doubled = nums.map((n) => n * 2); // [2, 4, 6]
*/

//check if array is palindrome
/** 
function isPalindrome(arr) {
  for (let i = 0; i < arr.length / 2; i++) {
    if (arr[i] !== arr[arr.length - 1 - i]) return false;
  }
  return true;
}

console.log(isPalindrome([1, 2, 3, 2, 1]));
*/

// 5. Count Frequency of Each Element
/** 
let arr = [1, 2, 2, 3, 1, 4];
let freq = {};
for (let i of arr) {
  freq[i] = (freq[i] || 0) + 1;
}
console.log(freq);
*/

/*************************************
 *  Flatten array ka matlab hota hai kisi nested array ko ek hi level ki seedhi array me convert karna
 */

// flatten a nested array
// let arr = [1, [2, [3, 4]]];
// let flat = arr.flat(Infinity);
// console.log(flat);

/**find sum of all elements */
/** 
let arr = [1, 2, 3, 4, 5];
let sum = arr.reduce((acc, val) => acc + val, 0);
console.log(sum);
*/

// 8. Merge Two Arrays Without Duplicates
// ****iska matlab hota hai a aur b ke sabhi elements ko ek hi array me daal do.
//  use Set to remove duplicates

/** 
let a = [1, 2, 3];
let b = [3, 4, 5];

let merged = [...new Set([...a, ...b])];
console.log(merged); // [1, 2, 3, 4, 5]
*/

//  9. Find Second Largest Number
/** 
let arr = [10, 5, 20, 8, 15];
let unique = [...new Set(arr)].sort((a, b) => b - a);
console.log(unique[1]); // 15
*/

// 10. Find Missing Number in Sequence
let arr = [1, 2, 3, 5]; // 4 is missing
let n = arr.length + 1;
let expectedSum = (n * (n + 1)) / 2;
let actualSum = arr.reduce((a, b) => a + b, 0);

console.log(expectedSum - actualSum); // 4
