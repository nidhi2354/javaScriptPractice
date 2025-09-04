//*****The filter() method in JavaScript is a built-in Array method used to create a new array containing only the elements from the original array that satisfy a specified condition.

// question - find duplicate element in array
let arr = [1, 2, 4, 3, 3, 2, 1];
let findDuplicateElement = arr.filter(
  (ele, index, arr) => arr.indexOf(ele) !== index
);
console.log(findDuplicateElement);
