// let arr = [1, 3, 4, 3, 5, 5];
// let seen = {};
// let repeat = -1;

// for (let i = 0; i <= arr.length; i++) {
//   if (seen[arr[i]]) {
//     repeat = arr[i];
//     break;
//   } else {
//     seen[arr[i]] = true;
//   }
// }
// console.log(repeat);

/**************************************************** */
let arr = [1, 3, 2, 3];
function fun(arr) {
  for (let i = 0; i <= arr.length - 1; i++) {
    for (let j = 1; j <= arr.length - 1; j++) {
      if (arr[i] === arr[j]) {
        return arr[i];
      }
    }
  }
}
console.log(fun(arr));
