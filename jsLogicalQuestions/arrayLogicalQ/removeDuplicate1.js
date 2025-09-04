let arr1 = [1, 2, 2, 2, 3, 3, 4];
let unique = [];

arr1.forEach((item) => {
  if (!unique.includes(item)) {
    unique.push(item);
  }
});
console.log(unique);
