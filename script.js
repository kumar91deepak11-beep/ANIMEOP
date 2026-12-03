// THE PARALLEL UNIVERSE — beginner-friendly interactions

const $ = (selector) => document.querySelector(selector);

// Smoothly take the visitor to the portals.
$('#exploreButton').addEventListener('click', () => {
  $('#portals').scrollIntoView({ behavior: 'smooth' });
});

// Portal cards
const worldDescriptions = {
  'Dream Dimension': 'Portal opened: gravity is optional here, and every thought can become a landscape.',
  'Neon City': 'Portal opened: follow the pink lights through a city built from tomorrow.',
  'Silent Galaxy': 'Portal opened: breathe slowly. A thousand quiet stars are waiting for you.'
};

document.querySelectorAll('.portal-card').forEach((card) => {
  card.addEventListener('click', () => {
    document.querySelectorAll('.portal-card').forEach((item) => item.classList.remove('active'));
    card.classList.add('active');
    const world = card.dataset.world;
    $('#worldResult').innerHTML = `<span class="result-kicker">CONNECTED TO: ${world.toUpperCase()}</span><p>${worldDescriptions[world]}</p>`;
    showToast(`${world} portal activated ✦`);
  });
});

// Mood responses
const moodReplies = {
  Happy: 'Your universe is glowing. Take that light somewhere new.',
  Curious: 'A hidden door is closer than you think. Keep asking questions.',
  Lost: 'Even stars wander before they find their place. You are allowed to take your time.',
  Hopeful: 'Somewhere in the dark, a new possibility is already taking shape.'
};

document.querySelectorAll('[data-mood]').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-mood]').forEach((item) => item.classList.remove('selected'));
    button.classList.add('selected');
    $('#moodMessage').textContent = moodReplies[button.dataset.mood];
  });
});

// A simple local dream generator (no AI or internet connection required).
const dreamOpenings = [
  'In a universe made of glowing glass,',
  'At the edge of a pink ocean,',
  'Inside a city floating between stars,',
  'Beneath a sky full of violet moons,',
  'Through a doorway hidden in time,'
];
const dreamEndings = [
  'you discover that the thing you were searching for has been inside you all along.',
  'a tiny signal leads you toward an unexpected adventure.',
  'the impossible suddenly feels like the beginning of something beautiful.',
  'you meet a future version of yourself who has a message: keep going.'
];

$('#dreamForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const idea = $('#dreamInput').value.trim();
  if (!idea) return;
  const opening = dreamOpenings[Math.floor(Math.random() * dreamOpenings.length)];
  const ending = dreamEndings[Math.floor(Math.random() * dreamEndings.length)];
  $('#dreamOutput').textContent = `${opening} your dream of “${idea}” comes alive — ${ending}`;
});

// Mystery messages
const mysteryMessages = [
  'Somewhere, another version of you just made a brave choice.',
  'The stars do not hurry, yet they still light the entire sky.',
  'A small beginning can open an enormous universe.',
  'You are not behind. Your story is unfolding in its own timeline.',
  'The door you are afraid to open may lead to your favourite place.'
];
$('#messageButton').addEventListener('click', () => {
  const message = mysteryMessages[Math.floor(Math.random() * mysteryMessages.length)];
  $('#mysteryMessage').textContent = message;
  $('#mysteryMessage').animate(
    [{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'translateY(0)' }],
    { duration: 450, easing: 'ease-out' }
  );
});

// Secret button: click it five times to reveal the easter egg.
let secretClicks = 0;
let secretTimer;
$('#secretButton').addEventListener('click', () => {
  secretClicks += 1;
  clearTimeout(secretTimer);
  secretTimer = setTimeout(() => { secretClicks = 0; }, 1800);

  if (secretClicks >= 5) {
    secretClicks = 0;
    document.body.classList.add('secret-mode');
    showToast('✦ SECRET UNLOCKED: You are the creator of this universe. ✦');
    setTimeout(() => document.body.classList.remove('secret-mode'), 1500);
    createConfetti();
  } else {
    showToast(`Secret signal detected… ${5 - secretClicks} more`);
  }
});

// Toast helper
let toastTimeout;
function showToast(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove('show'), 2400);
}

// Small celebratory particles for the secret easter egg.
function createConfetti() {
  for (let i = 0; i < 35; i++) {
    const particle = document.createElement('span');
    particle.textContent = Math.random() > 0.5 ? '✦' : '·';
    particle.style.cssText = `
      position: fixed; z-index: 10; left: ${Math.random() * 100}vw; top: -20px;
      color: #ff5ab8; font-size: ${12 + Math.random() * 18}px; pointer-events: none;
      text-shadow: 0 0 12px #ff007f;
    `;
    document.body.appendChild(particle);
    const animation = particle.animate(
      [{ transform: 'translateY(0) rotate(0deg)', opacity: 1 },
       { transform: `translateY(${window.innerHeight + 50}px) rotate(${Math.random() * 500}deg)`, opacity: 0 }],
      { duration: 1300 + Math.random() * 1200, easing: 'ease-in' }
    );
    animation.onfinish = () => particle.remove();
  }
}

// Optional sound: a gentle synthesized tone, only after the visitor enables it.
let audioContext = null;
let soundEnabled = false;
$('#soundToggle').addEventListener('click', () => {
  soundEnabled = !soundEnabled;
  $('#soundToggle').setAttribute('aria-pressed', String(soundEnabled));
  $('#soundToggle span').textContent = `Sound: ${soundEnabled ? 'On' : 'Off'}`;
  if (soundEnabled) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioContext = audioContext || new AudioContextClass();
      playTone(660, 0.12);
    } else {
      showToast('Your browser does not support generated sound.');
    }
  }
});

function playTone(frequency, duration) {
  if (!soundEnabled || !audioContext) return;
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  oscillator.type = 'sine';
  oscillator.frequency.value = frequency;
  gain.gain.setValueAtTime(0.0001, audioContext.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.06, audioContext.currentTime + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + duration);
  oscillator.connect(gain);
  gain.connect(audioContext.destination);
  oscillator.start();
  oscillator.stop(audioContext.currentTime + duration);
}

// Animated starfield canvas
const canvas = $('#stars');
const ctx = canvas.getContext('2d');
let stars = [];
function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  stars = Array.from({ length: Math.min(150, Math.floor(window.innerWidth / 7)) }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    radius: Math.random() * 1.4 + 0.2,
    alpha: Math.random() * 0.7 + 0.2,
    speed: Math.random() * 0.25 + 0.04
  }));
}
function drawStars() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  stars.forEach((star) => {
    star.y += star.speed;
    if (star.y > window.innerHeight) {
      star.y = -3;
      star.x = Math.random() * window.innerWidth;
    }
    star.alpha += (Math.random() - 0.5) * 0.025;
    star.alpha = Math.max(0.15, Math.min(0.9, star.alpha));
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 125, 205, ${star.alpha})`;
    ctx.fill();
  });
  requestAnimationFrame(drawStars);
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();
drawStars();
