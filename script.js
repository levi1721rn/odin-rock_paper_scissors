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
    
    if ( humanChoice === "rock" && computerChoice === "rock" || humanChoice === "paper" && computerChoice === "paper" || humanChoice === "scissors" && computerChoice === "scissors"){
        roundResult.textContent = " It's a tie.\n";
    }
    else if (humanChoice === "rock" && computerChoice === "paper"){
        roundResult.textContent = " You lose!Paper beats Rock.\n";
        computerScore +=1;
    }
    else if(humanChoice === "paper" && computerChoice === "scissors")
    {
         roundResult.textContent = " You lose!Scissors beats Paper.\n";
         computerScore += 1;
    }
    else if(humanChoice === "scissors" && computerChoice === "rock"){
        roundResult.textContent = " You lose!Rock beats Scissors.\n";
        computerScore += 1;
    } 
    else if (humanChoice === "paper" && computerChoice === "rock"){
        roundResult.textContent = " You win!Paper beats Rock.\n";
        humanScore += 1;
    }
    else if(humanChoice === "scissors" && computerChoice === "paper")
    {
        roundResult.textContent = " You win!Scissors beats Paper.\n";
        humanScore += 1;    
    }
    else if(humanChoice === "rock" && computerChoice === "scissors"){
        roundResult.textContent = " You win!Rock beats Scissors.\n";
        humanScore += 1;
    } 
    //adds human and computer scores to our div element scores.
    scores.textContent = ` Your Score: ${humanScore}\n`;
    scores.textContent += ` Computer Score: ${computerScore}\n`;
    if (humanScore === 5){
        //adds human as winner to the div element result and sets round to false.
        result.textContent = "Congratulations! You win.\n"
        Round = false;
    }
    else if (computerScore === 5){
        //adds computer as winner to the div element result and sets round to false.
        result.textContent = "Computer Wins.\n"
        Round = false;
    }
}

//creating a button for rock
const rock = document.createElement("button");
rock.textContent = "Rock";
rock.addEventListener("click" , function() {
    if (Round){
        //plays the round if Round is true.
    let computerChoice = getComputerChoice();
    playRound("rock" , computerChoice);
    }
});
rock.style.backgroundColor = "brown";
rock.style.fontWeight = "bold";
rock.style.fontSize = "22px";
rock.style.color = "ivory"
document.body.appendChild(rock);

//creating a button for paper
const paper = document.createElement("button");
paper.textContent = "Paper";
paper.addEventListener("click" ,function() {
    if(Round){
        //plays the round if Round is true.
     let computerChoice = getComputerChoice();
     playRound("paper", computerChoice);
    }
});
paper.style.backgroundColor = "lightgrey";
paper.style.fontWeight = "bold";
paper.style.fontSize = "22px";
paper.style.color = "ivory"
document.body.appendChild(paper);

//creating a button for scissors
const scissors = document.createElement("button");
scissors.textContent = "Scissors";
scissors.addEventListener("click",function() {
    if(Round){
        //plays the round if Round is true.
     let computerChoice = getComputerChoice();
     playRound("scissors" , computerChoice);
    }
});
scissors.style.backgroundColor = "grey";
scissors.style.fontWeight = "bold";
scissors.style.fontSize = "22px";
scissors.style.color = "ivory"
document.body.appendChild(scissors);

//created a div element option and added the options the user can choose.
const options = document.createElement('div');
options.appendChild(rock);
options.appendChild(paper);
options.appendChild(scissors);

document.body.appendChild(options);
options.style.display = "flex";
options.style.justifyContent = "center";

//created a div element to display the round result.
const roundResult = document.createElement("div");
document.body.appendChild(roundResult);
roundResult.style.display = "flex";
roundResult.style.justifyContent = 'center';
roundResult.style.color = "pink";
roundResult.style.fontSize = "36px";
roundResult.style.padding = "6px";

/*created a div element to display scores after each round.*/
const scores = document.createElement("div");
document.body.appendChild(scores);
scores.style.display = "flex";
scores.style.justifyContent = 'center';
scores.style.color = "beige";
scores.style.whiteSpace = "pre-line";
scores.style.fontSize = "28px";

//created a div element to display result
const result = document.createElement("div");
document.body.appendChild(result);
result.style.display = "flex";
result.style.justifyContent = 'center';
result.style.color = "whitesmoke";
result.style.fontSize = "36px";
result.style.padding = "6px";

//created a button playAgain that refreshes the page so that the player can play again.
const playAgain = document.createElement("button");
playAgain.addEventListener('click', () => {
    location.reload();
})
playAgain.textContent = "Play Again";

playAgain.style.backgroundColor = "seagreen";
playAgain.style.fontWeight = "bold";
playAgain.style.fontSize = "22px";
playAgain.style.color = "ivory"

const play = document.createElement('div');
play.appendChild(playAgain);
play.style.display = "flex";
play.style.justifyContent = "center";
document.body.appendChild(play);


//adding styles and ui
document.body.style.backgroundColor = "black";

const heading = document.querySelector("h3");
heading.style.color = 'gainsboro';
heading.style.fontFamily = 'cursive';
heading.style.textAlign = 'center';
heading.style.fontSize = "42px";

//creating a div element and adding all button's to it and adding styles to them.
const buttons = document.querySelectorAll('button');
buttons.forEach(button => {
    button.style.padding = "12px";
    button.style.margin = "12px"
    button.style.borderRadius = "8px";
    button.style.borderColor = "grey";
    button.style.width = "200px";
    button.style.length = "200px";1
    
});
    

document.body.style.display = "flex";
document.body.style.flexDirection = "column";




