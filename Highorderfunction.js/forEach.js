//square of each number
let number = [3,4,6,7];

number.forEach((num) =>{
    console.log(num * num);//num ** 2
})

//2 method
let calsquare = (num) =>{
    console.log(num * num);
}

number.forEach(calsquare);

//filterout students with above 90

let marks = [78,98,87,86,92,95];

let output = marks.filter((val)=>{
    return val > 90;
})

console.log(output);
//take input as n from user and print 1 to n

let n = prompt("Enter Number");
let arr = [];
for(let i=1;i<=n;i++){
    arr[i-1]=i;
}

console.log(arr);

const sum = arr.reduce(( prev,cur)=>{
    return prev + cur;
}
)

console.log(sum);

const product = arr.reduce(( prev,cur)=>{
    return prev * cur;
}
)

console.log(product);

// map example
let doubled = number.map((num) => num * 2);
console.log("Doubled numbers:", doubled);

// find example
let firstAbove90 = marks.find((mark) => mark > 90);
console.log("First mark above 90:", firstAbove90);

// some example
let hasHighScore = marks.some((mark) => mark >= 95);
console.log("Has score 95 or more:", hasHighScore);

// every example
let allAbove70 = marks.every((mark) => mark > 70);
console.log("All marks above 70:", allAbove70);

// custom higher-order function example
const applyToEveryNumber = (numbers, operation) => {
    return numbers.map(operation);
};

let evenOrOdd = applyToEveryNumber(number, (num) => num % 2 === 0 ? "even" : "odd");
console.log("Even or odd:", evenOrOdd);

// function that returns another function
const createMultiplier = (factor) => {
    return (num) => num * factor;
};

const triple = createMultiplier(3);
let tripledNumbers = number.map(triple);
console.log("Tripled numbers:", tripledNumbers);

// higher-order functions example
const scores = [78, 98, 87, 86, 92, 95];

// forEach
scores.forEach((score) => {
    console.log("Score:", score);
});

// map
const doubledScores = scores.map((score) => score * 2);
console.log("Doubled scores:", doubledScores);

// filter
const highScores = scores.filter((score) => score > 90);
console.log("Scores above 90:", highScores);

// reduce
const totalScore = scores.reduce((total, score) => total + score, 0);
console.log("Total score:", totalScore);

// find
const firstHighScore = scores.find((score) => score > 90);
console.log("First score above 90:", firstHighScore);

// some: check whether at least one element matches
const hasPerfectScore = scores.some((score) => score === 100);
console.log("Has a perfect score:", hasPerfectScore);

// every: check whether all elements match
const allPassed = scores.every((score) => score >= 35);
console.log("Everyone passed:", allPassed);

// sort: arrange a copy of the array in ascending order
const sortedScores = [...scores].sort((a, b) => a - b);
console.log("Sorted scores:", sortedScores);

// includes: check whether a value exists
const includes98 = scores.includes(98);
console.log("Includes 98:", includes98);

// JavaScript classes
class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    introduce() {
        return `Hi, my name is ${this.name} and I am ${this.age} years old.`;
    }

    get details() {
        return `${this.name} (${this.age})`;
    }

    set newAge(age) {
        if (age > 0) {
            this.age = age;
        }
    }

    static describe() {
        return "Person is a blueprint for creating people.";
    }
}

class Student extends Person {
    constructor(name, age, course) {
        super(name, age);
        this.course = course;
    }

    introduce() {
        return `${super.introduce()} I study ${this.course}.`;
    }
}

const person = new Person("Rahul", 21);
console.log(person.introduce());
console.log(person.details);

person.newAge = 22;
console.log("Updated age:", person.age);
console.log(Person.describe());

const student = new Student("Anita", 20, "JavaScript");
console.log(student.introduce());
console.log(student.details);
