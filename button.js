export default class Button {
    constructor(x, y, width, height, text) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.text = text;
    }

    draw() {
        rectMode(CORNER);
        noStroke();
        fill(255, 170, 190);
        rect(this.x, this.y, this.width, this.height, 12);

        fill(30, 40, 80);
        textAlign(CENTER, CENTER);
        textSize(20);
        text(
            this.text,
            this.x + this.width / 2,
            this.y + this.height / 2
        );
    }

    isClicked(mx, my) {
        return mx >= this.x &&
            mx <= this.x + this.width &&
            my >= this.y &&
            my <= this.y + this.height;
    }
}