let x = 5;
let user = +prompt("Please enter a number: ");
if ( user ==5){
    console.log("congratulations! You guessed the number correctly.");
}else if (user <= 4){
    console.log("add a number! Try again!");
}else if (user >= 6){
    console.log("subtract a number! Try again!");
}else{
    console.log("You guessed the number incorrectly.");
}