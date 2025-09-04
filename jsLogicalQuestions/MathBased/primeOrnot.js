/**prime no=>  divide only one and self */
//check the no prime or not bruteForce approach
/** 
for (let i = 1; i <= 5; i++) {
  let count = 0;
  for (let j = 0; j <= i; j++) {
    if (i % j == 0) {
      count++;
    }
  }
  if (count == 2) {
    console.log("prime", i);
  } else {
    console.log("notPrime", i);
  }
}
*/

//optimal solution
/** 
for (let i = 6; i <= 24; i++) {
  count = 0;
  for (let div = 2; div * div <= i; div++) {
    if (i % div == 0) {
      count++;
      break;
    }
  }
  if (count == 0) {
    console.log("primeNo", i);
  }
  else {
    console.log("notPrimeNo", i);
  }
}
*/

//all prime no between range
for (let i = 6; i <= 24; i++) {
  count = 0;
  for (let div = 2; div * div <= i; div++) {
    if (i % div == 0) {
      count++;
      break;
    }
  }
  if (count == 0) {
    console.log("primeNo", i);
  }
}
