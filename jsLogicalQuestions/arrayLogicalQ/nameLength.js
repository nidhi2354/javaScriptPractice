// Create a new array containing only the names longer than 5 characters from ['Alice', 'Bob', 'Charlie', 'David'].

let str = ["Alice", "Bob", "Charlie", "David"];
let newStr = str.filter((i) => i.length === 5);
// console.log(newStr);

// or

let str1 = ["Alice", "Bob", "Charlie", "David"];
let newStr1 = str1.forEach((i) => {
  if (i.length === 5) {
    console.log(i);
  }
});
