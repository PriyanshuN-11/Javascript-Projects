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