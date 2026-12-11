
export default class Bunny {
    x;
    y;
    speedY;
    gravity;

    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.speedY = -12;
        this.gravity = 0.2;
    }

    jump() {
        this.speedY = -12;
    }

    fall() {
        this.speedY += this.gravity;
        this.y += this.speedY;
    }

    draw() {
        push();
        translate(this.x, this.y);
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
        ellipse(135, 350, 35, 75);
        ellipse(265, 350, 35, 75);

        pop();
    }
}