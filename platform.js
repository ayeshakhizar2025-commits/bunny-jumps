export default class Platform {
    constructor(x, y, type = "normal") {
        this.x = x;
        this.y = y;
        this.width = 85;
        this.height = 15;
        this.type = type;
        this.active = true;
        this.speed = 2;

        // Breaking platform properties
        this.broken = false;
        this.leftPieceX = x;
        this.rightPieceX = x + this.width / 2;
        this.pieceY = y;
        this.pieceSpeed = 2;
        this.pieceFallSpeed = 1;
    }

    update() {
        // Move broken pieces
        if (this.broken) {
            this.leftPieceX -= this.pieceSpeed;
            this.rightPieceX += this.pieceSpeed;
            this.pieceY += this.pieceFallSpeed;
            this.pieceFallSpeed += 0.2;

            if (this.pieceY > 520) {
                this.active = false;
            }
            return;
        }

        // Move moving platforms
        if (this.type === "moving") {
            this.x += this.speed;

            if (this.x <= 0 || this.x + this.width >= 400) {
                this.speed *= -1;
            }
        }
    }

    // Break platform into two pieces
    breakPlatform() {
        if (this.type === "breaking" && !this.broken) {
            this.broken = true;
        }
    }

    draw() {
        if (!this.active) return;

        noStroke();

        // Draw two broken pieces
        if (this.broken) {
            fill(255, 150, 70);
            rect(this.leftPieceX, this.pieceY, this.width / 2 - 2, this.height, 5);
            rect(this.rightPieceX, this.pieceY, this.width / 2 - 2, this.height, 5);
            return;
        }

        // Platform colors
        if (this.type === "moving") {
            fill(100, 200, 255);
        } else if (this.type === "breaking") {
            fill(255, 150, 70);
        } else {
            fill(120, 230, 170);
        }

        rect(this.x, this.y, this.width, this.height, 8);
    }
}