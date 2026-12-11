// let user = Number(prompt("Enter your age"));

// if (user >= 18) {
//         console.log("You are eligible");
//       } else if (user < 18) {
//         console.log("You are not eligible");
//       } else {
//         console.log("You are not allow");
//       }


// Q2

// let studentName = "muhammad hasan ashraf";

// let upperCaseName = studentName.toUpperCase();
// console.log( upperCaseName);

// let totalCharacters = studentName.length;
// console.log( totalCharacters);

// let hasHasan = studentName.includes("hasan");
// console.log( hasHasan);





// // Q3

// let user1 = +prompt("Enter even or odd number:");

// if (isNaN(user1)) {
//   console.log("That is not a valid number.");
// } else if (user1 === 0) {
//   console.log("num is 0");
// } else if (user1 % 2 === 0) {
//   console.log("even num");
// } else {
//   console.log("odd num");
// }




// //   Q5

// let students = ["Ali", "Ahmed", "Sara", "Usman"];

// students.push("Talha");

// students.shift();

// console.log("Total Students:", students.length);

// console.log("Complete Array:", students);

// Q6

// function Grade(marks) {
//         if (marks < 0 || marks > 100) {
//                 console.log("Invalid marks! 0 se 100 ke darmiyan number enter karein.");
//         } else if (marks >= 80) {
//                 console.log("Marks: " + marks + " → A Grade");
//         } else if (marks >= 70) {
//                 console.log("Marks: " + marks + " → B Grade");
//         } else if (marks >= 60) {
//                 console.log("Marks: " + marks + " → C Grade");
//         } else if (marks >= 50) {
//                 console.log("Marks: " + marks + " → D Grade");
//         } else {
//                 console.log("Marks: " + marks + " → Fail");
//         }
// }
// Grade(88);
// Grade(74);
// Grade(65);
// Grade(52);
// Grade(39);

// Q7

// var numbers =[10, 25, 30, 45, 50, 65, 70];

// let sum = 0;

// console.log("30 se baray numbers:");

// for (let i = 0; i < numbers.length; i++) {
//   if (numbers[i] > 30) {
//     console.log(numbers[i]);
//   }

//   sum += numbers[i];
// }

// let average = sum / numbers.length;

// console.log("Total Sum:", sum);
// console.log("Average:", average);


// // Q8

// let numbers = [10, 25, 30, 45, 50, 65, 70];

// let largest = Math.max(...numbers);
// let smallest = Math.min(...numbers);

// console.log("Largest number:", largest);
// console.log("Smallest number:", smallest);