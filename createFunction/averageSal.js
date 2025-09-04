// console.log("Avg Salary by Dept:", averageSalaryByDepartment(employees));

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
// console.log(employees);
// for (i in employees) {
//   console.log(``);
//   // code block to be executed for each property
// }

function groupByDepartment(data) {
  return data.reduce((acc, emp) => {
    acc[emp.department] = acc[emp.department] || [];
    acc[emp.department].push(emp);
    return acc;
  }, {});
}
