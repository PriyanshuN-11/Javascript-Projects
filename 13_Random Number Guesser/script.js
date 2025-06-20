const prompt =  require("prompt-sync")();

const randomNumber = Math.floor(Math.random()*100);

let guesses = 0;

while(true){
    
    guesses++ ;
    const yourGuess = prompt("Guess the Random Number between (1-100) : ")
    if (randomNumber > yourGuess){
        console.log("Random Number is too high guess the higher number")
    }
    else if ( randomNumber < yourGuess){
        console.log("Random Number is too low guess the lower number")
    }
    else{
        console.log("you guessed it right ")
        break;
    }

}

console.log(`you guessed the number in ${guesses} tries!`)
