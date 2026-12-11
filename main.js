import Bunny from "./bunny.js";

let bunny;

function setup() {
    createCanvas(400, 500);
    bunny = new Bunny(100, 180);
}

function draw() {
    background(15, 35, 85);
    bunny.draw();
}