let userDetails = ["name", "email", "address"];
// console.log(userDetails);
// console.log(userDetails.length);
let positionFind = userDetails.indexOf("address");
//console.log(positionFind);
let findLastIndex = userDetails.lastIndexOf("email");
// console.log(findLastIndex);
let includeDetails = userDetails.includes("name");
// console.log(includeDetails);

let gadgets = ["laptop", "phone", "bluetooth", "ipad", "cable", "mouse"];
// let x = gadgets.slice(-1);
// console.log(x);

// console.log(gadgets);
// let spliceMethod = gadgets.splice(3);
// console.log(spliceMethod);
// console.log(gadgets);

//======= Sort method
// let sortMethod = gadgets.sort();
// console.log(sortMethod);

let stateChange = gadgets.splice(0, 2, "netork", "modem");
console.log(stateChange);
console.log(gadgets.reverse());
