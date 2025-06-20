const prompt =  require("prompt-sync")();

const randomNumber = Math.floor(Math.random()*100);
console.log(randomNumber)

const yourGuess = prompt(" Guess the Random Number between (1-100) : ")

let guesses = 0;

