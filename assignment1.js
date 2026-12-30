
//section1

//question1
console.log("1.About Me:                         ");

let fullName = "Sale Prasanna";
let age = 19;
let hasLaptop = true;

console.log(fullName);
console.log(age);
console.log(hasLaptop);


//question2
console.log("2.Change a Value:                  ");

let score = 10;

score = 20;

console.log(score);


//question3
console.log("3.Fix the Errors:                  ");

// Corrected code

let city = "Delhi";
let isHosteller = true;
let firstName = "Ravi";

console.log(city);
console.log(isHosteller);
console.log(firstName);

// Explanation:
// 1. Delhi needs quotation marks because it is a string.
// 2. TRUE should be written as true because JavaScript is case-sensitive.
// 3. A variable name cannot start with a number.


//question4
console.log("4.Swap the Names:                  ");

let firstName1 = "Arjun";
let lastName = "Reddy";

let temp = firstName1;

firstName1 = lastName;
lastName = temp;

console.log(firstName1);
console.log(lastName);


//question5
console.log("5.Multiple Choice:                 ");

// A. Which variable name is valid?
// Answer: totalMarks

let totalMarks = 50;
console.log(totalMarks);

// B. Which one is a boolean?
// Answer: true

let answer = true;
console.log(answer);
console.log(typeof answer);

// C. What is the data type of "2027"?
// Answer: String

let graduationYear = "2027";
console.log(graduationYear);
console.log(typeof graduationYear);


//section2

//question6
console.log("6.Guess the Output:                ");

console.log("5" + 2);      // Output: 52
// Explanation: + joins the string and number.

console.log("5" - 2);      // Output: 3
// Explanation: JavaScript converts the string into a number.

console.log("4" * "2");    // Output: 8
// Explanation: Both strings are converted into numbers.

console.log(5 + 5 + "1");  // Output: 101
// Explanation: First 5 + 5 = 10, then 10 joins with "1".


//question7
console.log("7.Convert the Type:                 ");

let a = "25";   // String to Number
let b = 100;    // Number to String
let c = 1;      // Number to Boolean

let convertedA = Number(a);
let convertedB = String(b);
let convertedC = Boolean(c);

console.log(convertedA);
console.log(typeof convertedA);

console.log(convertedB);
console.log(typeof convertedB);

console.log(convertedC);
console.log(typeof convertedC);


//question8
console.log("8.Total Marks:                     ");

let maths = "40";
let science = "35";

let total = Number(maths) + Number(science);

console.log(total);

