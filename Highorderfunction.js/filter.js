// filter creates a new array containing values that pass a condition
let numbers = [12, 7, 20, 4, 16, 9];

let evenNumbers = numbers.filter((number) => number % 2 === 0);
console.log("Even numbers:", evenNumbers);

let greaterThanTen = numbers.filter((number) => number > 10);
console.log("Numbers greater than 10:", greaterThanTen);

let students = [
    { name: "Aarav", marks: 82 },
    { name: "Meera", marks: 91 },
    { name: "Karan", marks: 76 },
    { name: "Zoya", marks: 88 }
];

let toppers = students.filter((student) => student.marks >= 85);
console.log("Toppers:", toppers);

let passedNames = students
    .filter((student) => student.marks >= 80)
    .map((student) => student.name);

console.log("Passed students:", passedNames);
