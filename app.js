let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const userScorePara = document.getElementById("user-score");
const compScorePara = document.getElementById("comp-score");
const msgPara = document.getElementById("msg");

const genCompChoice = () => {
  const options = ["rock", "paper", "scissors"];
  const randIdx = Math.floor(Math.random() * 3);
  return options[randIdx];
};

const drawGame = () => {
  msgPara.innerText = "It's a draw!";
  msgPara.style.backgroundColor = "#808080"; 
};

const showWinner = (userWin, userChoice, compChoice) => {
  if (userWin) {
    userScore++;
    userScorePara.innerText = userScore;
    msgPara.innerText = `You win! ${userChoice} beats ${compChoice}`;
    msgPara.style.backgroundColor = "green";
  } else {
    compScore++;
    compScorePara.innerText = compScore;
    msgPara.innerText = `You lose! ${compChoice} beats ${userChoice}`;
    msgPara.style.backgroundColor = "red";
  }
};

const playGame = (userChoice) => {
  const compChoice = genCompChoice();

  if (userChoice === compChoice) {
    drawGame();
  } else {
    let userWin = true;

    if (userChoice === "rock") {
      userWin = compChoice === "paper" ? false : true;
    } else if (userChoice === "paper") {
      userWin = compChoice === "scissors" ? false : true;
    } else {
      userWin = compChoice === "rock" ? false : true;
    }

    showWinner(userWin, userChoice, compChoice); 
  }
};


choices.forEach((choice) => {
  choice.addEventListener("click", (event) => {
    const userChoice = event.target.id;
    playGame(userChoice);
  });
});
