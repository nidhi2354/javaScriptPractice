function task(name, callback) {
  console.log(name);
  setTimeout(() => {
    console.log("this is my first task");
  }, 3000);
  callback();
}
function callParameter() {
  console.log("this is callback statement");
}
task("nidhi", callParameter);
