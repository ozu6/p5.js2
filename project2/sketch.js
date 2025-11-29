function draw() {
  
    createCanvas(600,400);
    background('#E0E0E0');
    
      //머리
      fill('#382207');
      ellipse(300,160,360,380);
      noStroke();
      ellipse(300,320,360,450);
    
      
      fill('#291900');
      quad(190,260,410,260,410,370,190,370);
      ellipse(300,340,230,300);
  
  
      
      //얼굴
      noStroke();
      fill('#FFE5E5');
      ellipse(300,200,260,295);
      
      //앞머리
      fill('	#382207');
      arc(390,80,290,190,radians(60),radians(230));
      arc(190,80,180,200,radians(290),radians(105));
  
     
      //귀
      fill('#FFE5E5');
      ellipse(165,208,43,65);
      ellipse(435,208,43,65);
      
      //귀 안에 선
      stroke('#331900');
      strokeWeight(2);
      arc(170,210,30,30,radians(110),radians(250));
      arc(425,210,30,30,radians(290),radians(70));
    
      //귀걸이
      noStroke();
      fill(255);
      ellipse(165,241,10,10);
      ellipse(435,241,10,10);
    
      //쌍커풀
      fill('#FFE5E5');
      stroke('#331900');
      strokeWeight(2);
      arc(230,195,65,35,radians(195),radians(350));
      
       //눈 흰자
      noStroke();
      fill(255);
      ellipse(238,200,53,40);
      
      //눈위테두리
      stroke('#331900');
      strokeWeight(3);
      arc(235,200,55,40,radians(200),radians(350));
      noFill();
      arc(237,201,55,40,radians(30),radians(145));
    
      //눈동자
      noStroke();
      fill('#1A0C08');
      ellipse(245,200,30,37);
        
      //눈동자갈색
      fill('#8C6650');
      arc(245,203,20,22,radians(0),radians(180));
      
      //눈가운데
      fill(0);
      ellipse(245,200,13,19);
  
      
      //눈반사
      fill(255);
      stroke(0);
      strokeWeight(2);
      ellipse(240,195,12,17);
      
      //아이라인
      noStroke();
      fill('#331900');
      triangle(203,191,212,189,209,193);
      
      //볼터치
      noStroke();
      fill('#FFCCCC');
      ellipse(220,240,45,35);
      ellipse(380,240,45,35);
    
    
   //오른쪽눈
      fill('#FFE5E5');
      stroke('#331900');
      strokeWeight(2);
      arc(370,195,65,35,radians(190),radians(345));
    
      noStroke();
      fill(255);
      ellipse(360,200,50,40);
    
      stroke('#331900');
      strokeWeight(3);
      arc(363,200,55,40,radians(200),radians(343));
    
    noFill();
    arc(361,201,55,40,radians(30),radians(145));
    noStroke();
    fill('#1A0C08');
    ellipse(355,200,30,37);
    
    fill('#8C6650');
    arc(355,203,20,22,radians(0),radians(180));
    
    fill(0);
    ellipse(355,200,13,19);
    
    fill(255);
    stroke(0);
    strokeWeight(2);
    ellipse(350,195,12,17);
    
    noStroke();
    fill('#331900');
    triangle(387,189,397,191,391,193);
    
      
      
      //코
      stroke(0);
      line(300,220,306,237);
      line(306,237,300,240);
      
      
      //점
      noStroke();
      fill(0);
      ellipse(405,225,3,3);
      
      //입
     stroke(0);
    noFill();
    arc(300,270,70,30,radians(20),radians(160));
    stroke('#404040');
    arc(300,280,70,30,radians(50),radians(130));
  
      //목
    noStroke();
      fill('#FFE5E5');
      quad(260,330,340,330,340,440,260,440);
      
      //목걸이
      fill('#FFE5E5');
      stroke('#808080');
      arc(300,340,90,100,radians(30),radians(150));
    
    fill(255);
    noStroke();
    ellipse(300,390,5,5);
  }