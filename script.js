let user_score = 0;
let comp_score = 0;

const choices = document.querySelectorAll(".choice");
// console.log(choices);

const msg = document.querySelector("#msg");
// console.log(msg);

const userScorepara = document.querySelector("#user-score");
const compScorepara = document.querySelector("#comp-score");

const genComChoice = () => {
  const options = ["rock", "paper", "scissors"];
  const randIdx = Math.floor(Math.random() * 3);
  return options[randIdx];
};

const drawGame = () => {
  console.log("Game was Draw");
  msg.innerText = "Game was Draw. Try Again";
};

const showWinner = (userwin) => {
  if (userwin == true) {
    user_score++;
    userScorepara.innerText = user_score;
    console.log("you win!");
    msg.innerText = "you win!";
  } else {
    comp_score++;
    compScorepara.innerText = comp_score;
    console.log("you lose :(");
    msg.innerText = "you lose :(";
  }
};
const playGame = (userChoice) => {
  console.log("user choice = ", userChoice);

  //gerarate the choice of the computer

  const compChoice = genComChoice();
  console.log("computer choice = ", compChoice);

  //user vs computer

  if (userChoice == compChoice) {
    // console.log("draw");
    //Draw condition
    drawGame();
  } else {
    let userwin = true; //to track whether the user is wining or not
    if (userChoice === "rock") {
      //scissors, paper
      userwin = compChoice === "paper" ? false : true;
    } else if (userChoice === "paper") {
      //rock, scissors
      userwin = compChoice === "scissors" ? false : true;
    } else {
      //rock , paper
      userwin = compChoice === "rock" ? false : true;
    }
    showWinner(userwin);
  }
};

choices.forEach((choice) => {
  //choice is callback function parameter
  //its a temporary name and runs till when the loop is running
  //think of like a delivery guy
  //   console.log(choice);
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id"); //this is to get the id of the choice att
    // console.log("box was clicked!", userChoice);
    playGame(userChoice);
  });
});
