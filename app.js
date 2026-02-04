let userScore = 0;
let compScore = 0;

const selects = document.querySelectorAll(".select"); // Use querySelectorAll for multiple selects
const msg = document.querySelector("#msg")
const userScorePara =document.querySelector("#user-score")
const compScorePara =document.querySelector("#comp-score")
const compSelect = ()=>{
    const options = ["rock","paper","scissors"];
    const rIdex = Math.floor(Math.random()*3);
    return options[rIdex];

}
const drawGame = ()=>{
   
    msg.innerText="Game Draw!";
    msg.style.backgroundColor = "#081b31";
}
const showWinner = (userWin,userSelect,getcompSelect)=>{
    if(userWin){
        userScore++;
        userScorePara.innerText =userScore;
        console.log("You Win")
        msg.innerText=`You Win! Your ${userSelect} beats ${getcompSelect}`;
        msg.style.backgroundColor = "green";
    }
    else{
        compScore++;
        compScorePara.innerText = compScore;
       
        msg.innerText=`You Lose!  ${getcompSelect} beats  your ${userSelect}`;;
        msg.style.backgroundColor = "red";
    }

}
const playGame = (userSelect)=>{
  
    const getcompSelect = compSelect();
   
    if(userSelect === getcompSelect){
        drawGame();
    } 
    else{
        let userWin = true;
        if(userSelect === "rock"){
            userWin = getcompSelect === "paper" ? false:true;
        }     else if(userSelect === "paper"){
            userWin = getcompSelect === "scissors"? false : true;
        }else{
            userWin = getcompSelect==="rock" ? false:true;
        }
        showWinner(userWin,userSelect,getcompSelect);
    }
};




selects.forEach((select) => {
    select.addEventListener("click", () => {
        const userSelect = select.getAttribute("id");
        // console.log("Selection was clicked:", userSelect); // Fixed typo (choiceId -> selectId)
        playGame(userSelect);

    });
});
