import Bunny from "./bunny.js";
import Platform from "./platform.js";
import Button from "./button.js";

let bunny;
let platforms = [];
let startButton;
let restartButton;

let gameState = "start";
let score = 0;
let lives = 3;
let lastPlatformX = 155;
let generatedPlatformCount = 0;

const platformSequence = [
    "normal",
    "moving",
    "normal",
    "breaking",
    "normal",
    "normal",
    "dangerous",
    "normal",
    "moving",
    "normal",
    "breaking",
    "normal",
    "normal",
    "dangerous"
];

function setup() {
    createCanvas(400, 500);

    startButton = new Button(125, 300, 150, 50, "START");
    restartButton = new Button(125, 300, 150, 50, "RESTART");

    resetGame();
}

// HORROR BACKGROUND
function drawHorrorBackground() {
    background(12, 7, 28);

    // Dark purple sky
    noStroke();
    fill(35, 12, 48);
    rect(0, 0, 400, 500);

    fill(55, 15, 55, 100);
    ellipse(200, 150, 400, 300);

    // Stars
    fill(255, 220, 230);
    for (let i = 0; i < 35; i++) {
        let x = (i * 73 + 19) % 400;
        let y = (i * 47 + 13) % 210;
        ellipse(x, y, 2, 2);
    }

    // Blood red moon
    fill(120, 10, 30);
    ellipse(315, 95, 85, 85);

    fill(190, 25, 45);
    ellipse(315, 95, 68, 68);

    // Moon shadows
    fill(110, 10, 30, 120);
    ellipse(295, 80, 18, 15);
    ellipse(335, 110, 20, 17);
    ellipse(322, 75, 12, 10);

    // Distant mountains
    fill(25, 9, 35);
    triangle(0, 360, 90, 190, 190, 360);
    triangle(100, 360, 235, 205, 360, 360);
    triangle(260, 360, 350, 220, 440, 360);

    // Haunted castle
    fill(8, 5, 17);
    rect(245, 245, 110, 125);
    rect(265, 210, 25, 160);
    rect(310, 190, 30, 180);

    // Castle towers
    triangle(260, 210, 277, 170, 295, 210);
    triangle(305, 190, 325, 145, 345, 190);
    triangle(340, 245, 355, 210, 370, 245);

    // Castle windows
    fill(180, 15, 35);
    rect(273, 240, 10, 20);
    rect(318, 225, 12, 22);
    rect(320, 275, 12, 22);
    rect(270, 295, 10, 20);

    // Ground mountains
    fill(15, 5, 25);
    triangle(0, 500, 0, 390, 100, 500);
    triangle(100, 500, 230, 380, 350, 500);
    triangle(290, 500, 400, 385, 400, 500);

    // Spooky fog
    fill(150, 100, 160, 25);
    ellipse(70, 390, 180, 25);
    ellipse(280, 420, 220, 30);
    ellipse(180, 465, 250, 20);
}

function resetGame() {
    bunny = new Bunny(180, 350);

    platforms = [
        new Platform(155, 430, "normal"),
        new Platform(95, 340, "normal"),
        new Platform(170, 250, "moving"),
        new Platform(105, 160, "dangerous"),
        new Platform(220, 160, "normal"),
        new Platform(165, 70, "normal")
    ];

    lastPlatformX = 165;
    generatedPlatformCount = 0;
    score = 0;
    lives = 3;
}

function draw() {
    drawHorrorBackground();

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
    text("Avoid dangerous red platforms!", 200, 260);

    startButton.draw();
}

function createNextPlatform(platform) {
    let highestY = Math.min(...platforms.map(p => p.y));

    let possiblePositions = [
        lastPlatformX - 50,
        lastPlatformX - 35,
        lastPlatformX + 35,
        lastPlatformX + 50
    ];

    possiblePositions = possiblePositions.filter(
        x => x >= 0 && x <= 315
    );

    let newX;

    if (possiblePositions.length > 0) {
        newX = random(possiblePositions);
    } else {
        newX = constrain(lastPlatformX, 0, 315);
    }

    let newY = highestY - random(85, 95);

    let type = platformSequence[
        generatedPlatformCount % platformSequence.length
    ];

    generatedPlatformCount++;

    platform.reset(newX, newY, type);
    lastPlatformX = newX;

    // Every dangerous platform gets a nearby safe alternative
    if (type === "dangerous") {
        let safeX = newX + 105;

        if (safeX > 315) {
            safeX = newX - 105;
        }

        safeX = constrain(safeX, 0, 315);

        let safePlatform = platforms.find(
            p => p !== platform && p.y > 500
        );

        if (safePlatform) {
            safePlatform.reset(safeX, newY, "normal");
        } else {
            platforms.push(
                new Platform(safeX, newY, "normal")
            );
        }
    }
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

        let oldBottom = oldY + bunny.height;
        let newBottom = bunny.y + bunny.height;

        if (
            platform.active &&
            !platform.broken &&
            bunny.velocityY > 0 &&
            oldBottom <= platform.y &&
            newBottom >= platform.y &&
            bunny.x + bunny.width > platform.x &&
            bunny.x < platform.x + platform.width
        ) {
            bunny.y = platform.y - bunny.height;
            score += 10;

            if (platform.type === "dangerous") {
                lives--;

                if (lives <= 0) {
                    lives = 0;
                    gameState = "over";
                    break;
                }
            }

            bunny.jump();

            if (platform.type === "breaking") {
                platform.breakPlatform();
            }
        }
    }

    if (gameState === "over") {
        return;
    }

    // Camera scrolling
    if (bunny.y < 200 && bunny.velocityY < 0) {
        let difference = 200 - bunny.y;
        bunny.y = 200;

        for (let platform of platforms) {
            platform.y += difference;

            if (platform.broken) {
                platform.pieceY += difference;
            }

            if (platform.y > 500) {
                createNextPlatform(platform);
            }
        }

        score += Math.floor(difference);
    }

    for (let platform of platforms) {
        platform.draw();
    }

    bunny.draw();

    // Score
    fill(255);
    textAlign(LEFT);
    textSize(18);
    text("Score: " + score, 15, 25);

    // Lives
    textAlign(RIGHT);
    fill(255, 90, 110);
    text("Lives: " + "♥ ".repeat(lives), 385, 25);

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
    if (
        gameState === "start" &&
        startButton.isClicked(mouseX, mouseY)
    ) {
        resetGame();
        bunny.jump();
        gameState = "playing";
    } else if (
        gameState === "over" &&
        restartButton.isClicked(mouseX, mouseY)
    ) {
        resetGame();
        bunny.jump();
        gameState = "playing";
    }
}