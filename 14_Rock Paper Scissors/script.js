const prompt = require("prompt-sync")();

const choice = prompt("Enter Rock, Paper or Scissor : ")

console.log(choice)

if ( choice !== "Rock" && choice !== "Paper"  && choice !== "Scissor")
{
    console.log("Please enter the valid choice")
}

