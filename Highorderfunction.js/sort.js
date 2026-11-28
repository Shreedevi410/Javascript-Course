// sort changes the original array, so spread syntax is used to keep the original
let numbers = [42, 7, 19, 3, 25];

let ascending = [...numbers].sort((first, second) => first - second);
console.log("Ascending:", ascending);

let descending = [...numbers].sort((first, second) => second - first);
console.log("Descending:", descending);

let students = [
    { name: "Aarav", marks: 82 },
    { name: "Meera", marks: 91 },
    { name: "Karan", marks: 76 }
];

let topFirst = [...students].sort((first, second) => second.marks - first.marks);
console.log("Students by marks:", topFirst);

let alphabetical = [...students].sort((first, second) =>
    first.name.localeCompare(second.name)
);
console.log("Students alphabetically:", alphabetical);
