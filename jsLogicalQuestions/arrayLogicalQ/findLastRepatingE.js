function reptingLastElem(arr) {
  for (let i = arr.length - 1; i >= 0; i--) {
    for (let j = arr[i] - 1; j >= 0; j--) {
      if (arr[i] == arr[j]) {
        return arr[i];
      }
    }
  }
}
const Arr = [1, 2, 3, 4, 5, 3, 6];
console.log("reptingLastElem", reptingLastElem(Arr));
