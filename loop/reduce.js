const arr = [1, 2, 3];
// const newArr = arr.reduce(function (acc, currval) {
//   console.log(`acc:${acc}, crrrval: ${currval}`);
//   return acc + currval;
// }, 0);
// console.log(newArr);

/********** */
// const newArr = arr.reduce((acc, curr) => acc + curr, 0);
// console.log(newArr);

/************ */

const obj = [
  {
    courseName: "javaScript",
    price: "2999",
  },
  {
    courseName: "python",
    price: "999",
  },
  {
    courseName: "dataScience",
    price: "12999",
  },
  {
    courseName: "cloudComputing",
    price: "8999",
  },
];
const newObj = obj.reduce((acc, item) => item.price + acc, 0);
console.log(newObj);
