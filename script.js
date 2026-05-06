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
    let humanScore = 0;
    let computerScore = 0;

    // declared a variable Round which is set to false if a player reaches 5 points.
    let Round = true;

   

/*Step 4 :
 write function playRound that takes getHumanChoice and getComputerChoice as parameters
 and declares a winner , updates the scores    */
 function playRound(humanChoice , computerChoice){
    getComputerChoice();
    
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
    //adds human and computer scores to our div element scores.
    scores.textContent += `Your Score: ${humanScore}`;
    scores.textContent += `Computer Score: ${computerScore}`;
    if (humanScore === 5){
        //adds human as winner to the div element result and sets round to false.
        result.textContent = "Congratulations! You win."
        Round = false;
    }
    else if (computerScore === 5){
        //adds computer as winner to the div element result and sets round to false.
        result.textContent = "Computer Wins."
        Round = false;
    }
}

const rock = document.createElement("button");
rock.textContent = "rock";
rock.addEventListener("click" , function() {
    if (Round){
        //plays the round if Round is true.
    let computerChoice = getComputerChoice();
    playRound("rock" , computerChoice);
    }
});
document.body.appendChild(rock);

const paper = document.createElement("button");
paper.textContent = "paper";
paper.addEventListener("click" ,function() {
    if(Round){
        //plays the round if Round is true.
     let computerChoice = getComputerChoice();
     playRound("paper", computerChoice);
    }
});
document.body.appendChild(paper);

const scissors = document.createElement("button");
scissors.textContent = "scissors";
scissors.addEventListener("click",function() {
    if(Round){
        //plays the round if Round is true.
     let computerChoice = getComputerChoice();
     playRound("scissors" , computerChoice);
    }
});
document.body.appendChild(scissors);

//created a div element scores to display the scores of the players.
const scores = document.createElement("div");
document.body.appendChild(scores);

//created a div element result to display the winner who reached 5 point first.
const result = document.createElement("div");
document.body.appendChild(result);
