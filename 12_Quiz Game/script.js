// prompt-sync takes input synchronously, meaning the program waits until the user enters a value before moving to the next line.
const prompt = require("prompt-sync")();


const userName = prompt("Enter Your Name:");



const Question1 = prompt("what is the brain of compuer?");
if (Question1.toUpperCase() === "CPU" ){
    console.log(`${userName} your answer number 1 is correct`)
}
else{
    console.log("your answer is wrong")
}



const Question2 = prompt("which is best 3060ti or 5090?");
const answer2 = "5090"
if (Question2.toUpperCase() === answer2){
    console.log(`${userName} your answer number 2 is correct`)
}
else{
    console.log("your answer is wrong")
}


const Question3 = prompt("are you a human? ");
const answer3 = "YES"
if (Question3.toUpperCase() === answer3){
    console.log(`${userName} your answer number 3 is correct`)
}
else{
    console.log("your answer is wrong")
}