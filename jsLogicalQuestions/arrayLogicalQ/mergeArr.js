// Merge two arrays [1, 2] and [3, 4] into a single array.
/*********************************************************** */

/* using concat()
The concat() method creates a new array by concatenating the provided array(s) to the array on which it is called.
*/

/*
// using spread(...)
The spread operator allows an iterable (like an array) to be expanded into individual elements. This can be used within array literal syntax to create a new array containing elements from multiple arrays.
*/

const array1 = [1, 2];
const array2 = [3, 4];
// const mergedArray = array1.concat(array2);
const mergedArray = [...array1, ...array2];
console.log(mergedArray);
