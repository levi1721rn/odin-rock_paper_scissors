//Rock Paper Scissors

//Planning :

/*Step 1 :
 write a function getComputerChoice that uses Math.random() to return 
 rock , paper or scissors */

 function getComputerChoice(){
    let x = Math.random();
    let y = Math.floor(x * 3);

    if ( y === 0){
        return "rock";
    }
    else if ( y === 1){
        return "paper";
    }
    else{
        return "scissors";
    }
 }

/* Step 2 : 
 write a function getHumanChoice that gets input from the user
 use prompt method to get user input.*/

function getHumanChoice(){
      let choice = prompt("Enter you choice: ");
      let userChoice = choice.toLowerCase();
      return userChoice;
}

/*Step 3:
 declare variable to store scores of the computer and human
 namely : humanScore and computerScore */



/*Step 4 :
 write function playRound that takes getHumanChoice and getComputerChoice as parameters
 and declares a winner , updates the scores    */
let humanChoice = getHumanChoice();
let computerChoice = getComputerChoice();


let humanScore = 0;
let computerScore = 0;

 function playRound(humanChoice , computerChoice){
    if ( humanChoice === "rock" & computerChoice === "rock" | humanChoice === "paper" & computerChoice === "paper" | humanChoice === "scissors" & computerChoice === "scissors"){
        console.log("It's a tie.");
    }
    else if (humanChoice === "rock" & computerChoice === "paper"){
        console.log("You lose!Paper beats Rock.");
        computerScore +=1;
    }
    else if(humanChoice === "paper" & computerChoice === "scissors")
    {
         console.log("You lose!Scissors beats Paper.");
         computerScore += 1;
    }
    else if(humanChoice === "scissors" & computerChoice === "rock"){
        console.log("You lose!Rock beats Scissors.");
        computerScore += 1;
    } 
    else if (humanChoice === "paper" & computerChoice === "rock"){
        console.log("You win!Paper beats Rock.");
        humanScore += 1;
    }
    else if(humanChoice === "scissors" & computerChoice === "paper")
    {
        console.log("You win!Scissors beats Paper.");
        humanScore += 1;    
    }
    else if(humanChoice === "rock" & computerChoice === "scissors"){
        console.log("You win!Rock beats Scissors.");
        humanScore += 1;
    } 
}

/*Step 5 :
 write a function playGame that will call the function playRound five times 
 keep track or that scores and declares a winner at the end of five rounds. */
    
