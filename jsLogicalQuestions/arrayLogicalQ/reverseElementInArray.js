// Reverse the order of elements in the array ['a', 'b', 'c']. without reverse()

let arr = ["a", "b", "c"];
let reverseArr = [];
for (let i = arr.length - 1; i >= 0; i--) {
  reverseArr.push(arr[i]);
}
console.log(reverseArr);

// reverse string without reverse()
let str = "nidhi";
let rev = "";
for (let i = str.length - 1; i >= 0; i--) {
  rev += str[i];
}
console.log(rev);
