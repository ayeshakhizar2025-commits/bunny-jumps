export default class Platform {
    constructor(x, y, type = "normal") {
        this.width = 85;
        this.height = 15;
        this.reset(x, y, type);
    }

    reset(x, y, type = "normal") {
        this.x = x;
        this.y = y;
        this.type = type;
        this.active = true;
        this.broken = false;

        this.speed = 2;

        this.leftPieceX = x;
        this.rightPieceX = x + this.width / 2;
        this.pieceY = y;

        this.pieceSpeed = 1.2;
        this.pieceFallSpeed = 0;
        this.breakTimer = 0;
    }

    update() {
        if (this.broken) {
            this.breakTimer++;

            if (this.breakTimer <= 25) {
                this.leftPieceX -= this.pieceSpeed;
                this.rightPieceX += this.pieceSpeed;
            } else {
                this.pieceFallSpeed += 0.12;
                this.pieceY += this.pieceFallSpeed;
            }

            if (this.pieceY > 520) {
                this.active = false;
            }

            return;
        }

        if (this.type === "moving") {
            this.x += this.speed;

            if (this.x <= 0 || this.x + this.width >= 400) {
                this.speed *= -1;
            }
        }
    }

    breakPlatform() {
        if (this.type === "breaking" && !this.broken) {
            this.broken = true;
            this.breakTimer = 0;
            this.pieceFallSpeed = 0;
        }
    }

    draw() {
        if (!this.active) return;

        noStroke();

        if (this.broken) {
            fill(255, 150, 70);
            rect(this.leftPieceX, this.pieceY, this.width / 2 - 2, this.height, 5);
            rect(this.rightPieceX, this.pieceY, this.width / 2 - 2, this.height, 5);
            return;
        }

        if (this.type === "dangerous") {
            // Red scary platform
            fill(210, 20, 35);
            rect(this.x, this.y - 5, this.width, 22, 7);

            // White scary eyes
            fill(255);
            ellipse(this.x + 27, this.y + 3, 17, 15);
            ellipse(this.x + 58, this.y + 3, 17, 15);

            // Black pupils
            fill(0);
            ellipse(this.x + 27, this.y + 3, 7, 9);
            ellipse(this.x + 58, this.y + 3, 7, 9);

            // Scary mouth
            fill(0);
            ellipse(this.x + 43, this.y + 12, 27, 9);

            // Sharp teeth
            fill(255);
            triangle(this.x + 33, this.y + 8, this.x + 40, this.y + 8, this.x + 37, this.y + 14);
            triangle(this.x + 44, this.y + 8, this.x + 51, this.y + 8, this.x + 48, this.y + 14);

        } else if (this.type === "moving") {
            fill(100, 200, 255);
            rect(this.x, this.y, this.width, this.height, 8);

        } else if (this.type === "breaking") {
            fill(255, 150, 70);
            rect(this.x, this.y, this.width, this.height, 8);

        } else {
            fill(120, 230, 170);
            rect(this.x, this.y, this.width, this.height, 8);
        }
    }
}