// Sort the array [3, 1, 4, 2] in ascending order. without using sort()

//******************************************************************
// bubble sort => bubble sort repaetdely  steps throgh  a list compares  adjecent  elements  and swaps them  if they are the wrong order.

const myArray = [3, 1, 4, 2];
function bubbleSort(arr) {
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - 1 - i; j++) {
      if (arr[j] > arr[j + 1]) {
        let temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
      }
    }
  }
  return arr;
}
const sortedArray = bubbleSort(myArray);
console.log(sortedArray);
