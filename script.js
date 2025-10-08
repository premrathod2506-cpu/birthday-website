// Balloons animation
function createBalloon() {
  const balloon = document.createElement('div');
  balloon.className = 'balloon';
  const colors = ['color1', 'color2', 'color3', 'color4', 'color5'];
  balloon.classList.add(colors[Math.floor(Math.random() * colors.length)]);
  balloon.style.left = Math.random() * 100 + '%';
  balloon.style.animationDuration = (Math.random() * 5 + 5) + 's';
  balloon.style.animationDelay = Math.random() * 2 + 's';
  const container = document.getElementById('balloons-container');
  if (container) {
    container.appendChild(balloon);
    setTimeout(() => balloon.remove(), 10000);
  }
}

setInterval(createBalloon, 1000);

// Confetti animation
function createConfetti() {
  const confetti = document.createElement('div');
  confetti.style.position = 'absolute';
  confetti.style.width = '10px';
  confetti.style.height = '10px';
  confetti.style.background = `hsl(${Math.random() * 360}, 100%, 50%)`;
  confetti.style.left = Math.random() * 100 + '%';
  confetti.style.top = '-10px';
  confetti.style.animation = `fall ${Math.random() * 3 + 2}s linear infinite`;
  const container = document.getElementById('confetti-container');
  if (container) {
    container.appendChild(confetti);
    setTimeout(() => confetti.remove(), 5000);
  }
}

setInterval(createConfetti, 200);

// Add fall animation for confetti
const style = document.createElement('style');
style.textContent = `
@keyframes fall {
  to {
    transform: translateY(100vh) rotate(360deg);
  }
}
`;
document.head.appendChild(style);

// Fireworks animation using canvas (single, non-duplicated implementation)
const canvas = document.getElementById('fireworks');
const ctx = canvas && canvas.getContext ? canvas.getContext('2d') : null;
if (canvas && ctx) {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function random(min, max) {
  return Math.random() * (max - min) + min;
}

function Particle(x, y, color) {
  this.x = x;
  this.y = y;
  this.color = color;
  this.velocity = {
    x: random(-3, 3),
    y: random(-3, 3)
  };
  this.alpha = 1;
  this.friction = 0.99;
  this.gravity = 0.1;
  this.update = function() {
    this.velocity.x *= this.friction;
    this.velocity.y *= this.friction;
    this.velocity.y += this.gravity;
    this.x += this.velocity.x;
    this.y += this.velocity.y;
    this.alpha -= 0.01;
  };
  this.draw = function() {
    if (!ctx) return;
    ctx.save();
    ctx.globalAlpha = this.alpha;
    ctx.beginPath();
    ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
    ctx.restore();
  };
}

let particles = [];

/* createFirework: spawn multiple particles at a random position near the top half */
function createFirework() {
  if (!canvas) return;
  const x = random(0, canvas.width);
  const y = random(0, canvas.height / 2);
  const color = `hsl(${random(0, 360)}, 100%, 50%)`;
  for (let i = 0; i < 30; i++) {
    particles.push(new Particle(x, y, color));
  }
}

/* animate: single animation loop that updates and draws particles */
function animate() {
  requestAnimationFrame(animate);
  if (!ctx || !canvas) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.update();
    p.draw();
    if (p.alpha <= 0) {
      particles.splice(i, 1);
    }
  }
}

animate();
setInterval(createFirework, 2000);

// Resize canvas on window resize
window.addEventListener('resize', () => {
  if (!canvas) return;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

// Countdown timer
function updateCountdown() {
  const countdownElement = document.getElementById('countdown-timer');
  if (!countdownElement) return;
  const birthdayDate = new Date(new Date().getFullYear(), 11, 25, 0, 0, 0); // December 25th
  const now = new Date();

  if (now > birthdayDate) {
    birthdayDate.setFullYear(birthdayDate.getFullYear() + 1);
  }

  const diff = birthdayDate - now;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  countdownElement.textContent = `Countdown to Anjali's Birthday: ${days}d ${hours}h ${minutes}m ${seconds}s`;
}

setInterval(updateCountdown, 1000);
updateCountdown();

// Photo slideshow
const slideshowImages = document.querySelectorAll('#photo-slideshow img');
let currentSlide = 0;

function showSlide(index) {
  slideshowImages.forEach((img, i) => {
    img.classList.toggle('active', i === index);
  });
}

function nextSlide() {
  if (slideshowImages.length === 0) return;
  currentSlide = (currentSlide + 1) % slideshowImages.length;
  showSlide(currentSlide);
}

setInterval(nextSlide, 4000);
showSlide(currentSlide);

// Social share buttons
const fbBtn = document.getElementById('share-facebook');
if (fbBtn) {
  fbBtn.addEventListener('click', () => {
    const url = encodeURIComponent(window.location.href);
    const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
    window.open(facebookUrl, '_blank');
  });
}

const twBtn = document.getElementById('share-twitter');
if (twBtn) {
  twBtn.addEventListener('click', () => {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent("Check out this amazing birthday surprise for Anjali!");
    const twitterUrl = `https://twitter.com/intent/tweet?url=${url}&text=${text}`;
    window.open(twitterUrl, '_blank');
  });
}

const waBtn = document.getElementById('share-whatsapp');
if (waBtn) {
  waBtn.addEventListener('click', () => {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent("Check out this amazing birthday surprise for Anjali!");
    const whatsappUrl = `https://api.whatsapp.com/send?text=${text}%20${url}`;
    window.open(whatsappUrl, '_blank');
  });
}

const girl = document.getElementById('girl');
const candles = document.querySelectorAll('.candle.twenty');

if (girl && candles.length === 2) {
  girl.addEventListener('click', () => {
    candles.forEach(candle => candle.classList.add('extinguish'));
    girl.classList.add('blow');
    setTimeout(() => {
      candles.forEach(candle => candle.classList.remove('extinguish'));
      girl.classList.remove('blow');
    }, 3000);
  });
}

// Play background music on first user interaction to comply with autoplay policies
const backgroundMusic = document.getElementById('background-music');
function playMusicOnInteraction() {
  if (backgroundMusic.paused) {
    backgroundMusic.play().catch(() => {
      // Autoplay might be blocked, ignore error
    });
  }
  // Remove event listeners after first play attempt
  window.removeEventListener('click', playMusicOnInteraction);
  window.removeEventListener('keydown', playMusicOnInteraction);
}
window.addEventListener('click', playMusicOnInteraction);
window.addEventListener('keydown', playMusicOnInteraction);
