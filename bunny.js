export default class Bunny {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.width = 54;
        this.height = 65;

        this.velocityY = 0;
        this.gravity = 0.35;
        this.jumpPower = -10;
        this.speed = 5;
    }

    update() {
        this.velocityY += this.gravity;
        this.y += this.velocityY;
    }

    jump() {
        this.velocityY = this.jumpPower;
    }

    move(direction) {
        this.x += direction * this.speed;
        this.x = constrain(this.x, 0, 400 - this.width);
    }

    draw() {
        push();
        translate(this.x, this.y);
        noStroke();

        // Ears
        fill(255);
        ellipse(16, 13, 17, 39);
        ellipse(38, 13, 17, 39);

        fill(255, 145, 180);
        ellipse(16, 13, 8, 28);
        ellipse(38, 13, 8, 28);

        // Tail
        fill(245);
        ellipse(52, 48, 16, 16);

        // Body
        fill(255);
        ellipse(27, 44, 43, 38);

        // Feet
        fill(255);
        ellipse(15, 59, 20, 12);
        ellipse(39, 59, 20, 12);

        // Head
        fill(255);
        ellipse(27, 28, 43, 39);

        // Cheeks
        fill(255, 175, 195);
        ellipse(13, 34, 10, 7);
        ellipse(41, 34, 10, 7);

        // Eyes
        fill(40, 35, 50);
        ellipse(19, 26, 5, 7);
        ellipse(35, 26, 5, 7);

        // Eye shine
        fill(255);
        ellipse(20, 24, 2, 2);
        ellipse(36, 24, 2, 2);

        // Nose
        fill(255, 110, 150);
        ellipse(27, 33, 6, 5);

        // Mouth
        stroke(100, 75, 85);
        strokeWeight(1.5);
        line(27, 35, 27, 38);
        line(27, 38, 23, 40);
        line(27, 38, 31, 40);

        pop();
    }
}