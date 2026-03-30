let userSeq=[];
let gameSeq=[];
let started=false;
let level=0;
let h2=document.querySelector('h2');
let btns=["yellow","green","purple","red"];
let textSco=document.querySelector('.high-score h1')
let highSco=0;


document.addEventListener('keypress',function(){
    if(started==false){
        console.log("game started");
        started=true;
        levelup();
    }
});

function levelup(){
    userSeq=[];
    level++;
    h2.innerText=`Level ${level}`;
    let redIdx=Math.floor(Math.random()*4);
    let redCol=btns[redIdx];
    let redBtn=document.querySelector(`.${redCol}`);
    gameSeq.push(redCol);
    gameflash(redBtn);
}


function gameflash(btn){
    btn.classList.add("gameflash");
    setTimeout(function(){
        btn.classList.remove("gameflash");
    },250);
}

let allbtn=document.querySelectorAll('.btn');
for(btn of allbtn){
    btn.addEventListener('click',keypress);
}

function keypress(){
    let btn=this;
    userflash(btn);
    let userCol=btn.getAttribute('id');
    userSeq.push(userCol);
    checkAns(userSeq.length-1);
}

function userflash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    },250);
}


function checkAns(idx){
    if(gameSeq[idx]===userSeq[idx]){
        if(gameSeq.length===userSeq.length){
            setTimeout(levelup,1000);
        }
    }
    else{
        if(highSco<level){
            highSco=level;
            textSco.innerText=`HighScore: ${highSco}`;
        }
        h2.innerHTML=`Game over!! your score is <b>${level}</b> <br>Press any key to start Game`;
         document.querySelector('body').style.backgroundColor='red';
        setTimeout(function(){
            document.querySelector('body').style.backgroundColor='white';
        },150);
        reset();
    }
}

function reset(){
    started=false;
    level=0;
    gameSeq=[];
    userSeq=[];
}







