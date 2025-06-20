const prompt =  require("prompt-sync")();

const randomNumber = Math.floor(Math.random()*100);
console.log(randomNumber)


let guesses = 0;

while(true){
    
    
    const yourGuess = prompt(" Guess the Random Number between (1-100) : ")
    if (randomNumber > yourGuess){
        console.log("Random Number is too high guess the higher number")
    }
    else if ( randomNumber < yourGuess){
        console.log("Random Number is too low guess the lower number")
    }
    else{
        console.log(" you guessed it right ")
        break;
    }

}
