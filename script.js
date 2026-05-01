// ============ PARTICLES ============
const canvas = document.getElementById('particles-canvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
  constructor() {
    this.reset();
  }
  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 3 + 1;
    this.speedY = -(Math.random() * 0.5 + 0.1);
    this.speedX = (Math.random() - 0.5) * 0.3;
    this.opacity = Math.random() * 0.5 + 0.2;
    this.color = ['#ff6b9d', '#c471f5', '#f7c948', '#ff4081'][Math.floor(Math.random() * 4)];
    this.twinkleSpeed = Math.random() * 0.02 + 0.005;
    this.twinkleOffset = Math.random() * Math.PI * 2;
  }
  update() {
    this.y += this.speedY;
    this.x += this.speedX;
    this.opacity = (Math.sin(Date.now() * this.twinkleSpeed + this.twinkleOffset) + 1) / 2 * 0.6 + 0.1;
    if (this.y < -10) { this.reset(); this.y = canvas.height + 10; }
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.globalAlpha = this.opacity;
    ctx.fill();
    ctx.globalAlpha = 1;
  }
}

for (let i = 0; i < 80; i++) particles.push(new Particle());

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => { p.update(); p.draw(); });
  requestAnimationFrame(animateParticles);
}
animateParticles();

// ============ PRELOADER ============
document.getElementById('enter-btn').addEventListener('click', () => {
  document.getElementById('preloader').classList.add('hidden');
  document.body.style.overflow = 'auto';
  launchFireworks();
  playBirthdaySong();
  setTimeout(burstConfetti, 300);
  setTimeout(burstConfetti, 800);
  setTimeout(burstConfetti, 1500);
});

// ============ SCROLL ANIMATIONS ============
const observerOptions = { threshold: 0.15, rootMargin: '0px 0px -50px 0px' };
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, observerOptions);

document.querySelectorAll('.wish-card, .gallery-item, .timeline-item').forEach(el => observer.observe(el));

// ============ LIGHTBOX ============
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');

document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('click', () => {
    lightboxImg.src = item.querySelector('img').src;
    lightbox.classList.add('active');
  });
});

document.getElementById('lightbox-close').addEventListener('click', () => {
  lightbox.classList.remove('active');
});

lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) lightbox.classList.remove('active');
});

// ============ BLOW CANDLES ============
let candlesBlown = false;
document.getElementById('blow-btn').addEventListener('click', () => {
  if (candlesBlown) return;
  candlesBlown = true;
  document.getElementById('blow-btn').textContent = '🎉 Wish Made! 🎉';
  document.getElementById('blow-btn').style.background = 'linear-gradient(135deg, #c471f5, #ff6b9d)';
  document.getElementById('cake-wish').classList.add('show');
  burstConfetti();
  launchFireworks();
  setTimeout(burstConfetti, 500);
  setTimeout(launchFireworks, 700);
});

// ============ CONFETTI ============
function burstConfetti() {
  const colors = ['#ff6b9d', '#c471f5', '#f7c948', '#ff4081', '#64ffda', '#fff', '#ff9a9e'];
  for (let i = 0; i < 60; i++) {
    const confetti = document.createElement('div');
    confetti.className = 'confetti-piece';
    confetti.style.left = Math.random() * 100 + 'vw';
    confetti.style.top = '-10px';
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
    confetti.style.width = (Math.random() * 10 + 5) + 'px';
    confetti.style.height = (Math.random() * 10 + 5) + 'px';
    document.body.appendChild(confetti);

    const duration = Math.random() * 2000 + 2000;
    const xDrift = (Math.random() - 0.5) * 300;
    confetti.animate([
      { transform: 'translateY(0) translateX(0) rotate(0deg)', opacity: 1 },
      { transform: `translateY(100vh) translateX(${xDrift}px) rotate(${Math.random() * 720}deg)`, opacity: 0 }
    ], { duration, easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)' }).onfinish = () => confetti.remove();
  }
}

// ============ FIREWORKS ============
function launchFireworks() {
  for (let f = 0; f < 5; f++) {
    setTimeout(() => createFirework(), f * 400);
  }
}

function createFirework() {
  const x = Math.random() * window.innerWidth;
  const y = Math.random() * window.innerHeight * 0.5 + 50;
  const colors = ['#ff6b9d', '#c471f5', '#f7c948', '#ff4081', '#64ffda'];
  const color = colors[Math.floor(Math.random() * colors.length)];

  for (let i = 0; i < 30; i++) {
    const particle = document.createElement('div');
    particle.className = 'firework-particle';
    particle.style.left = x + 'px';
    particle.style.top = y + 'px';
    particle.style.backgroundColor = color;
    particle.style.position = 'fixed';
    particle.style.zIndex = '9997';
    particle.style.pointerEvents = 'none';
    particle.style.width = '4px';
    particle.style.height = '4px';
    particle.style.borderRadius = '50%';
    document.body.appendChild(particle);

    const angle = (Math.PI * 2 / 30) * i;
    const velocity = Math.random() * 100 + 60;
    const dx = Math.cos(angle) * velocity;
    const dy = Math.sin(angle) * velocity;

    particle.animate([
      { transform: 'translate(0, 0) scale(1)', opacity: 1 },
      { transform: `translate(${dx}px, ${dy}px) scale(0)`, opacity: 0 }
    ], { duration: 1200, easing: 'cubic-bezier(0, 0.5, 0.5, 1)' }).onfinish = () => particle.remove();
  }
}

// ============ MUSIC ============
let audioCtx, isPlaying = false;

function playBirthdaySong() {
  if (audioCtx) return;
  audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  isPlaying = true;
  document.getElementById('music-btn').classList.add('playing');
  document.getElementById('music-btn').textContent = '🎵';

  // Happy Birthday melody notes (frequency, duration)
  const melody = [
    [262, 0.3], [262, 0.3], [294, 0.6], [262, 0.6], [349, 0.6], [330, 1.0],
    [262, 0.3], [262, 0.3], [294, 0.6], [262, 0.6], [392, 0.6], [349, 1.0],
    [262, 0.3], [262, 0.3], [523, 0.6], [440, 0.6], [349, 0.6], [330, 0.6], [294, 1.0],
    [466, 0.3], [466, 0.3], [440, 0.6], [349, 0.6], [392, 0.6], [349, 1.0],
  ];

  let time = audioCtx.currentTime + 0.1;
  melody.forEach(([freq, dur]) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.15, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + dur * 0.9);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(time);
    osc.stop(time + dur);
    time += dur;
  });

  // Loop it
  const totalDuration = melody.reduce((sum, [, d]) => sum + d, 0) * 1000;
  setTimeout(() => {
    if (isPlaying) {
      audioCtx = null;
      playBirthdaySong();
    }
  }, totalDuration + 500);
}

