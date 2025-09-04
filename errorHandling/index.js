/** 

console.log("  I am at  the first line");
try {
  let x = 5;
  console.log(x.toUpperCase());
} catch (err) {
  console.log("error has been handeled. please proceed");
}

console.log("i am at the last line");

*/

try {
  let result = 10 / 0;
} catch (error) {
  console.log("an error occured: ", error.message);
} finally {
  console.log("Cleanup operation performed");
}
