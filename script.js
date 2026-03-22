const choices = document.querySelectorAll(".choice");
let msg = document.querySelector(".status");
let resetBtn = document.querySelector(".reset");
let userScore = 0;
let computerScore = 0;

// computer choice generate
const gencomputerChoice = ()=>{
    const options = ["stone","paper","scissor"];
    let index = Math.floor(Math.random() * 3);
    return options[index];
}

// game function
const playGame = (userChoice)=>{
    let computerChoice = gencomputerChoice();
    if(userChoice==="stone" && computerChoice==="paper" || userChoice==="scissor" && computerChoice==="stone" || userChoice==="paper" && computerChoice==="scissor"){
        computerScore++;
        document.querySelector("#computer").textContent = computerScore;
        msg.textContent = `Computer WON!, ${computerChoice} defeated ${userChoice}`;
        msg.style.backgroundColor = "red";
    }
    else if(userChoice === computerChoice){
        msg.textContent = "Draw"
        msg.style.backgroundColor = "blue";
    }
    else{
        userScore++;
        document.querySelector("#user").textContent = userScore;
        msg.textContent = `You WON!, ${userChoice} defeated ${computerChoice}`;
        msg.style.backgroundColor = "green";
    }
}

// reset game
resetBtn.addEventListener("click",()=>{
    userScore = 0;
    computerScore = 0;
    document.querySelector("#computer").textContent = computerScore;
    document.querySelector("#user").textContent = userScore;
    msg.style.backgroundColor = "";
    msg.textContent = "Play Your Choice";
})

// event listner 
choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        let userChoice = choice.getAttribute("id");
        playGame(userChoice);
    })
})