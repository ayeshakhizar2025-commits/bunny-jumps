
import Bunny from "./bunny.js";
import Platform from "./platform.js";
import Button from "./button.js";

let bunny;
let platforms = [];
let startButton;
let restartButton;

let gameState = "start";
let score = 0;

function setup() {
    createCanvas(400, 500);

    startButton = new Button(125, 300, 150, 50, "START");
    restartButton = new Button(125, 300, 150, 50, "RESTART");

    resetGame();
}

function resetGame() {
    bunny = new Bunny(180, 350);

    platforms = [
        new Platform(150, 430),
        new Platform(40, 340, "moving"),
        new Platform(250, 250, "breaking"),
        new Platform(100, 160),
        new Platform(280, 70, "moving")
    ];

    score = 0;
}

function draw() {
    background(15, 35, 85);

    if (gameState === "start") {
        drawStartScreen();
    } else if (gameState === "playing") {
        playGame();
    } else if (gameState === "over") {
        drawGameOver();
    }
}

function drawStartScreen() {
    fill(255);
    textAlign(CENTER);
    textSize(32);
    text("BUNNY SKY JUMP", 200, 180);

    textSize(16);
    text("Jump as high as you can!", 200, 230);

    startButton.draw();
}

function playGame() {
    if (keyIsDown(LEFT_ARROW) || keyIsDown(65)) {
        bunny.move(-1);
    }

    if (keyIsDown(RIGHT_ARROW) || keyIsDown(68)) {
        bunny.move(1);
    }

    let oldY = bunny.y;

    bunny.update();

    for (let platform of platforms) {
        platform.update();

        if (
            platform.active &&
            !platform.broken &&
            bunny.velocityY > 0 &&
            oldY + bunny.height <= platform.y &&
            bunny.y + bunny.height >= platform.y &&
            bunny.x + bunny.width > platform.x &&
            bunny.x < platform.x + platform.width
        ) {
            bunny.jump();
            score += 10;

            if (platform.type === "breaking") {
                platform.breakPlatform();
            }
        }
    }

    if (bunny.y < 200 && bunny.velocityY < 0) {
        let difference = 200 - bunny.y;
        bunny.y = 200;

        for (let platform of platforms) {
            platform.y += difference;

            if (platform.y > 500 && !platform.broken) {
                platform.y = 0;
                platform.x = random(0, 315);
                platform.active = true;
            }
        }

        score += Math.floor(difference);
    }

    for (let platform of platforms) {
        platform.draw();
    }

    bunny.draw();

    fill(255);
    textAlign(LEFT);
    textSize(18);
    text("Score: " + score, 15, 25);

    if (bunny.y > height) {
        gameState = "over";
    }
}

function drawGameOver() {
    fill(255);
    textAlign(CENTER);
    textSize(36);
    text("GAME OVER", 200, 190);

    textSize(20);
    text("Score: " + score, 200, 240);

    restartButton.draw();
}

function mousePressed() {
    if (gameState === "start" &&
        startButton.isClicked(mouseX, mouseY)) {
        resetGame();
        bunny.jump();
        gameState = "playing";
    } else if (gameState === "over" &&
        restartButton.isClicked(mouseX, mouseY)) {
        resetGame();
        bunny.jump();
        gameState = "playing";
    }
}