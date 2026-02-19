let userScore = 0;
let compScore = 0;

function play(userChoice) {
  const choices = ["rock", "paper", "scissors"];
  const compChoice = choices[Math.floor(Math.random() * 3)];

  let result = "";

  if (userChoice === compChoice) {
    result = "It's a Draw 😐";
  } else if (
    (userChoice === "rock" && compChoice === "scissors") ||
    (userChoice === "paper" && compChoice === "rock") ||
    (userChoice === "scissors" && compChoice === "paper")
  ) {
    result = "You Win! 🎉";
    userScore++;
  } else {
    result = "You Lose 😢";
    compScore++;
  }

  document.getElementById("result").innerText =
    `You chose ${userChoice}, Computer chose ${compChoice}. ${result}`;

  document.getElementById("score").innerText =
    `You: ${userScore} | Computer: ${compScore}`;
}
