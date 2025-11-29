let xPos1, xDir1;
let xPos2, xDir2;
let xPos3, xDir3;
let xPos4, xDir4;

let diam1, diam2, diam3, diam4;


function setup() {
  createCanvas(1200, 800);


  xPos1 = 660; xDir1 = 2; diam1 = 400;
  xPos2 = 660; xDir2 = 1.5; diam2 = 300;
  xPos3 = 660; xDir3 = 1.2; diam3 = 200;
  xPos4 = 660; xDir4 = 1; diam4 = 100;
}


function draw() {
  let t = frameCount * 0.02; 

  // 배경
  let bgC = map(sin(frameCount * 0.01), -1, 1, 220, 255);
  background(bgC, bgC, 224);


  // 원 회전 애니메이션
  let cx = 250, cy = 200;
  let x1 = cx + cos(t) * 20;
  let y1 = cy + sin(t) * 20;
  fill('#FFC0C0'); noStroke();
  ellipse(x1, y1, 400, 500);

  let x2 = cx + cos(-t) * 15;
  let y2 = cy + sin(-t) * 15;
  fill(255);
  ellipse(x2, y2, 300, 500);

  let x3 = cx + cos(t * 1.2) * 10;
  let y3 = cy + sin(t * 1.2) * 10;
  fill('#FF9999');
  ellipse(x3, y3, 200, 500);

  fill(255);
  ellipse(cx, cy, 100, 250);


  // 삼각형 크기 변화
  let scaleTri = 1 + sin(t * 1.5) * 0.1;
  push();
  translate(380, 630);
  scale(scaleTri);
  fill('#FFE5E5'); noStroke();
  triangle(-380, -230, 70, -230, 0, 0);
  pop();

  push();
  translate(380, 630);
  scale(scaleTri * 0.9);
  fill('#C08080');
  triangle(-180, -180, -80, -180, 0, 0);
  triangle(-320, -130, -240, -130, 0, 0);
  pop();


  let c = (sin(frameCount * 0.01) + 1) / 2;
  let startCol = color(0);
  let midCol   = color(150);
  let endCol   = color(255);
  let quadColor;
  if (c < 0.5) quadColor = lerpColor(startCol, midCol, c * 2);
  else quadColor = lerpColor(midCol, endCol, (c - 0.5) * 2);
  fill(quadColor);
  noStroke();
  quad(0,640,475,640,475,800,0,800);


  let ySmall1 = 290 + sin(t) * 25;
  let ySmall2 = 340 + sin(t * 1.3 + 1) * 30;
  let ySmall3 = 390 + sin(t * 0.9 + 2) * 22;
  fill('#E5E5FF');
  ellipse(30, ySmall1, 60, 60);
  ellipse(175, ySmall2, 60, 60);
  ellipse(115, ySmall3, 60, 60);


  fill('#FFE0FF');
  ellipse(xPos1, 650, diam1 + sin(t) * 20, 200 + cos(t) * 10);
  xPos1 += xDir1;
  if (xPos1 + (diam1/2) > width || xPos1 - (diam1/2) < 0) xDir1 *= -1;

  fill(200);
  ellipse(xPos2, 650, diam2 + sin(t*1.2) * 15, 200 + cos(t*1.2) * 8);
  xPos2 += xDir2;
  if (xPos2 + (diam2/2) > width || xPos2 - (diam2/2) < 0) xDir2 *= -1;

  fill('#FFC0E0');
  ellipse(xPos3, 650, diam3 + sin(t*1.5) * 10, 200 + cos(t*1.5) * 6);
  xPos3 += xDir3;
  if (xPos3 + (diam3/2) > width || xPos3 - (diam3/2) < 0) xDir3 *= -1;

  fill(255);
  ellipse(xPos4, 650, diam4 + sin(t*1.8) * 5, 200 + cos(t*1.8) * 5);
  xPos4 += xDir4;
  if (xPos4 + (diam4/2) > width || xPos4 - (diam4/2) < 0) xDir4 *= -1;
  
 
}

function keyPressed() {
  if (key === 's' || key === 'S') {
    saveGif('mySketch', 10);
  }
}