async function printHelloAfterWait() {
  // await is always appled  to promise

  let result1 = await new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("hello Students1");
    }, 5000);
  });
  console.log(result1);
  let result = await new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("hello Students2");
    }, 3000);
  });
  console.log(result);
}

printHelloAfterWait();
