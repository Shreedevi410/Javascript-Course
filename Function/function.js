function sum (a,b){
    return a + b;
}

console.log(sum (9,5));

//arrow function
const add = (a,b) => {
    console.log(a + b);
}

add (4,5);

//
const printHello = () => {
    console.log("hello");
}

printHello();
//findout vowels

function countVowels(str) {
    let count = 0;
    for(const char of str){
        if(char === 'a' || char === 'e' || char === 'i' || char === 'o' || char === 'u'){
            count++
        }
    }
    
    console.log(count);
}
countVowels("apnacollege");

//2nd method

function countVowels(str) {
  let count = 0;

  for (const char of str) {
    if ("aeiou".includes(char.toLowerCase())) {
      count++;
    }
  }

  console.log(count);
}

countVowels("ApnaCollege"); 

//one more function example
const calculateTotal = (taxRate = 0.18, ...prices) => {
    const subtotal = prices.reduce((total, price) => total + price, 0);
    const tax = subtotal * taxRate;

    return {
        subtotal,
        tax,
        total: subtotal + tax
    };
};

console.log(calculateTotal(0.10, 500, 300, 200));

//callback function example
const processNumbers = (numbers, operation) => {
    return numbers.map(operation);
};

const numbers = [1, 2, 3, 4];
const squaredNumbers = processNumbers(numbers, (number) => number ** 2);

console.log(squaredNumbers);