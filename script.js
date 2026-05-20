const typedTextElement = document.querySelector('.typing-text');
const textOptions = [
  'Informatics student at UNIKOM',
  'Frontend and backend developer',
  'Building creative web projects'
];
const typingDelay = 90;
const erasingDelay = 50;
const nextTextDelay = 1500;
let textIndex = 0;
let charIndex = 0;

function type() {
  if (charIndex < textOptions[textIndex].length) {
    typedTextElement.textContent += textOptions[textIndex].charAt(charIndex);
    charIndex++;
    setTimeout(type, typingDelay);
  } else {
    setTimeout(erase, nextTextDelay);
  }
}

function erase() {
  if (charIndex > 0) {
    typedTextElement.textContent = textOptions[textIndex].substring(0, charIndex - 1);
    charIndex--;
    setTimeout(erase, erasingDelay);
  } else {
    textIndex = (textIndex + 1) % textOptions.length;
    setTimeout(type, typingDelay + 500);
  }
}

const themeToggleButton = document.querySelector('.theme-toggle');
const savedTheme = localStorage.getItem('theme');

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  if (themeToggleButton) {
    themeToggleButton.textContent = theme === 'dark' ? '🌙' : '☀️';
  }
  localStorage.setItem('theme', theme);
}

function toggleTheme() {
  const currentTheme = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
  applyTheme(currentTheme === 'light' ? 'dark' : 'light');
}

const canvas = document.getElementById('particle-canvas');
const ctx = canvas ? canvas.getContext('2d') : null;
const particles = [];
const particleCount = 70;

function resizeCanvas() {
  if (!canvas) return;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function createParticles() {
  particles.length = 0;
  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 2 + 1,
      velocityX: (Math.random() - 0.5) * 0.7,
      velocityY: (Math.random() - 0.5) * 0.7,
      alpha: Math.random() * 0.7 + 0.15,
    });
  }
}

function drawParticles() {
  if (!ctx) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach((particle) => {
    particle.x += particle.velocityX;
    particle.y += particle.velocityY;

    if (particle.x < -20) particle.x = canvas.width + 20;
    if (particle.x > canvas.width + 20) particle.x = -20;
    if (particle.y < -20) particle.y = canvas.height + 20;
    if (particle.y > canvas.height + 20) particle.y = -20;

    ctx.beginPath();
    ctx.fillStyle = `rgba(255, 255, 255, ${particle.alpha})`;
    ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
    ctx.fill();
  });
}

function animateParticles() {
  drawParticles();
  requestAnimationFrame(animateParticles);
}

const loadingScreen = document.getElementById('loading-screen');

function hideLoadingScreen() {
  if (!loadingScreen) return;
  loadingScreen.classList.add('hidden');
  setTimeout(() => {
    if (loadingScreen.parentNode) {
      loadingScreen.parentNode.removeChild(loadingScreen);
    }
  }, 400);
}

document.addEventListener('DOMContentLoaded', () => {
  applyTheme(savedTheme === 'light' ? 'light' : 'dark');
  if (themeToggleButton) {
    themeToggleButton.addEventListener('click', toggleTheme);
  }
  if (textOptions.length) {
    type();
  }
  if (canvas && ctx) {
    resizeCanvas();
    createParticles();
    animateParticles();
    window.addEventListener('resize', () => {
      resizeCanvas();
      createParticles();
    });
  }
});

window.addEventListener('load', hideLoadingScreen);
