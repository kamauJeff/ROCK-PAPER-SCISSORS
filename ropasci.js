document.addEventListener("DOMContentLoaded", ()=>{
    const choices = document.querySelectorAll(".choice");
    const resultDisplay = document.getElementById("result");
    const computerBtn = document.querySelector(".computer .btn");
    const playerBtn = document.querySelector(".player .btn");
    const playerScoreDisplay = document.getElementById("player-score");
    const computerScoreDisplay = document.getElementById("computer-score");

    const options = {
        rock: "✊",
        paper: "🖐️",
        scissors: "✌️"
    };

    let playerScore = 0;
    let computerScore = 0;

    choices.forEach(choice => {
        choice.addEventListener("click", ()=> {
            const playerChoice = choice.dataset.choice;
            const computerChoice = getComputerChoice();
            updateButtons(playerChoice, computerChoice);
            const result = getResult(playerChoice, computerChoice);
            resultDisplay.textContent = result;
            updateScores(result);
        });
});



 function getComputerChoice(){
    const keys = Object.keys(options);
    const randomIndex = Math.floor(Math.random() * keys.length);
    return keys[randomIndex];
 }

 function updateButtons(playerChoice, computerChoice) {
    playerBtn.textContent = options[playerChoice];
    computerBtn.textContent = options[computerChoice];
 }

 function getResult(player, computer){
    if (player === computer) {
        return "It's a draw!";

    }
    if (
        (player === "rock" && computer ==="scissors") ||
        (player === "paper" && computer ==="rock") ||
        (player === "scissors" && computer === "paper")
    ){
        return "You win!";    
    }else{
        return "Computer Wins!";
    }
}

    function updateScores(result) {
        if (result === "You win!"){
            playerScore++;
        } else if (result === "Computer Wins!"){
            computerScore++;
        }
        playerScoreDisplay.textContent = playerScore;
        computerScoreDisplay.textContent = computerScore;
    }
 });


