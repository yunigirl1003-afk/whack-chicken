const board = document.querySelector("#board");
const scoreText = document.querySelector("#score");
const timeText=document.querySelector("#time");
const message=document.querySelector("#message");
const startButton=document.querySelector("#start");

let current;
let score;
let timeLeft;
let popTimer;
let clockTimer;

const chickens=[];

for (let i=0;i<9;i++){
    const hole=document.createElement("div");
    hole.className=("hole");

    const chicken=document.createElement("img");
    chicken.src="chicken.png";
    chicken.className="chicken";


    hole.append(chicken);
    board.append(hole);
    chickens.push(chicken);

    chicken.addEventListener("click",function(){
        if (i===current){
            score=score+1;
            current=-1;
            render();
        }
    });
}

function render(){
    for (let i=0;i<9;i++){
        chickens[i].classList.toggle("up",i===current);
    }
    scoreText.textContent=score;
    timeText.textContent=timeLeft;
}

function popUp(){
    current=Math.floor(Math.random()*9);
    render();
}

function tick(){
    timeLeft=timeLeft-1;
    if (timeLeft<=0){
        endGame();
    }
    render();
}

function startGame(){
    score=0;
    timeLeft=30;
    message.textContent="";
    startButton.disabled=true;
    popTimer=setInterval(popUp,800);
    clockTimer=setInterval(tick,1000);
    render();
}

startButton.addEventListener("click",startGame);

function endGame(){
    clearInterval(popTimer);
    clearInterval(clockTimer);
    current=-1;
    startButton.disabled=false;
    message.textContent="時間到！你得了"+score+"分";
}