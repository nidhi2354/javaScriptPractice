const employees = [
  {
    name: "Rudra Shukla",
    department: "Engineering",
    salary: 50000,
    city: "Kanpur",
  },
  {
    name: "Anjali Sharma",
    department: "Marketing",
    salary: 42000,
    city: "Delhi",
  },
  {
    name: "Shyam Verma",
    department: "Engineering",
    salary: 60000,
    city: "Kanpur",
  },

  { name: "Raghav Singh", department: "HR", salary: 38000, city: "Lucknow" },

  {
    name: "Anamika Das",
    department: "Engineering",
    salary: 45000,
    city: "Delhi",
  },

  {
    name: "Karan Awasthi",
    department: "HR",
    salary: 39000,
    city: "Kanpur",
  },
];
// console.log(employees[1].salary);
employees.forEach((q) => {
  let s = q.salary;
  console.log();
});

// console.log("Grouped by Department:", groupByDepartment(employees));
/*function groupedEmpolyeeDepartement() {
  const grouped = {};
  employees.forEach((emp) => {
    const department = emp.department;

    if (!grouped[department]) {
      grouped[department] = [];
    }
  });

  return grouped;
}
let grouped = groupedEmpolyeeDepartement();
console.log(grouped);
*/

function groupByDepartment(data) {
  return data.reduce((acc, emp) => {
    acc[emp.department] = acc[emp.department] || [];
    acc[emp.department].push(emp);
    return acc;
  }, {});
}
console.log(groupByDepartment(employees));

// console.log("Grouped by Department:", groupByDepartment(employees));
// console.log("Avg Salary by Dept:", averageSalaryByDepartment(employees));
// console.log("Names with ≥2 'a':", filterByAInName(employees));
// console.log("Sorted by Surname:", sortByLastName(employees).map(e => e.name));
// console.log("Kanpur Last Name UPPER:", kanpurLastNameUppercase(employees));
// console.log("City Summary:", citySummary(employees));

// const salaries = [50000, 65000, 48000, 72000, 55000];
// const minSalary = Math.max(salaries);
// console.log(minSalary); // Output: 48000

let sal = [50, 200, 100, 400, 300];
let minSal = sal[0];
// console.log(sal.length);
for (let i = 0; i <= sal.length - 1; i++) {
  // console.log(sal[i]);
  if (sal[i] <= minSal) {
    minSal = sal[i];
  }
}
// console.log(minSal);
