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
 write a function getHumanChoice that gets input from the use
 use prompt method to get user input.*/



/*Step 3:
 declare variable to store scores of the computer and human
 namely : humanScore and computerScore */

/*Step 4 :
 write function playRound that takes getHumanChoice and getComputerChoice as parameters
 and declares a winner , updates the scores    */

/*Step 5 :
 write a function playGame that will call the function playRound five times 
 keep track or that scores and declares a winner at the end of five rounds. */