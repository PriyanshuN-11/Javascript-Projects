const prompt = require("prompt-sync")()

const answer1 = prompt("would you like to play this game (y/n) ? ")

if(answer1.toLowerCase() === "y"){

    const answer2 = prompt("would you like to go left or right (left/right) ? ");
    
    if(answer2 === "left"){
        console.log("Nice! you go to left and meet a god and he granted you a sword")
        console.log("you found a old men")
    }
    else{
        console.log("Oops! you go left and meet the demon king and he killed you! you lose!")
    }

}
else{
    console.log("that's too bad!")
}