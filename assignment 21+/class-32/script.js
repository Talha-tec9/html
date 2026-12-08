// assignment

// chapter 21_28

// Q1

// var firstName = prompt("Enter your first name:");
// var lastName = prompt("Enter your last name:");
// var fullName = firstName + " " + lastName;
// alert("Hello, " + fullName + "!");

// Q2

// let favoritePhone = prompt("Enter your favorite mobile phone model:");

// if (favoritePhone !== null) {
//     let inputLength = favoritePhone.length;

//     console.log("My favorite phone is: " + favoritePhone);
//     console.log("Length of string: " + inputLength);
// } else {
//     console.log("User cancelled the prompt.");
// }

// Q3

// let word = "Pakistani";

// let index = word.indexOf("n");

// console.log("String: " + word);
// console.log("Index of 'n': " + index);

// Q4

// let words = "Hello World";
// let index = words.lastIndexOf("l");
// console.log("String: " + words);
// console.log("Last index of 'l': " + index);


// // Q5

// let word = "Pakistani";
// let charAtIndex3 = word.charAt(3);
// console.log("String: " + word);
// console.log("Character at index 3: " + charAtIndex3);

// // Q6

// let firstName = prompt("Enter your first name:");
// let lastName = prompt("Enter your last name:");
// let fullName = firstName + " " + lastName;
// alert("Hello, " + fullName + "!");


// // Q7

// let city = "Hyderabad";
// let replacedCity = city.replace("Hyder", "Islam");
// console.log("City: " + city);
// console.log("After replacement: " + replacedCity);

// // Q8

// let message = "Ali and Sami are best friends. They play cricket and football together.";
// let replacedMessage = message.replace(/and/g, "&");
// console.log("Message: " + message);
// console.log("After replacement: " + replacedMessage);

// // Q9

// let stringNumber = "472";
// let number = parseInt(stringNumber);
// console.log("String: " + stringNumber);
// console.log("Converted to number: " + number);  


// Q10

// let num = parseFloat(prompt("Enter a positive number (e.g., 3.45214):"));

// if (!isNaN(num) && num > 0) {
//     console.log("number: " + num);
//     console.log("round off value: " + Math.round(num));
//     console.log("floor value: " + Math.floor(num));
//     console.log("ceil value: " + Math.ceil(num));
// } else {
//     console.log("Please enter a valid positive number.");
// }

// Q11

// let num = parseFloat(prompt("Enter a negative floating-point number (e.g., -2.673):"));

// if (!isNaN(num) && num < 0) {
//     console.log("number: " + num);
//     console.log("round off value: " + Math.round(num));
//     console.log("floor value: " + Math.floor(num));
//     console.log("ceil value: " + Math.ceil(num));
// } else {
//     console.log("Please enter a valid negative floating-point number.");
// }

// chap 31 to 34 Q/A 

// Q1

// let currentDate = new Date();
// console.log("Current date and time: " + currentDate);


// Q2

// let months = [
//     "January", "February", "March", "April", "May", "June",
//     "July", "August", "September", "October", "November", "December"
// ];

// let newDate = new Date();

// let monthIndex = newDate.getMonth();

// let currentMonth = months[monthIndex];

// console.log("Current Month:", currentMonth);

// alert("Current Month: " + currentMonth);

// Q3

// const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

// const now = new Date();

// const dayIndex = now.getDay();

// const fullDay = days[dayIndex];

// const shortDay = fullDay.slice(0, 3);

// console.log("Today is:", shortDay);


// Q4


// let age = Number(prompt("Please enter your age:"));

// let currentYear = new Date().getFullYear();

// let birthYear = currentYear - age;

// console.log("Your age is:", age);
// console.log("Your birth year is:", birthYear);


// Q5


// let date = new Date();
// console.log("Current Date:", date);

// date.setFullYear(date.getFullYear() - 100);

// console.log("100 years back, it was:", date);


// // Q6

// let currentDate = new Date();
// console.log("Current Date & Time:", currentDate);

// currentDate.setHours(currentDate.getHours() - 1);

// console.log("1 hour ago, it was:", currentDate);



// let currentweekday = new Date().getDay();

// console.log(currentweekday);

// let month =new Date().getMonth();

// console.log(month);

// let date = new Date().getDate();

// console.log(date);

// let year = new Date().getFullYear();

// console.log(year);

// chap-34/38 Q/A

// Q1

// function logCurrentDateTime() {
//   let now = new Date();
//   console.log(now.toLocaleString());
// }

// logCurrentDateTime();

// // Q2

// function greetUser(firstName, lastName) {
//   console.log("Hello: " + firstName + " " + lastName );
// }

// greetUser("Sultan", "Sabir");

// // Q3

// function addNumbers(num1, num2) {
//   return num1 + num2;
// }

// let sum = addNumbers(5, 10);
// console.log("Sum: " + sum);

// Q4


