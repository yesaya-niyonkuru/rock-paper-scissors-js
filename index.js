let showResult = document.getElementById("result");
let score = document.getElementById("score");
let result;
let userScore = 0;
let computerScore = 0;
let choices = ["rock", "paper", "scissors"];

function handleClick(sign) {
  let userChoice = sign;
  let randomIndex = Math.floor(Math.random() * choices.length);
  let computerChoice = choices[randomIndex];
  let beats = {
    rock: "scissors",
    paper: "rock",
    scissors: "paper",
  };
  if (userChoice === computerChoice) {
    result = "Game Draw.";
  } else if (beats[userChoice] === computerChoice) {
    result = "User wins!!!";
    userScore += 1;
  } else {
    result = "Computer wins!!!";
    computerScore += 1;
  }
  showResult.textContent =
    "User choice: " +
    `${userChoice}` +
    " " +
    "Computer choice: " +
    " " +
    `${computerChoice}` +
    " " +
    "Result: " +
    `${result}`;

  score.textContent =
    "User score: " +
    `${userScore}` +
    " " +
    "Computer score: " +
    " " +
    `${computerScore}`;
}
