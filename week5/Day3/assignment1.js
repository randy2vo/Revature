//task 1: Calculate simple interest and total amount
const principal = 1000;
const rate = 5;
const time = 2;

const simpleInterest = (principal * rate * time) / 100;
const totalAmount = principal + simpleInterest;

console.log(`Simple interest: ${simpleInterest}`);
console.log(`Total amount: ${totalAmount}`);

//task 2: Check if a number is even or odd
const number = 7;

if (number % 2 === 0) {
  console.log(`${number} is even.`);
} else {
  console.log(`${number} is odd.`);
}


//task 3: Find the largest of three numbers
const first = 12;
const second = 5;
const third = 8;
let largestOfThree;

if (first >= second && first >= third) {
  largestOfThree = first;
} else if (second >= first && second >= third) {
  largestOfThree = second;
} else {
  largestOfThree = third;
}

console.log(`The largest number is ${largestOfThree}.`);

//task 4: Determine grade based on marks
const marks = 86;
let grade;

if (marks < 0 || marks > 100) {
  grade = "Invalid marks";
} else if (marks >= 90) {
  grade = "A";
} else if (marks >= 75) {
  grade = "B";
} else if (marks >= 50) {
  grade = "C";
} else {
  grade = "Fail";
}

console.log(`Grade: ${grade}`);

//task 5: Calculate factorial
function factorial(n) {
  if (!Number.isInteger(n) || n < 0) {
    throw new Error("n must be a non-negative integer.");
  }

  let result = 1;
  for (let number = 2; number <= n; number++) {
    result *= number;
  }
  return result;
}

console.log(`5! = ${factorial(5)}`);

//task 6: Check if a number is prime
function isPrime(n) {
  if (n <= 1) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
}

console.log(`7 is prime: ${isPrime(7)}`);
function reverseString(text) {
  return text.split("").reverse().join("");
}

console.log(reverseString("hello")); // olleh

//task 7: Array operations (sum, largest, even numbers)
const numbers = [12, 5, 8, 21, 3];
const sum = numbers.reduce((total, number) => total + number, 0);
const largest = Math.max(...numbers);
const evenNumbers = numbers.filter((number) => number % 2 === 0);

console.log(`Sum: ${sum}`);
console.log(`Largest: ${largest}`);
console.log(`Even numbers: ${evenNumbers}`);

//task 8: Count vowels in a string
function countVowels(text) {
  const matches = text.match(/[aeiou]/gi);
  return matches ? matches.length : 0;
}

console.log(`Vowel count: ${countVowels("Hello World")}`);

//task 9: Student object with average marks calculation
const student = {
  name: "Randy",
  rollNo: 101,
  marks: [88, 92, 79],
  getAverage() {
    const total = this.marks.reduce((sum, mark) => sum + mark, 0);
    return total / this.marks.length;
  },
};

console.log(`Name: ${student.name}`);
console.log(`Roll number: ${student.rollNo}`);
console.log(`Marks: ${student.marks.join(", ")}`);
console.log(`Average: ${student.getAverage().toFixed(2)}`);

//task10: Employee and PermanentEmployee classes
class Employee {
  constructor(name, id, salary) {
    this.name = name;
    this.id = id;
    this.salary = salary;
  }

  displayDetails() {
    console.log(`Name: ${this.name}`);
    console.log(`ID: ${this.id}`);
    console.log(`Salary: $${this.salary}`);
  }
}

class PermanentEmployee extends Employee {
  constructor(name, id, salary, bonus) {
    super(name, id, salary); // Initialize the inherited Employee properties.
    this.bonus = bonus;
  }

  displayDetails() {
    console.log(`Name: ${this.name}`);
    console.log(`ID: ${this.id}`);
    console.log(`Salary: $${this.salary}`);
    console.log(`Bonus: $${this.bonus}`);
    console.log(`Total salary: $${this.salary + this.bonus}`);
  }
}

const employee = new Employee("Alex", 201, 50000);
const permanentEmployee = new PermanentEmployee("Jordan", 202, 60000, 5000);

console.log("Employee details:");
employee.displayDetails();
console.log("\nPermanent employee details:");
permanentEmployee.displayDetails();
