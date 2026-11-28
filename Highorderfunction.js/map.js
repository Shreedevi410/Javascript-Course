// map creates a new array by applying a function to every element
let numbers = [1, 2, 3, 4, 5];

let squares = numbers.map((number) => number * number);
console.log("Squares:", squares);

let products = numbers.map((number) => number * 10);
console.log("Multiplied by 10:", products);

let students = [
    { name: "Aarav", marks: 82 },
    { name: "Meera", marks: 91 },
    { name: "Karan", marks: 76 }
];

let names = students.map((student) => student.name);
console.log("Student names:", names);

let results = students.map((student) => {
    return `${student.name}: ${student.marks >= 85 ? "Pass" : "Revise"}`;
});

console.log("Results:", results);
