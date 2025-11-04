// Hand-tuned confetti (pastel palette), curtain reveal, download, and reveal animation
document.addEventListener('DOMContentLoaded', () => {
  const openBtn = document.getElementById('openGift');
  const curtainL = document.getElementById('curtainLeft');
  const curtainR = document.getElementById('curtainRight');
  const reveal = document.getElementById('reveal');
  const closeBtn = document.getElementById('closeBtn');
  const downloadBtn = document.getElementById('downloadBtn');
  const confettiCanvas = document.getElementById('confettiCanvas');
  const friendImg = document.getElementById('friendImg');

  // responsive full-viewport canvas sizing
  function resizeCanvas() {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  // pastel confetti palette and engine
  const pastelColors = [
    'hsl(340 90% 78%)',  // soft pink
    'hsl(30 95% 78%)',   // peach
    'hsl(190 70% 72%)',  // light teal
    'hsl(260 65% 80%)',  // lavender
    'hsl(150 65% 78%)'   // mint
  ];

  const confetti = (() => {
    const ctx = confettiCanvas.getContext('2d', { alpha: true });
    let pieces = [];
    let animationId = null;
    function spawn(n = 6, areaWidth = confettiCanvas.width) {
      for (let i = 0; i < n; i++) {
        pieces.push({
          x: Math.random() * areaWidth,
          y: -10 - Math.random() * confettiCanvas.height * 0.4,
          vx: (Math.random() - 0.5) * 1.6,
          vy: 2 + Math.random() * 4.2,
          size: 6 + Math.random() * 10,
          color: pastelColors[Math.floor(Math.random() * pastelColors.length)],
          rot: Math.random() * 360,
          rotV: (Math.random() - 0.5) * 7
        });
      }
    }
    function step() {
      const W = confettiCanvas.width, H = confettiCanvas.height;
      ctx.clearRect(0, 0, W, H);
      if (pieces.length < 200) spawn(5, W);
      for (let i = pieces.length - 1; i >= 0; i--) {
        const p = pieces[i];
        p.x += p.vx; p.y += p.vy; p.vy += 0.02; p.rot += p.rotV;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rot * Math.PI) / 180);
        ctx.fillStyle = p.color;
        // slightly rounded rectangle for softer look
        roundRect(ctx, -p.size/2, -p.size/2, p.size, p.size, Math.max(1, p.size*0.18));
        ctx.fill();
        ctx.restore();
        if (p.y > H + 60 || p.x < -100 || p.x > W + 100) pieces.splice(i, 1);
      }
      animationId = requestAnimationFrame(step);
    }
    function start() {
      if (!animationId) step();
    }
    function stop() {
      if (animationId) {
        cancelAnimationFrame(animationId);
        animationId = null;
        // clear canvas
        ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
        pieces = [];
      }
    }
    return { start, stop, spawn };
  })();

  // helper: draw rounded rectangle
  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  // confetti will be started when the gift is opened

  // Wishing messages to rotate
  const messages = [
    "May your day be soft with laughter, bright with love, and full of your favorite moments. With all my best wishes.",
    "May every moment be filled with joy, love, and sweet memories.",
    "Wishing you endless happiness and a year full of beautiful surprises.",
    "May your heart be as bright as the candles on your cake!",
    "Sending you love, laughter, and all the best on your special day."
  ];
  let messageIndex = 0;
  function showNextMessage() {
    const el = document.getElementById('slidingMessage');
    if (!el) return;
    el.textContent = messages[messageIndex];
    messageIndex = (messageIndex + 1) % messages.length;
    setTimeout(showNextMessage, 4000); // change every 4 seconds
  }

  function openGift() {
    curtainL.classList.add('open-left');
    curtainR.classList.add('open-right');
    reveal.setAttribute('aria-hidden', 'false');
    // hide hero card while reveal is shown
    const heroCard = document.getElementById('heroCard');
    if (heroCard) heroCard.classList.add('hidden');
    // add sparkle effect to the birthday image
    if (friendImg) friendImg.classList.add('sparkle');
    // create a few floating balloons for extra celebration
    const stage = document.querySelector('.stage');
    if (stage) {
      for (let i = 0; i < 5; i++) {
        const b = document.createElement('div');
        b.className = 'balloon';
        b.style.left = Math.random() * 90 + '%';
        stage.appendChild(b);
      }
    }
    // start romantic background music (must be triggered by user interaction)
    const bgAudio = document.getElementById('bgAudio');
    if (bgAudio) bgAudio.play();
    // show romantic video
    const video = document.getElementById('romanticVideo');
    if (video) {
      video.style.display = 'block';
      video.play();
    }
    // generate floating hearts
    const heartsContainer = document.querySelector('.hearts');
    if (heartsContainer) {
      for (let i = 0; i < 8; i++) {
        const h = document.createElement('div');
        h.className = 'heart';
        h.style.left = Math.random() * 100 + '%';
        h.style.animationDuration = (5 + Math.random() * 5) + 's';
        heartsContainer.appendChild(h);
      }
    }
  // start confetti animation and spawn burst
  confetti.start();
  confetti.spawn(90);
  // start rotating messages
  showNextMessage();
    openBtn.disabled = true;
    openBtn.setAttribute('aria-disabled', 'true');
  }

  function closeGift() {
    curtainL.classList.remove('open-left');
    curtainR.classList.remove('open-right');
    reveal.setAttribute('aria-hidden', 'true');
    // show hero card again
    const heroCard = document.getElementById('heroCard');
    if (heroCard) heroCard.classList.remove('hidden');
    openBtn.disabled = false;
    openBtn.removeAttribute('aria-disabled');
  // stop confetti animation when closing
  if (confetti.stop) confetti.stop();
  confetti.spawn(30);
    // remove sparkle effect, balloons, hearts and hide video
    if (friendImg) friendImg.classList.remove('sparkle');
    document.querySelectorAll('.balloon').forEach(b => b.remove());
    document.querySelectorAll('.heart').forEach(h => h.remove());
    const video = document.getElementById('romanticVideo');
    if (video) {
      video.pause();
      video.style.display = 'none';
    }
    const inner = reveal.querySelector('.reveal-content');
    if (inner) inner.scrollTop = 0;
  }

  function downloadImage() {
    const src = friendImg.src;
    if (!src) return;
    const a = document.createElement('a');
    a.href = src;
    a.download = 'nasreen-birthday.png';
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  openBtn.addEventListener('click', openGift);
  closeBtn.addEventListener('click', closeGift);
  downloadBtn.addEventListener('click', downloadImage);

  // keyboard support and accessibility
  openBtn.addEventListener('keyup', (e) => { if (e.key === 'Enter') openGift(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && reveal.getAttribute('aria-hidden') === 'false') closeGift();
  });
});
