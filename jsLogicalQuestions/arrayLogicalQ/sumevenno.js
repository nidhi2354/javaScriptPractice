// sum even no

let arr = [1, 2, 3, 4, 5, 6];
function sumEvenNo() {
  let sum = 0;
  for (let i = 0; i <= arr.length; i++) {
    if (arr[i] % 2 == 0) {
      sum += arr[i];
    }
  }
  return sum;
}
console.log(sumEvenNo(arr));

// ----The filter() method is a built-in array method in JavaScript that creates a new array with all elements that pass the test implemented by the provided function.

//Filter out all odd numbers from the array [1, 2, 3, 4, 5, 6].
const arr1 = [1, 2, 3, 4, 5, 6];
let sum = 0;
const newarr1 = arr1.filter((i) => i % 2 != 0);
console.log(newarr1);
