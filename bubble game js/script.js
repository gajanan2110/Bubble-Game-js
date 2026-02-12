var timer = 6;
var score = 0;
var newhit = 0;

function increaseScore(){
    score += 10;
    document.querySelector("#gscore").textContent = score;
}

function getNewHit(){
    newhit = Math.floor(Math.random()*10);
    document.querySelector("#hit").textContent = newhit;
}

function makeBubble(){
    var clutter = "";

for(var i = 1; i <=132; i++){
    var rn = Math.floor(Math.random()*10)
    clutter += `<div class="bubble">${rn}</div>`;
}

document.querySelector("#pbtm").innerHTML = clutter;
}


function runTimer(){
    var timerint = setInterval(function(){
        if(timer > 0){
            timer--;
            document.querySelector("#timerval").textContent = timer;
        } 
        else{
            clearInterval(timerint);
            document.querySelector("#pbtm").innerHTML = `<h3>Game-over <br/><h1>Your Score is ${score}<h1/></h3>`
        }
    },1000)
}

document.querySelector("#pbtm").addEventListener("click",function(dets){
   var clickedvalue = Number(dets.target.textContent);
   if(clickedvalue === newhit){
    increaseScore();
    getNewHit();
    makeBubble();
   }
})

getNewHit();
runTimer();
makeBubble();