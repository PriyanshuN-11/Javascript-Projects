const prompt = require("prompt-sync")();

let win = 0;
let losses = 0;
let ties = 0;


while(true){
    const playerChoice = prompt("Enter Rock, Paper or Scissor ( or q to Quit) : ")

    if ( playerChoice.toLowerCase() === "q")
{
    break
}

if ( playerChoice !== "Rock" && playerChoice !== "Paper"  && playerChoice !== "Scissor")
{
    console.log("Please enter the valid choice")
    continue;
}

const choices = ["Rock", "Paper", "Scissor"]
const randomChoices = Math.round(Math.random()*2)

const computerChoice = choices[randomChoices]
console.log(computerChoice)


if(computerChoice === playerChoice){
    console.log("Draw ! ")
    ties++;
}
else if (
    (playerChoice === "Paper" && computerChoice === "Rock") || 
    (playerChoice === "Rock" && computerChoice === "Scissor") ||   
    (playerChoice === "Scissor" && computerChoice === "Paper")
) {
    console.log("Win!");
    win++;
}

else {
    console.log("Loss!");
    losses++;
}


}

console.log(`you won : ${win} rounds `);
console.log(`you losses : ${losses} rounds `);
console.log(`you draw : ${ties} rounds `);