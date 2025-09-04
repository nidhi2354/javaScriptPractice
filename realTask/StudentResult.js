let students = [
  { name: "Nidhi", roll: 101, marks: 85 },
  { name: "Priya", roll: 102, marks: 42 },
  { name: "Ankita", roll: 103, marks: 74 },
  { name: "Rohan", roll: 104, marks: 35 },
  { name: "Anshika", roll: 101, marks: 85 },
];

/**pass student (marks >= 50) */
/** 
let passStudent = students.filter((s) => s.marks >= 50);
console.log(passStudent);
*/

/**only name with marks represent who are passed student */
/* 
let passStudent = students
  .filter((s) => s.marks >= 50)
  .map((s) => ({ name: s.name, marks: s.marks }));
console.log(passStudent);
*/

/* 
//******find fail student ****
let faieldStu = students.filter((s) => s.marks < 50);
console.log(faieldStu);
*/

/** */
//  find  Topper (highest marks)

/** 
 * find student which roll 102*
let findStu = students.filter((student) => student.roll === 102);

console.log(findStu);
 */

//find roll
/** 
let passedRolls = students
  .filter((student) => student.roll == 102)
  .map((student) => student.roll);
console.log(passedRolls);
 */

// only find two name
/*
let onlyFindName = students
  .filter((stu) => stu.name == "Ankita" || stu.name == "Rohan")
  .map((stu) => stu.name);
console.log(onlyFindName);
*/

/** 
let stu = students.forEach((i) => {
  let findname = students.filter(
    (f) => f.name == "Ankita" || f.name == "Rohan"
  );
});
*/

/************************************* 
let searchName1 = "Rohan";
let searchName2 = "Ankita";
let result = students
  .find(
    (student) => student.name === searchName1 && student.name === searchName2
  )
  .map((student) => student.roll);

console.log(result);
*/

/**
let selectedRolls = students
  .filter((student) => student.name === "Ankita" || student.name === "Rohan")
  .map((student) => student.roll);

console.log(selectedRolls);
 */
