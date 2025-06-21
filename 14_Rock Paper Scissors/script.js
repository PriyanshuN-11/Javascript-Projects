const prompt = require("prompt-sync")();

//const choice = prompt("Enter Rock, Paper or Scissor : ")

let win = 0;
let losses = 0;
let ties = 0;

// if ( choice !== "Rock" && choice !== "Paper"  && choice !== "Scissor")
// {
//     console.log("Please enter the valid choice")
// }

const choices = ["Rock", "Paper", "Scissor"]
const randomChoices = Math.round(Math.random()*2)

const computerChoice = choices[randomChoices]
console.log(computerChoice)