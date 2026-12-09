 class BUNNY {
    constructor(x, y) {
        this.x =x;
        this.y =y;
        this.speedY = -12;
        this.gravity = 0.2;
    }
 } 
 class PLATFORM {
       constructor(x, y, breaking, dangerous = false) {
        this.x = x;
        this.y = y;
        this.breaking = breaking;
        this.dangerous = dangerous;
       }
 }
 function drawCloud(x, y) {
    noStroke();
    fill(255);
  ellipse(x + 20, y + 8, 35, 25);
    ellipse(x + 45, y, 45, 35);
    ellipse(x + 75, y + 8, 35, 25);
    ellipse(x + 95, y + 12, 30, 20);

    rect(x + 18, y + 8, 82, 18, 12);
}
 let gameState = "start";
 let bunny = new BUNNY(100, 180);
 let platformWidth = 120;
 let platformBroken = false;
 let pieces = [];
 let gameOver = false;
 let platforms = [
   new PLATFORM(120, 400, false),
   new PLATFORM(250, 350, true),
   new PLATFORM(140, 260, false),
   new PLATFORM(20, 180, false)
 ];
 let movingPlatformSpeed = 2;
 let scrollSpeed = 2;
 let gameFrames = 0;
 let coins = [];
 let coinScore = 0;
 let bonusCoins = [];
 let platformsLanded = 0;
 let dangerousLandings = 0;
 let nextDangerousAt = 11;
 let lives = 3;
 function setup() {
  createCanvas(400, 500);
 }
 function draw() {
 //Blue background
 background(15, 35, 85);
 drawMountains();
 if (gameState === "over") {
     background(15, 35, 85);
     fill(255, 0, 0);
     textSize(40);
     textAlign(CENTER);
     text("GAME OVER", 200, 200);
     fill(255);
     rect(100, 220, 200, 65, 10);
     fill(0);
     textSize(22);
     textAlign(CENTER);
     text("Coins: " + coinScore, 200, 260);
     fill(0, 180, 0);
     rect(130, 320, 140, 55);
     fill(255);
     textSize(25);
     text("RESTART", 200, 355);
     return;
 }
 if (gameState === "start") {
    background(15, 35, 85);
    fill(255);
    textSize(35);
    textAlign(CENTER);
    text("BUNNY JUMP", 200, 180);
    fill(0, 180, 0);
    rect(130, 250,140,55);
    fill(255);
    textSize(25);
    text("START", 200, 285);
    return;
 }
    gameFrames++;
    if (platformsLanded >= 7) {
    let platform = random(platforms);
    bonusCoins.push({
        x: platform.x + 60,
        y: platform.y - 40
    });
     platformsLanded = 0;
 }
 for (let i = coins.length - 1; i >= 0; i--) {
    let coin = coins[i];

    if (
        coin.x > bunny.x + 55 &&
        coin.x < bunny.x + 145 &&
        coin.y > bunny.y + 30 &&
        coin.y < bunny.y + 240
    ) {
        coinScore++;
        coins.splice(i, 1);
    }
}
   for (let i = bonusCoins.length - 1; i >= 0; i--) {
    let coin = bonusCoins[i];

    if (dist(bunny.x + 100, bunny.y + 175, coin.x, coin.y) < 45) {
        coinScore += 5;
        bonusCoins.splice(i, 1);
    }
 }
    if (frameCount % 120 === 0) {
        let platform = random(platforms);
        coins.push({
            x: platform.x + random(20, 100),
            y: platform.y -35
        });
    }
    if (gameFrames % 600 === 0 && scrollSpeed < 5) {
        scrollSpeed = scrollSpeed + 0.3;
 }
 for (let platform of platforms) {
    if (platform.dangerous) {
        fill(100, 100, 120);
    } else {
        fill(255);
    }
     drawCloud(platform.x, platform.y);
 }
 for (let i = pieces.length - 1; i >= 0; i--) {
    let piece = pieces[i];
    fill(0, 180, 0);
    rect(piece.x, piece.y, piece.w, piece.h);
    piece.y = piece.y + piece.speed;
     if (piece.y > 500) {
        pieces.splice(i, 1);
    }
 }
 platforms[1].x= platforms[1].x + movingPlatformSpeed;
 if (platforms[1].x > 280 || platforms[1].x < 0) {
     movingPlatformSpeed = -movingPlatformSpeed;
 }
 for (let platform of platforms) {
     if (platform.y > 500) {
         let highestY = platforms[0].y;
         for (let p of platforms) {
            if (p.y < highestY) {
               highestY = p.y;
            }
         }
         platform.y = highestY - random(120, 180);
         platform.dangerous = false;

      if (dangerousLandings >= nextDangerousAt) {
         platform.dangerous = true;
         dangerousLandings = 0;
         nextDangerousAt = 18;
         }
         platform.x = random(0, 280);
         platform.breaking = random() < 0.35;
     }
 }
 bunny.speedY = bunny.speedY + bunny.gravity;
 bunny.y = bunny.y + bunny.speedY;
 if (bunny.y > 500) {
     gameState = "over";
 }
 if (bunny.y < 50) {
    for (let platform of platforms) {
        platform.y = platform.y + scrollSpeed;
    }
    for (let coin of coins) {
        coin.y = coin.y + scrollSpeed;
    }
    for (let coin of bonusCoins) {
    coin.y = coin.y + scrollSpeed;
 }
    bunny.y = 50;
 }
 for (let i = platforms.length -1; i >= 0; i--) {
    let platform = platforms[i];
     if (bunny.speedY > 0 &&
         bunny.y + 228.75 >= platform.y &&
         bunny.y + 228.75 - bunny.speedY <= platform.y &&
         bunny.x + 141.25 >= platform.x &&
         bunny.x + 58.75 <= platform.x + platformWidth) {
         bunny.y = platform.y - 228.75;
         bunny.speedY = -12;
         platformsLanded++;
         dangerousLandings++;
         if (platform.dangerous) {
    lives--;
    platform.y = 600;

    if (lives <= 0) {
        gameState = "over";
    }
 }
         if (platform.breaking) {
             pieces.push(
                {x: platform.x, y: platform.y, w: 40, h:15, speed: 3},
                {x: platform.x + 40, y: platform.y, w:40, h:15, speed: 4},
                {x: platform.x + 80, y: platform.y, w: 40, h:15, speed:5}
             );
             platform.y = 600;
         }
        }
 }
 bunny.x = constrain(bunny.x, 0, 335);
 drawCoins();
 drawBonusCoins();
 fill(255, 215, 0);
 textSize(22);
 textAlign(LEFT);
 text("Coins: " + coinScore, 15, 30);
 fill(255, 0, 0);
 text("Lives: " + lives, 280, 30);
 push();
 translate(bunny.x, bunny.y);
 scale(0.5);
 // Bunny ears
 fill(255);
 ellipse(160, 140, 45, 130);
 ellipse(240, 140, 45, 130);
 // Pink inside ears
 fill(255, 180, 190);
 ellipse(160, 140, 22, 100);
 ellipse(240, 140, 22, 100);
 // Bunny body
 fill(255);
 ellipse(200, 370, 130, 160);
 // Bunny head
 ellipse(200, 250, 150, 140);
 // Eyes
 fill(0);
 ellipse(175, 240, 12, 16);
 ellipse(225, 240, 12, 16);
 // Nose
 fill(255, 120, 150);
 ellipse(200, 265, 18, 13);
 // Mouth
 stroke(0);
 line(200, 270, 200, 280);
 line(200, 280, 190, 285);
 line(200, 280, 210, 285);
 // Cheeks
 noStroke();
 fill(255, 190, 200);
 ellipse(155, 270, 25, 15);
 ellipse(245, 270, 25, 15);
 // Feet
 fill(255);
 ellipse(160, 440, 65, 35);
 ellipse(240, 440, 65, 35);
 // Arms
 ellipse(135,350, 35, 75);
 ellipse(265, 350, 35, 75);
 pop();
 }
 function drawCoins() {
    for (let coin of coins) {
        fill(255, 215, 0);
        stroke(255, 180, 0);
        ellipse(coin.x, coin.y, 22, 22);
        fill(255, 255, 150);
        noStroke();
        ellipse(coin.x - 5, coin.y -5, 6, 6);
    } 
    }  
 function drawBonusCoins() {
    for (let coin of bonusCoins) {
        fill(255, 215, 0);
        stroke(255, 140, 0);
        ellipse(coin.x, coin.y, 32, 32);
        fill(255, 255, 150);
        noStroke();
        ellipse(coin.x - 7, coin.y - 7, 9, 9);
    }
 }
 function keyPressed() {
    if (keyCode === LEFT_ARROW) {
        bunny.x = bunny.x - 30;
    }
    if (keyCode === RIGHT_ARROW) {
        bunny.x = bunny.x + 30;
    }
 } 
 function mousePressed() {
   if (gameState === "start" &&
      mouseX > 130 && mouseX < 270 &&
      mouseY > 250 && mouseY < 305) {
      gameState = "play";
      }
   if (gameState === "over" &&
      mouseX > 130 && mouseX < 270 &&
      mouseY > 320 && mouseY < 375) {
      bunny.x = 100;
      bunny.y = 180;
      bunny.speedY = -12;
      platforms = [
        new PLATFORM(120, 400, false),
        new PLATFORM(250, 350, true),
        new PLATFORM(140, 260, false),
        new PLATFORM(20, 180, false)
      ];
      movingPlatformSpeed = 2;
      scrollSpeed = 2;
      gameFrames = 0;
      coins = [];
      bonusCoins = [];
      platformsLanded = 0;
      dangerousLandings = 0;
      nextDangerousAt = 11;
      pieces = [];
      coinScore = 0;
      lives = 3;
      gameState = "play";
      }
 }
 function drawMountains() {
    noStroke();

    fill(45, 65, 120);
    triangle(0, 300, 100, 120, 200, 300);
    triangle(130, 300, 270, 100, 400, 300);

    fill(255);
    triangle(75, 165, 100, 120, 125, 165);
    triangle(240, 145, 270, 100, 300, 145);
}

 
