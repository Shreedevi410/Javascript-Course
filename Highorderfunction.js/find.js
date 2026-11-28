// find returns the first array element that passes a condition
let marks = [62, 78, 91, 84, 95];

let firstTopper = marks.find((mark) => mark >= 90);
console.log("First mark above or equal to 90:", firstTopper);

let students = [
    { name: "Aarav", marks: 82 },
    { name: "Meera", marks: 91 },
    { name: "Karan", marks: 76 }
];

let meera = students.find((student) => student.name === "Meera");
console.log("Student found:", meera);

let hasTopper = marks.some((mark) => mark >= 95);
console.log("Has a mark above or equal to 95:", hasTopper);

let allPassed = marks.every((mark) => mark >= 60);
console.log("Did every student pass:", allPassed);
