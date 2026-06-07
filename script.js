let score = 0;
let gameStarted = false;
let heartInterval;

const scoreBox = document.getElementById("score");
const messageBox = document.getElementById("messageBox");
const gameArea = document.getElementById("gameArea");
const startBtn = document.getElementById("startBtn");

function startGame(){
  if(gameStarted) return;

  gameStarted = true;
  score = 0;
  scoreBox.innerHTML = "Score: 0";
  messageBox.innerHTML = "Catch the hearts before they disappear ❤️";
  startBtn.innerHTML = "Game Started 🎮";

  heartInterval = setInterval(createHeart, 900);
}

function createHeart(){
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.innerHTML = ["❤️","💖","💕","💗"][Math.floor(Math.random()*4)];

  heart.style.left = Math.random() * 85 + 5 + "vw";
  heart.style.top = Math.random() * 65 + 25 + "vh";

  heart.onclick = function(){
    score++;
    scoreBox.innerHTML = `Score: ${score}`;
    createSpark(heart.style.left, heart.style.top);
    heart.remove();
    updateMessage();
  };

  gameArea.appendChild(heart);

  setTimeout(()=>{
    heart.remove();
  },1800);
}

function updateMessage(){
  if(score === 5){
    messageBox.innerHTML = "5 hearts caught! Shree, your smile is already winning ❤️";
  }

  if(score === 10){
    messageBox.innerHTML = "10 hearts caught! Every heart here is a tiny wish for you 💖";
  }

  if(score === 15){
    messageBox.innerHTML = "15 hearts caught! You just unlocked the secret level ✨";
  }

  if(score === 20){
    clearInterval(heartInterval);
    messageBox.innerHTML = "Secret Message ❤️ Shree, this game has one simple meaning: every heart I caught here is one more reason to make you smile before your birthday.";
    startBtn.innerHTML = "Completed 💖";
  }
}

function createSpark(x,y){
  const spark = document.createElement("div");
  spark.className = "spark";
  spark.innerHTML = "✨";

  spark.style.left = x;
  spark.style.top = y;

  document.body.appendChild(spark);

  setTimeout(()=>{
    spark.remove();
  },1200);
}