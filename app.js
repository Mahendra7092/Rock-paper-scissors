let userScore =0;
let CompScore =0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorePara =document.querySelector("#user-score");
const CompScorePara =document.querySelector("#comp-score");

const genComputerChoice = () =>{
    let options=["rock","paper","scissors"];
    const randomIdx= Math.floor(Math.random()*3);
    return options[randomIdx];
}

const drawGame=(userChoice)=>{
    console.log("game was draw.");
    msg.innerText="Game was draw,Play again";
    msg.style.backgroundColor="#75d1a8";

}

const showWinner=(userWin,userChoice,compChoice)=>{
    if(userWin){
        userScore++;
        userScorePara.innerText=userScore;
        console.log("you win!");
        msg.innerText = `You win! your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor="green";
    }else{
        console.log("you lose");
        CompScore++;
        CompScorePara.innerText=CompScore;
        msg.innerText = `You lost. ${compChoice} beats your ${userChoice}`;
        msg.style.backgroundColor="red";

    }
}

const playGame = (userChoice) =>{
    console.log("user choice = ",userChoice);
    const compChoice=genComputerChoice();
        console.log("computer choice = ",compChoice);

        if(userChoice===compChoice){
            drawGame();
        }else{
            let userWin=true;
            if(userChoice ==="rock"){
                userWin=compChoice==="paper"? false:true;
            }else if(userChoice==="paper"){
                userWin=compChoice==="scissors" ? false:true;
            }else{
                userWin=compChoice==="rock" ? false:true;
            }
            showWinner(userWin,userChoice,compChoice);
        }

}

choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
       const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});
