/* VARIABLES */
let player, walls,enemies,resources;
let score = 0;
let screen =0;
let startButton;
let timer = 20;
let timerStart = 0;
let gameOver = false;

/* PRELOAD LOADS FILES */
function preload(){
  
}

/* SETUP RUNS ONCE */
function setup() {
  createCanvas(600,500);
  background("darkblue");

  showIntroScreen();
}


/* DRAW LOOP REPEATS */
function draw() {
  if (screen === 0){
    if (startButton.mouse.presses()){
      screen = 1;
      startButton.pos = {x: -500, y: -500};
      setupGame();
    }
  }

  else if(screen === 1){
    background("darkblue");

  player.vel.x = 0;
  player.vel.y = 0;

  movePlayer();
  player.collide(walls);
    
  for (let r of resources) {
   if (player.overlaps(r)) {
      collectResource(player, r);
   }
 }
// Enemy
  for(let e of enemies){
    if (player.overlaps(e)){
      touchEnemy(player,e);
    }
  }
    let timeLeft = timer - floor((frameCount - timerStart) / 60);
    if (timeLeft <= 0) {
      timeLeft = 0;
      gameOver = true;
      screen = 3;
    }

    fill("white");
    textSize(20);
    text("Time: " + timeLeft + "s", 480, 30);
  
    walls.draw();
  resources.draw();
  enemies.draw();
  player.draw();
  
  fill("white");
  textSize(20);
  text("Score: " + score, 20, 30);

    if (resources.length < 3 && score < 10){
    spawnResource();
   }

    if(enemies.length < 3){
      spawnEnemy();
    }
    if (score >= 10){
      screen = 2;
    }
 }
 else if (screen === 2){
   showWinScreen();
 }
  else if (screen === 3) {
    showGameOverScreen();
  }

}
/* FUNCTIONS */
function movePlayer(){
  if (kb.pressing("left")) {
    player.vel.x = -2;
  } else if (kb.pressing("right")) {
    player.vel.x = 3;
  } else if (kb.pressing("up")) {
    player.vel.y = -2;
  } else if (kb.pressing("down")) {
    player.vel.y = 3;
  }
}
function collectResource(player, resource) {
  resource.remove(); 
  score += 1;        
}

function touchEnemy(player,enemy){
  enemy.remove();
  score -= 1;
  if (score < 0) score = 0;

}

function spawnResource() {
  let r = new Sprite(random(100, 500), random(100, 400), 20, 20);
  r.color = "yellow";
  r.layer = 1;
  resources.add(r);
}
function spawnEnemy() {
  let e = new Sprite(random(100, 500), random(100, 400), 25, 25);
  e.color = "red";
  e.layer = 1;
  enemies.add(e);
}

function showIntroScreen() {
  fill("white");
  textSize(35);
  textAlign(CENTER);
  text("Maze Collector Game", width / 2, 100);

  textSize(16);
  text("Use arrow keys to move. Collect 10 yellow squares \n in under 20 second to win.Avoid enemies.🤑", width / 2, 170);

  startButton = new Sprite(width / 2, 300, 150, 60, "k");
  startButton.color = "white";
  startButton.textColor = "black";
  startButton.textSize = 18;
  startButton.text = "Click to Start";
}
  function setupGame() {
    walls = new Group();
    enemies = new Group();
    resources = new Group();

    // Maze walls 
    walls.add(new Sprite(150, 20, 300, 40));
    walls.add(new Sprite(20, 230, 40, 200));
    walls.add(new Sprite(410, 450, 20, 100));
    walls.add(new Sprite(260, 110, 20, 160));
    walls.add(new Sprite(100, 150, 100, 20));
    walls.add(new Sprite(300, 250, 100, 20));
    walls.add(new Sprite(200, 420, 20, 80));
    walls.add(new Sprite(370, 100, 20, 120));

    for (let wall of walls) {
      wall.static = true;
    }

    player = new Sprite(200, 370, 30, 30);
    player.rotationLock = true;

    
    for (let i = 0; i < 5; i++) {
      spawnResource();
    }
    for(let i = 0; i< 3; i++){
      spawnEnemy();
    }

    timeStart = frameCount;
    gameOver = false;
  }

    function showWinScreen() {
     background("darkblue");
     fill("white");
     textSize(35);
     textAlign(CENTER);
     text("🏆 You Collected All Resources! 🏆", width / 2, height / 2 - 50);
     textSize(20);
     text("Score: " + score, width / 2, height / 2 + 10);
     text("Refresh to play again", width / 2, height / 2 + 50);
    }
function showGameOverScreen() {
  background("darkred");
  fill("white");
  textSize(35);
  textAlign(CENTER);
  text("😡 Time's Up! 😡", width / 2, height / 2 - 50);
  textSize(20);
  text("Score: " + score, width / 2, height / 2 + 10);
  text("Refresh to try again", width / 2, height / 2 + 50);
}