let compScore = 0;
let userScore = 0;

const choices = document.querySelectorAll(".symbol");
const mesg = document.querySelector("#mesg");
const userScoreEl = document.querySelector("#userscore");
const compScoreEl = document.querySelector("#compscore");

const genCompChoice = () => {
  const options = ["rock", "paper", "scissor"];
  return options[Math.floor(Math.random() * 3)];
};

const draw = () => {
  mesg.innerText = "🤝 It's a draw! Try again.";
  mesg.style.background = "#4b6cb7";
};

const updateScores = () => {
  userScoreEl.innerText = userScore;
  compScoreEl.innerText = compScore;
};

const showWinner = (userWin, userChoice, compChoice) => {
  if (userWin) {
    userScore++;
    mesg.innerText = `🎉 You win! ${userChoice} beats ${compChoice}`;
    mesg.style.background = "linear-gradient(135deg, #11998e, #38ef7d)";
  } else {
    compScore++;
    mesg.innerText = `😢 You lose! ${compChoice} beats ${userChoice}`;
    mesg.style.background = "linear-gradient(135deg, #ff416c, #ff4b2b)";
  }
  updateScores();
};

const playGame = (userChoice) => {
  const compChoice = genCompChoice();

  if (userChoice === compChoice) {
    draw();
    return;
  }

  let userWin = true;

  if (userChoice === "rock") {
    userWin = compChoice !== "paper";
  } else if (userChoice === "paper") {
    userWin = compChoice === "rock";
  } else {
    userWin = compChoice !== "rock";
  }

  showWinner(userWin, userChoice, compChoice);
};

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    playGame(choice.id);
  });
});
