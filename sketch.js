let particles = [];

function setup() {
  createCanvas(1000, 1000);

  // Generate 100 particles at random positions
  for (let i = 0; i < 100; i++) {
    let p = new Particle(random(width), random(height));
    particles.push(p);
  }
}

function draw() {
  background(20);

  // Update and display every particle
  for (let p of particles) {
    p.update();
    p.display();
  }
}

function mousePressed() {
  // Apply a repelling force to all particles when the mouse is clicked
  for (let p of particles) {
    p.repel(mouseX, mouseY);
  }
}

class Particle {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.vx = random(-2, 2);
    this.vy = random(-2, 2);
    this.size = random(5, 15);
    this.color = color(random(255), random(255), random(255), 150);
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;

    // Bounce off walls
    if (this.x < 0 || this.x > width) this.vx *= -1;
    if (this.y < 0 || this.y > height) this.vy *= -1;
  }

  display() {
    noStroke();
    fill(this.color);
    ellipse(this.x, this.y, this.size);
  }

  repel(mx, my) {
    // Calculate the direction from the click to the particle
    let dx = this.x - mx;
    let dy = this.y - my;
    let distance = sqrt(dx * dx + dy * dy);

    // Avoid division by zero
    if (distance === 0) distance = 0.1;

    // Create a repelling force inversely proportional to distance
    let force = 100 / distance; // tweak this for more/less power

    // Normalize direction and apply the force
    this.vx += (dx / distance) * force;
    this.vy += (dy / distance) * force;
  }
}
