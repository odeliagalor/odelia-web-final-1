let particles = [];

function setup() {
  let canvas = createCanvas(windowWidth, windowHeight);
  canvas.position(0, 0);
  
  // שמים את הקנבס של p5 ממש מאחורה, מתחת לפנס ולמאובנים
  canvas.style('z-index', '1');
  canvas.style('pointer-events', 'none'); 
  
  // *** השורה החדשה והקריטית! ***
  // דואגת שהאבק תמיד יישאר על המסך גם כשגוללים למטה
  canvas.style('position', 'fixed'); 
  
  noStroke();
  
  // יצירת 100 חלקיקי אבק
  for (let i = 0; i < 100; i++) {
    particles.push(new Particle());
  }
}

function draw() {
  clear(); // משאיר את הרקע שקוף
  
  // מפעיל ומצייר כל חלקיק
  for (let i = 0; i < particles.length; i++) {
    particles[i].move();
    particles[i].display();
  }
}

// המחלקה שמגדירה איך מתנהג כל חלקיק אבק
class Particle {
  constructor() {
    this.x = random(width);
    this.y = random(height);
    this.size = random(1.5, 5); // חזרנו לגודל העדין שעשינו קודם
    this.speedX = random(-0.25, 0.25); // תנועה איטית ימינה ושמאלה
    this.speedY = random(-0.25, 0.25); // תנועה איטית למעלה ולמטה
    this.alpha = random(80, 230); // רמות שקיפות שונות
  }

  move() {
    this.x += this.speedX;
    this.y += this.speedY;

    // אם החלקיק יוצא מהמסך, הוא מופיע מהצד השני
    if (this.x > width) this.x = 0;
    if (this.x < 0) this.x = width;
    if (this.y > height) this.y = 0;
    if (this.y < 0) this.y = height;
  }

  display() {
    // צבע קרם/סהרה עדין שמשתלב עם עיצוב נקי
    fill(218, 205, 186, this.alpha);
    ellipse(this.x, this.y, this.size);
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}