// loop using iteration
for (i = 1; i <= 20; i = i + 3) {
  // console.log(i);
}

for (let i = 10; 1 <= i; i = i - 2) {
  // console.log(i);
}

// Print all even no 2 to 10
for (let i = 2; i <= 10; i = i + 2) {
  // console.log(i);
}

// Print all odd no  1 to 10
for (let i = 1; i <= 10; i = i + 2) {
  // console.log(i);
}

// infininte loop very bad  result  give

//print the multiplication table of 5
for (let i = 6; i <= 60; i = i + 6) {
  // console.log(i);
}

// user input from table print
let n = 10;
for (let i = n; i <= n * 10; i = i + n) {
  // console.log(i);
}

//nested loop
for (let i = 1; i <= 5; i++) {
  // console.log(`looping counting time ${i}`);
  for (let j = 1; j <= 5; j++) {
    // console.log(j);
  }
}

// while loop
let p = 1;
while (p <= 20) {
  if (p == 10) {
    break;
  }
  // console.log(p);
  p++;
}

//loops with array
// let product = ["earphone", "phone", "laptop", "bluettoth"];
// for (let i = 0; i <= product.length - 1; i++) {
//   console.log(i, product[i]);
// }

let fruits = ["apple", "banana", "mango", "pineapple"];
for (let i = 0; i <= fruits.length; i++) {
  // console.log(i, fruits[i]);
}

// nested loop with array
let network = [
  ["MAN", "LAN", "WAN"],
  ["PhysicalLayer", "TransportLayer", "NetworkLayer"],
];
for (let i = 0; i <= network.length - 1; i++) {
  console.log(`List of #${i}`);
  for (let j = 0; j <= network[i].length - 1; j++) {
    console.log(network[i][j]);
  }
}
