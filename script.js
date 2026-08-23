let userscore = 0;
let compscore = 0;

const choices = document.querySelectorAll(".choice");
const msg= document.querySelector("#msg");

const userscorepara=document.querySelector("#user");
const compscorepara=document.querySelector("#comp");

const gencomputerchoice = () => {
    const options =["rock", "paper","sissors"];
    const randidx = Math.floor(Math.random() *3 );
    return options[randidx];
};
const drawgame =() => {
    msg.innerText ="It was a Draw";
     msg.style.backgroundColor = "yellow";
     msg.style.color = "black";
};
const showwinner = (userwin,userchoice, compchoice) => {
    if(userwin){
        userscore++;
        userscorepara.innerText =userscore;
        msg.innerText = ` You won the game!!
          ${userchoice} beats ${compchoice}`;
        msg.style.backgroundColor = " green";
        msg.style.color = "white";
    }else{
        compscore++;
        compscorepara.innerText =compscore;
        msg.innerText = `You lost the game, ${compchoice} beats ${userchoice}` ;
         msg.style.backgroundColor = "purple";
         msg.style.color = "white";
    }
};
const playgame = (userchoice) => {
    console.log("user choosed =", userchoice);
    const compchoice = gencomputerchoice();
    if(userchoice === compchoice){
        drawgame();
    } else {
        let userwin = true;
        if(userchoice === "rock"){
            userwin = compchoice === "paper" ? false : true ;
        }else if ( userchoice === "paper") {
            userwin = compchoice === "sissors" ?false : true ;
        }else { 
                userwin = compchoice === "rock" ? false : true ;
        
        }
        showwinner(userwin ,userchoice,compchoice );
    }
};
choices.forEach((choice) => {
    choice.addEventListener("click",() =>{
        const userchoice = choice.getAttribute("id");
        
        playgame(userchoice);
    } );
});
