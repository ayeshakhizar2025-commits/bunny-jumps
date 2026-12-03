 let bunnyX =100;
 let bunnyY =100;
 let gravity =0.2;
 let bunnySpeedY = -8;
  let platformX = 120;
 let platformY = 400;
 let platformWidth = 120;
 function setup() {
  createCanvas(400, 500);
 }
 function draw() {
 //Blue background
 background(135, 206, 235);
 fill(0, 180, 0);
 rect(platformX, platformY, platformWidth, 15);   
 bunnySpeedY = bunnySpeedY + gravity;
 bunnyY = bunnyY + bunnySpeedY;
 if (bunnySpeedY > 0 && bunnyY + 220 >= platformY) {
    bunnyY = platformY -220;
    bunnySpeedY = -8;   
 }
 bunnyX = constrain(bunnyX, 0, 335);
 push();
 translate(bunnyX, bunnyY);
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
 function keyPressed() {
    if (keyCode === LEFT_ARROW) {
        bunnyX = bunnyX - 10;
    }
    if (keyCode === RIGHT_ARROW) {
        bunnyX = bunnyX + 10;
    }
 } 
 
 