document.getElementById('music-btn').addEventListener('click', () => {
  if (isPlaying) {
    isPlaying = false;
    if (audioCtx) { audioCtx.close(); audioCtx = null; }
    document.getElementById('music-btn').classList.remove('playing');
    document.getElementById('music-btn').textContent = '🔇';
  } else {
    playBirthdaySong();
  }
});

// ============ SPARKLE ON CLICK ============
document.addEventListener('click', (e) => {
  for (let i = 0; i < 8; i++) {
    const sparkle = document.createElement('div');
    sparkle.textContent = ['✨', '💖', '⭐', '💕', '🌟'][Math.floor(Math.random() * 5)];
    sparkle.style.position = 'fixed';
    sparkle.style.left = e.clientX + 'px';
    sparkle.style.top = e.clientY + 'px';
    sparkle.style.fontSize = (Math.random() * 16 + 12) + 'px';
    sparkle.style.pointerEvents = 'none';
    sparkle.style.zIndex = '99999';
    document.body.appendChild(sparkle);

    const angle = (Math.PI * 2 / 8) * i;
    const dist = Math.random() * 60 + 30;
    sparkle.animate([
      { transform: 'translate(0, 0) scale(1)', opacity: 1 },
      { transform: `translate(${Math.cos(angle) * dist}px, ${Math.sin(angle) * dist}px) scale(0)`, opacity: 0 }
    ], { duration: 800, easing: 'ease-out' }).onfinish = () => sparkle.remove();
  }
});

// ============ FLOATING HEARTS TRAIL ON MOUSE ============
let lastMouseTime = 0;
document.addEventListener('mousemove', (e) => {
  const now = Date.now();
  if (now - lastMouseTime < 100) return;
  lastMouseTime = now;

  const heart = document.createElement('div');
  heart.textContent = ['💖', '💗', '💕', '💝'][Math.floor(Math.random() * 4)];
  heart.style.position = 'fixed';
  heart.style.left = e.clientX + 'px';
  heart.style.top = e.clientY + 'px';
  heart.style.fontSize = (Math.random() * 12 + 10) + 'px';
  heart.style.pointerEvents = 'none';
  heart.style.zIndex = '9996';
  document.body.appendChild(heart);

  heart.animate([
    { transform: 'translateY(0) scale(1)', opacity: 0.8 },
    { transform: `translateY(-60px) scale(0.3)`, opacity: 0 }
  ], { duration: 1000, easing: 'ease-out' }).onfinish = () => heart.remove();
});

// ============ COUNTER ANIMATION ============
function animateCounter(el, target) {
  let current = 0;
  const increment = target / 60;
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      el.textContent = target;
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(current);
    }
  }, 30);
}

// Animate fun facts on scroll
const funFactObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const counters = entry.target.querySelectorAll('.counter');
      counters.forEach(c => animateCounter(c, parseInt(c.dataset.target)));
      funFactObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

const funFacts = document.getElementById('fun-facts');
if (funFacts) funFactObserver.observe(funFacts);
