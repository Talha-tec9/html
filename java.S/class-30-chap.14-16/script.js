// chap  14--16

// Question 1
var studentNames = [];

// Question 2
const employeeNames = new Array();


// Question 3
var stringArray = ["John", "Jane", "Doe"];
var numberArray = [1, 2, 3, 4, 5];
var booleanArray = [true, false, true];
var mixedArray = ["Hello", 42, true, null];


// Question 4
const qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M. Phil.", "PhD"];

console.log(qualifications);


// Question 5
const students = ["talha", "ali", "ahmed"];
const scores = [320, 230, 480];
const totalMarks = 500;

for (let i = 0; i < students.length; i++) {
  let percentage = (scores[i] / totalMarks) * 100;
  console.log(`Score of ${students[i]} is ${scores[i]}. Percentage: ${percentage}%`);
}


// Question 6
const cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];

const selectedCities = cities.slice(0, 3);

console.log("All Cities:", cities);
console.log("Selected Cities:", selectedCities);



// Question 7
var arr = ["This ", " is ", " my ", " cat"];
var result = arr.join("");

console.log(result);

