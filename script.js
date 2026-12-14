/**
 * A Magical 25th Birthday Surprise for Babeee 💗🎀
 * 7 Interactive Surprises • Pinterest-Inspired Scrapbook & Friendship Movie
 * 100% Client-Side, Zero External Dependencies, Zero Tracking.
 */

document.addEventListener('DOMContentLoaded', () => {
  initSplashScreen();
  initSurpriseEntranceFlow();
  initSurprisesDanceStage();
  initStageNavigation();
  initCountdown();
  initFloatingCanvas();
  initEnvelopeSurprise1();
  initScrapbookGallery();
  initNicknameFlipCards();
  initGiftBoxSurprise();
  initReasonCards();
  initFriendshipMovie();
  initCakeCandles();
  initFinaleCakeSurprise();
});

/* ==========================================================================
   0. EXTRAORDINARY 120-SECOND 3D FAIRYTALE MOVIE SPLASH SCREEN ENGINE 🎀✨
   ========================================================================== */
function initSplashScreen() {
  const splash = document.getElementById('birthdaySplashScreen');
  if (!splash) return;

  const canvas = document.getElementById('splashCinemaCanvas');
  const fill = document.getElementById('splashProgressFill');
  const percentText = document.getElementById('splashPercentText');
  const statusText = document.getElementById('splashStatusText');
  const timerBadge = document.getElementById('splashTimerBadge');
  const liveSecs = document.getElementById('hudLiveSeconds');
  const skipBtn = document.getElementById('splashSkipBtn');
  const replaySplashBtn = document.getElementById('replaySplashBtn');
  const sceneChapterTag = document.getElementById('sceneChapterTag');
  const sceneNameTag = document.getElementById('sceneNameTag');
  const countdownHeroDisplay = document.getElementById('countdownHeroDisplay');
  const countdownSweetQuote = document.getElementById('countdownSweetQuote');
  const finalCountdownTag = document.getElementById('finalCountdownTag');
  const sceneMilestoneButtons = document.querySelectorAll('.scene-milestones .scene-dot');

  // Total fairytale movie duration: exactly 40 seconds
  const TOTAL_DURATION = 40;
  let startTime = performance.now();
  let animationFrameId = null;
  let completed = false;
  let currentScene = 1;

  // 5 Smooth Moments (40 seconds total)
  const sceneData = {
    1: { name: "The Magical Beginning", chapter: "Moment 1 • 0–8s", status: "Wishing you the most magical 25th Birthday, Laluuuu...", theme: "theme-scene-1" },
    2: { name: "The Floating Dream World", chapter: "Moment 2 • 8–16s", status: "Where every wish is wrapped with endless love for you, Babeee...", theme: "theme-scene-2" },
    3: { name: "Pure Magic Moments", chapter: "Moment 3 • 16–24s", status: "Every moment brings us closer to your special surprises, Bangaram...", theme: "theme-scene-4" },
    4: { name: "The Garden of Seven Stars", chapter: "Moment 4 • 24–32s", status: "Seven stars, seven years, all wrapped in surprises for you, Babeee...", theme: "theme-scene-5" },
    5: { name: "The Final Surprise", chapter: "Moment 5 • 32–40s", status: "Something magical is waiting for you... Get ready, Babeee! 💗", theme: "theme-scene-6" }
  };

  const sceneStartTimes = { 1: 0, 2: 8, 3: 16, 4: 24, 5: 32 };

  const sweetQuotes = [
    "“25 Years of Brightening the World with Your Smile”",
    "“Seven Years of Friendship That Feels Like Home”",
    "“The Cutest Babeee, Sweetest Ammayi, Most Precious Bangaram”",
    "“You Are Someone I Treasure More Than Words Can Say”",
    "“Every Single Moment with You is a Memory I Cherish”"
  ];

  // Preload active reveal flow images into memory immediately
  const imageAssets = [
    'asserts/bestie 1.png',
    'asserts/bestie2.png',
    'asserts/bestie3.png',
    'asserts/bestie 4.png',
    'asserts/chibi_dance_girl.jpg',
    'asserts/bestie3d_char_1.png',
    'asserts/bestie3d_char_2.png',
    'asserts/angry_3d_char.png'
  ];
  imageAssets.forEach(src => {
    const img = new Image();
    img.src = src;
  });

  // ------------------------------------------------------------------------
  // High-Performance Dynamic Canvas Fairytale Particle Engine
  // ------------------------------------------------------------------------
  let ctx = null;
  let canvasWidth = window.innerWidth;
  let canvasHeight = window.innerHeight;
  let particles = [];
  let balloons = [];
  let petals = [];
  let fireflies = [];
  let confetti = [];

  if (canvas) {
    ctx = canvas.getContext('2d');
    function resizeCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvasWidth = window.innerWidth;
      canvasHeight = window.innerHeight;
      canvas.width = canvasWidth * dpr;
      canvas.height = canvasHeight * dpr;
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Initial ambient twinkling night starfield
    for (let i = 0; i < 70; i++) {
      particles.push({
        x: Math.random() * canvasWidth,
        y: Math.random() * canvasHeight,
        radius: Math.random() * 2 + 0.8,
        vy: -(Math.random() * 0.14 + 0.03),
        vx: (Math.random() - 0.5) * 0.08,
        alpha: Math.random() * 0.8 + 0.2,
        phase: Math.random() * Math.PI * 2,
        color: ['#ffffff', '#ffd1dc', '#ffeaa7', '#fcd5ce'][Math.floor(Math.random() * 4)]
      });
    }

    // Initialize 8 floating balloons for Scene 2
    for (let i = 0; i < 9; i++) {
      balloons.push({
        x: Math.random() * canvasWidth,
        y: canvasHeight + Math.random() * 400,
        radius: Math.random() * 14 + 18,
        vy: -(Math.random() * 0.9 + 0.8),
        swayOffset: Math.random() * Math.PI * 2,
        color: ['#f8b4cb', '#d8b4e2', '#fcd5ce', '#ffd166'][i % 4]
      });
    }

    // Initialize falling petals for Scene 3 & 4
    for (let i = 0; i < 28; i++) {
      petals.push({
        x: Math.random() * canvasWidth,
        y: Math.random() * -canvasHeight,
        size: Math.random() * 7 + 8,
        vy: Math.random() * 1.2 + 0.9,
        vx: Math.random() * 0.8 - 0.4,
        rotation: Math.random() * 360,
        rotSpeed: (Math.random() * 2 - 1) * 0.03,
        color: ['#fbc4ab', '#f8b4cb', '#ffd6e0'][i % 3]
      });
    }

    // Initialize fireflies for Scene 5
    for (let i = 0; i < 35; i++) {
      fireflies.push({
        x: Math.random() * canvasWidth,
        y: Math.random() * canvasHeight,
        radius: Math.random() * 2.5 + 1.2,
        glowAlpha: Math.random() * 0.9 + 0.2,
        pulseSpeed: Math.random() * 0.04 + 0.02,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        color: '#ffea79'
      });
    }
  }

  // Confetti generator for Scene 6
  function spawnConfettiPiece() {
    confetti.push({
      x: Math.random() * canvasWidth,
      y: -20,
      w: Math.random() * 9 + 6,
      h: Math.random() * 6 + 4,
      vy: Math.random() * 2.2 + 1.8,
      vx: (Math.random() - 0.5) * 1.5,
      rot: Math.random() * 360,
      rotSpeed: (Math.random() - 0.5) * 8,
      color: ['#ff6b8b', '#ffd166', '#06d6a0', '#118ab2', '#c77dff', '#ff9ebb'][Math.floor(Math.random() * 6)]
    });
  }

  function drawCanvasParticles(elapsed) {
    if (!ctx) return;
    ctx.clearRect(0, 0, canvasWidth, canvasHeight);

    // 1. Draw soft ambient pastel fairy bokeh & sparkles
    particles.forEach(p => {
      p.y += p.vy;
      p.x += p.vx;
      if (p.y < -12) p.y = canvasHeight + 12;
      if (p.x < -12) p.x = canvasWidth + 12;
      if (p.x > canvasWidth + 12) p.x = -12;

      const shimmer = 0.65 + 0.35 * Math.sin(elapsed * 2 + p.phase);
      ctx.save();
      ctx.globalAlpha = p.alpha * shimmer;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fill();

      // Subtle 4-point starlight cross on brighter night stars
      if (p.radius > 2.25) {
        const arm = p.radius * 3.1 * shimmer;
        ctx.strokeStyle = p.color;
        ctx.lineWidth = 0.85;
        ctx.beginPath();
        ctx.moveTo(p.x - arm, p.y);
        ctx.lineTo(p.x + arm, p.y);
        ctx.moveTo(p.x, p.y - arm);
        ctx.lineTo(p.x, p.y + arm);
        ctx.stroke();
      }
      ctx.restore();
    });

    // 2. Floating Pastel Balloons (Scene 2)
    if (currentScene === 2) {
      balloons.forEach(bl => {
        bl.y += bl.vy;
        const swayX = bl.x + Math.sin(elapsed * 1.5 + bl.swayOffset) * 14;

        if (bl.y < -bl.radius * 2) {
          bl.y = canvasHeight + bl.radius * 2;
          bl.x = Math.random() * canvasWidth;
        }

        ctx.save();
        // Balloon string
        ctx.beginPath();
        ctx.moveTo(swayX, bl.y + bl.radius * 1.15);
        ctx.quadraticCurveTo(swayX + 6, bl.y + bl.radius * 1.8, swayX - 4, bl.y + bl.radius * 2.8);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
        ctx.lineWidth = 1;
        ctx.stroke();

        // Balloon body
        ctx.beginPath();
        ctx.ellipse(swayX, bl.y, bl.radius * 0.82, bl.radius, 0, 0, Math.PI * 2);
        ctx.fillStyle = bl.color;
        ctx.globalAlpha = 0.88;
        ctx.fill();

        // Highlight sheen
        ctx.beginPath();
        ctx.ellipse(swayX - bl.radius * 0.3, bl.y - bl.radius * 0.35, bl.radius * 0.2, bl.radius * 0.35, -0.4, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
        ctx.fill();

        ctx.restore();
      });
    }

    // 5. Falling Flower Petals (Scene 3)
    if (currentScene === 3) {
      petals.forEach(pt => {
        pt.y += pt.vy;
        pt.x += Math.sin(elapsed * 2 + pt.y * 0.01) * 1.1;
        pt.rotation += pt.rotSpeed;

        if (pt.y > canvasHeight + 20) {
          pt.y = -20;
          pt.x = Math.random() * canvasWidth;
        }

        ctx.save();
        ctx.translate(pt.x, pt.y);
        ctx.rotate(pt.rotation);
        ctx.fillStyle = pt.color;
        ctx.globalAlpha = 0.82;
        ctx.beginPath();
        ctx.ellipse(0, 0, pt.size * 0.6, pt.size, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
    }

    // 6. Glowing Fairytale Fireflies (Scene 4)
    if (currentScene === 4) {
      fireflies.forEach(ff => {
        ff.x += ff.vx;
        ff.y += ff.vy;
        if (ff.x < 0 || ff.x > canvasWidth) ff.vx *= -1;
        if (ff.y < 0 || ff.y > canvasHeight) ff.vy *= -1;

        ff.glowAlpha += Math.sin(elapsed * 4 + ff.x) * ff.pulseSpeed;
        const curAlpha = Math.max(0.1, Math.min(1, ff.glowAlpha));

        ctx.save();
        ctx.globalAlpha = curAlpha;
        // Outer halo
        const grad = ctx.createRadialGradient(ff.x, ff.y, 0, ff.x, ff.y, ff.radius * 4);
        grad.addColorStop(0, 'rgba(255, 235, 120, 0.9)');
        grad.addColorStop(0.4, 'rgba(255, 200, 80, 0.35)');
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(ff.x, ff.y, ff.radius * 4, 0, Math.PI * 2);
        ctx.fill();

        // Core
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(ff.x, ff.y, ff.radius * 0.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
    }

    // 7. Cascading Celebration Confetti (Scene 5)
    if (currentScene === 5) {
      if (Math.random() < 0.6) spawnConfettiPiece();
      for (let i = confetti.length - 1; i >= 0; i--) {
        const c = confetti[i];
        c.y += c.vy;
        c.x += c.vx;
        c.rot += c.rotSpeed;

        if (c.y > canvasHeight + 20) {
          confetti.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.rotate((c.rot * Math.PI) / 180);
        ctx.fillStyle = c.color;
        ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
        ctx.restore();
      }
    }
  }

  // ------------------------------------------------------------------------
  // Helper: Format Time as MM:SS
  // ------------------------------------------------------------------------
  function formatTimer(sec) {
    const s = Math.floor(sec);
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  }

  // ------------------------------------------------------------------------
  // Switch Active Fairytale Scene
  // ------------------------------------------------------------------------
  function setActiveScene(sceneNum) {
    if (currentScene === sceneNum) return;
    currentScene = sceneNum;
    const data = sceneData[sceneNum] || sceneData[1];

    // Update splash theme class
    Object.values(sceneData).forEach(s => splash.classList.remove(s.theme));
    splash.classList.add(data.theme);

    // Update active scene panel
    for (let i = 1; i <= 5; i++) {
      const panel = document.getElementById(`cinemaScene${i}`);
      if (panel) {
        if (i === sceneNum) {
          panel.classList.add('active');
        } else {
          panel.classList.remove('active');
        }
      }
    }

    // Update scene milestone indicators
    sceneMilestoneButtons.forEach(btn => {
      const num = parseInt(btn.getAttribute('data-scene'), 10);
      btn.classList.remove('active', 'completed');
      if (num === sceneNum) {
        btn.classList.add('active');
      } else if (num < sceneNum) {
        btn.classList.add('completed');
      }
    });

    // Update labels & status
    if (sceneChapterTag) sceneChapterTag.textContent = data.chapter;
    if (sceneNameTag) sceneNameTag.textContent = data.name;
    if (statusText) statusText.textContent = data.status;
  }

  // ------------------------------------------------------------------------
  // Finish and Reveal Surprise 1
  // ------------------------------------------------------------------------
  function finishSplash() {
    if (completed) return;
    completed = true;
    if (animationFrameId) cancelAnimationFrame(animationFrameId);

    // Maximize progress bar to 100%
    if (fill) fill.style.width = '100%';
    if (percentText) percentText.textContent = '100%';
    if (liveSecs) liveSecs.textContent = '040';
    if (timerBadge) timerBadge.textContent = '00:40 / 00:40';
    if (statusText) statusText.textContent = 'Opening your 25th Birthday World, Babeee! 🎂💗';

    // Open post-splash entrance gate right beneath before fade-out so crossfade has no flash
    if (typeof window.openSurpriseEntranceFlow === 'function') {
      window.openSurpriseEntranceFlow();
    }

    // Celebration confetti burst in center of screen
    if (typeof triggerConfettiBurst === 'function') {
      triggerConfettiBurst(window.innerWidth / 2, window.innerHeight / 2);
    }

    setTimeout(() => {
      splash.classList.add('fade-out');
      setTimeout(() => {
        splash.style.display = 'none';
      }, 950);
    }, 450);
  }

  // ------------------------------------------------------------------------
  // Master Animation Frame Loop (Syncs Canvas, Clock, & 5 Moments for 40s)
  // ------------------------------------------------------------------------
  function tick(timestamp) {
    if (completed) return;

    const elapsed = Math.min(TOTAL_DURATION, (timestamp - startTime) / 1000);
    const progress = Math.min(100, (elapsed / TOTAL_DURATION) * 100);
    const currentSecond = Math.min(TOTAL_DURATION, Math.floor(elapsed) + 1);

    // Update HUD Progress & Time
    if (fill) fill.style.width = `${progress}%`;
    if (percentText) percentText.textContent = `${Math.round(progress)}%`;
    if (liveSecs) liveSecs.textContent = String(currentSecond).padStart(3, '0');
    if (timerBadge) timerBadge.textContent = `${formatTimer(elapsed)} / 00:40`;

    // Determine and set active moment according to 40s 5-scene timeline
    let targetScene = 1;
    if (elapsed >= 32) {
      targetScene = 5;
    } else if (elapsed >= 24) {
      targetScene = 4;
    } else if (elapsed >= 16) {
      targetScene = 3;
    } else if (elapsed >= 8) {
      targetScene = 2;
    } else {
      targetScene = 1;
    }

    if (currentScene !== targetScene) {
      setActiveScene(targetScene);
    }

    // Scene 3: Revolving sweet quotes during 16-24s
    if (targetScene === 3) {
      if (countdownHeroDisplay) {
        countdownHeroDisplay.textContent = currentSecond;
      }
      if (countdownSweetQuote) {
        const quoteIdx = Math.floor(Math.max(0, elapsed - 16) / 1.6) % sweetQuotes.length;
        const quoteEl = countdownSweetQuote.querySelector('.quote-text');
        if (quoteEl && quoteEl.textContent !== sweetQuotes[quoteIdx]) {
          quoteEl.textContent = sweetQuotes[quoteIdx];
        }
      }
    }

    // Scene 5: Update countdown tag
    if (targetScene === 5 && finalCountdownTag) {
      const remaining = Math.max(1, Math.ceil(TOTAL_DURATION - elapsed));
      finalCountdownTag.textContent = `Opening your world in ${remaining}s...`;
    }

    // Render Canvas particles
    drawCanvasParticles(elapsed);

    // Exactly at 40 seconds, automatically transition into Interactive Intro Gate
    if (elapsed >= TOTAL_DURATION) {
      finishSplash();
      return;
    }

    animationFrameId = requestAnimationFrame(tick);
  }

  // Set initial theme
  splash.classList.add(sceneData[1].theme);

  // Start master loop
  animationFrameId = requestAnimationFrame(tick);

  // ------------------------------------------------------------------------
  // User Controls: Skip, Milestone Seeking & Replay
  // ------------------------------------------------------------------------
  if (skipBtn) {
    skipBtn.addEventListener('click', () => {
      finishSplash();
    });
  }

  // Interactive Story Dots
  sceneMilestoneButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetSceneNum = parseInt(btn.getAttribute('data-scene'), 10);
      const targetTimeSec = sceneStartTimes[targetSceneNum] || 0;
      startTime = performance.now() - targetTimeSec * 1000;
      setActiveScene(targetSceneNum);
    });
  });

  // Replay Splash Screen button in Finale
  if (replaySplashBtn) {
    replaySplashBtn.addEventListener('click', () => {
      if (typeof window.setSurprisesDanceActive === 'function') {
        window.setSurprisesDanceActive(false);
      }
      if (typeof window.resetSurpriseEntranceFlow === 'function') {
        window.resetSurpriseEntranceFlow();
      }
      completed = false;
      confetti = [];
      startTime = performance.now();
      splash.style.display = 'flex';
      splash.classList.remove('fade-out');

      if (fill) fill.style.width = '0%';
      if (percentText) percentText.textContent = '0%';
      if (liveSecs) liveSecs.textContent = '001';
      if (timerBadge) timerBadge.textContent = '00:00 / 00:40';

      setActiveScene(1);
      window.scrollTo({ top: 0, behavior: 'smooth' });

      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      animationFrameId = requestAnimationFrame(tick);
    });
  }
}

/* ==========================================================================
   0B. Post-Splash Interactive Reveal Flow (Prompt -> Lock -> How Dare -> Cloth Curtain)
   ========================================================================== */
function initSurpriseEntranceFlow() {
  const flowRoot = document.getElementById('surpriseEntranceFlow');
  const introGate = document.getElementById('introPromptGate');
  const lockGate = document.getElementById('aestheticLockGate');
  const dareGate = document.getElementById('howDareYouPanel');
  const curtainGate = document.getElementById('curtainRevealGate');

  if (!flowRoot || !introGate || !lockGate || !dareGate || !curtainGate) return;

  const introYesBtn = document.getElementById('introYesBtn');
  const introNoBtn = document.getElementById('introNoBtn');

  const lockCard = lockGate.querySelector('.aesthetic-lock-card');
  const pinDots = document.querySelectorAll('#lockPinDots .pin-dot');
  const lockKeypad = document.getElementById('lockKeypad');
  const lockHintBtn = document.getElementById('lockHintBtn');
  const lockHintReveal = document.getElementById('lockHintReveal');

  const bestie1El = lockGate.querySelector('#lockBestie1');
  const bestie2El = lockGate.querySelector('#lockBestie2');
  const bestie1Flip = lockGate.querySelector('#lockBestie1Flip');
  const bestie2Flip = lockGate.querySelector('#lockBestie2Flip');
  const bestie1Anim = lockGate.querySelector('#lockBestie1Anim');
  const bestie2Anim = lockGate.querySelector('#lockBestie2Anim');
  const bestie1Bubble = lockGate.querySelector('#lockBestie1Bubble');
  const bestie2Bubble = lockGate.querySelector('#lockBestie2Bubble');
  const duoDanceAura = lockGate.querySelector('#duoDanceAura');

  const howDareSubtitle = document.getElementById('howDareSubtitle');
  const howDareRetryBtn = document.getElementById('howDareRetryBtn');

  const curtainStage = document.getElementById('curtainStage');
  const openCurtainBtn = document.getElementById('openCurtainBtn');
  const curtainPanels = curtainGate.querySelectorAll('.curtain-panel');

  const CORRECT_PIN = '2412';
  let enteredPin = '';
  let lastReturnGate = 'lock'; // 'intro' or 'lock'
  let isCheckingPin = false;
  let curtainsOpened = false;
  let closeFlowTimeout = null;
  let finalizeFlowTimeout = null;
  let pinTransitionTimeout = null;

  const gates = [introGate, lockGate, dareGate, curtainGate];

  function activateGate(targetGate) {
    gates.forEach(gate => {
      gate.classList.toggle('active', gate === targetGate);
    });
    if (targetGate === lockGate) {
      startBestiesRoam();
    } else {
      stopBestiesRoam();
    }
  }

  function updatePinDots() {
    pinDots.forEach((dot, idx) => {
      dot.classList.toggle('filled', idx < enteredPin.length);
    });
  }

  function clearEnteredPin() {
    enteredPin = '';
    updatePinDots();
  }

  function triggerHowDareYou(sourceGate, message) {
    lastReturnGate = sourceGate;
    if (howDareSubtitle && message) {
      howDareSubtitle.textContent = message;
    }
    activateGate(dareGate);
  }

  function submitDigit(digit) {
    if (isCheckingPin || !lockGate.classList.contains('active')) return;
    if (enteredPin.length >= 4) return;

    enteredPin += digit;
    updatePinDots();
    reactBestiesOnPin(enteredPin.length);

    if (enteredPin.length === 4) {
      isCheckingPin = true;
      const attempt = enteredPin;

      if (attempt === CORRECT_PIN) {
        celebrateBestiesUnlock();
        pinTransitionTimeout = setTimeout(() => {
          isCheckingPin = false;
          activateGate(curtainGate);
          if (typeof triggerConfettiBurst === 'function') {
            triggerConfettiBurst(window.innerWidth / 2, window.innerHeight * 0.42);
          }
        }, 420);
      } else {
        if (lockCard) lockCard.classList.add('pin-shake');
        pinTransitionTimeout = setTimeout(() => {
          if (lockCard) lockCard.classList.remove('pin-shake');
          clearEnteredPin();
          isCheckingPin = false;
          triggerHowDareYou('lock', 'Wrong passcode, Babeee! How dare you forget our secret code?!');
        }, 440);
      }
    }
  }

  function openCurtainReveal() {
    if (curtainsOpened || !curtainGate.classList.contains('active')) return;
    curtainsOpened = true;

    if (curtainStage) curtainStage.classList.add('curtains-open');

    if (typeof triggerConfettiBurst === 'function') {
      triggerConfettiBurst(window.innerWidth / 2, window.innerHeight / 2);
    }

    closeFlowTimeout = setTimeout(() => {
      flowRoot.classList.add('flow-closing');
      showToast('Welcome to your 25th Birthday World, Babeee! 🎀');

      finalizeFlowTimeout = setTimeout(() => {
        flowRoot.classList.add('hidden');
        flowRoot.classList.remove('flow-closing');
        flowRoot.setAttribute('aria-hidden', 'true');
        if (typeof window.setSurprisesDanceActive === 'function') {
          window.setSurprisesDanceActive(true);
        }
        if (typeof triggerConfettiBurst === 'function') {
          triggerConfettiBurst(window.innerWidth / 2, window.innerHeight * 0.35);
        }
      }, 780);
    }, 2200);
  }

  if (introYesBtn) {
    introYesBtn.addEventListener('click', () => {
      clearEnteredPin();
      activateGate(lockGate);
    });
  }

  if (introNoBtn) {
    introNoBtn.addEventListener('click', () => {
      triggerHowDareYou('intro', 'How dare you say NO after everything I made for you, Babeee?!');
    });
  }

  if (lockHintBtn && lockHintReveal) {
    lockHintBtn.addEventListener('click', () => {
      lockHintReveal.classList.toggle('hidden');
    });
  }

  if (lockKeypad) {
    lockKeypad.addEventListener('click', event => {
      const btn = event.target.closest('button');
      if (!btn || isCheckingPin) return;

      const digit = btn.getAttribute('data-key');
      const action = btn.getAttribute('data-action');

      if (digit !== null) {
        submitDigit(digit);
      } else if (action === 'clear') {
        clearEnteredPin();
      } else if (action === 'back') {
        enteredPin = enteredPin.slice(0, -1);
        updatePinDots();
      }
    });
  }

  // Physical keyboard digit & backspace convenience on lock screen
  document.addEventListener('keydown', event => {
    if (flowRoot.classList.contains('hidden') || !lockGate.classList.contains('active')) return;
    if (/^[0-9]$/.test(event.key)) {
      submitDigit(event.key);
    } else if (event.key === 'Backspace') {
      enteredPin = enteredPin.slice(0, -1);
      updatePinDots();
    } else if (event.key === 'Escape') {
      clearEnteredPin();
    }
  });

  if (howDareRetryBtn) {
    howDareRetryBtn.addEventListener('click', () => {
      clearEnteredPin();
      isCheckingPin = false;
      if (lastReturnGate === 'intro') {
        activateGate(introGate);
      } else {
        activateGate(lockGate);
      }
    });
  }

  if (openCurtainBtn) {
    openCurtainBtn.addEventListener('click', openCurtainReveal);
  }

  curtainPanels.forEach(panel => {
    panel.addEventListener('click', openCurtainReveal);
  });

  // ------------------------------------------------------------------------
  // Screen-Wide Autonomous Besties Roam, Split Exploration & Duo Dance Engine
  // ------------------------------------------------------------------------
  let roamRafId = null;
  let roamLastTime = 0;
  let roamStartTime = 0;
  let reactionUntil = [0, 0];
  let twirlTriggeredPhase = -1;

  const actorState = [
    { x: 60, y: 180, tx: 60, ty: 180, face: 1, mode: 'idle', bubble: '' },
    { x: 260, y: 180, tx: 260, ty: 180, face: -1, mode: 'idle', bubble: '' }
  ];

  const actorEls = [
    { wrap: bestie1El, flip: bestie1Flip, anim: bestie1Anim, bubbleEl: bestie1Bubble },
    { wrap: bestie2El, flip: bestie2Flip, anim: bestie2Anim, bubbleEl: bestie2Bubble }
  ];

  const funnyTapLines = [
    'Hehe stop poking me! 😆',
    'Happy 25th, Queen!! 👑',
    'Psst... maybe 2412? 🤫',
    'Besties forever & ever! 💗',
    'Catch us if you can!! 💨'
  ];

  function setActorMode(idx, mode) {
    const el = actorEls[idx]?.anim;
    if (!el || actorState[idx].mode === mode) return;
    actorState[idx].mode = mode;
    el.classList.remove('mode-idle', 'mode-walk', 'mode-dance', 'mode-twirl', 'mode-peek', 'mode-jump');
    el.classList.add(`mode-${mode}`);
  }

  function setActorBubble(idx, text, visible = true) {
    const bEl = actorEls[idx]?.bubbleEl;
    if (!bEl) return;
    if (text && actorState[idx].bubble !== text) {
      actorState[idx].bubble = text;
      bEl.textContent = text;
    }
    bEl.classList.toggle('visible', Boolean(visible && text));
  }

  function clamp(val, min, max) {
    if (min > max) return min;
    return Math.max(min, Math.min(max, val));
  }

  function getChoreographyTargets(phaseIndex, cycleCount) {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const sprW = vw <= 520 ? 92 : Math.min(152, Math.max(106, Math.round(vw * 0.13)));
    const sprH = Math.round(sprW * 1.52);
    const pad = vw <= 520 ? 10 : 22;

    const cardRect = lockCard ? lockCard.getBoundingClientRect() : {
      left: vw * 0.3,
      right: vw * 0.7,
      top: vh * 0.2,
      bottom: vh * 0.8
    };

    const isWide = vw >= 820;
    const leftWingMax = Math.max(pad, cardRect.left - sprW - 18);
    const leftWingX = isWide
      ? clamp(cardRect.left * 0.48 - sprW * 0.5, pad, leftWingMax)
      : clamp(18, pad, vw * 0.25);

    const rightWingMin = Math.min(vw - sprW - pad, cardRect.right + 18);
    const rightWingX = isWide
      ? clamp(cardRect.right + (vw - cardRect.right) * 0.48 - sprW * 0.5, rightWingMin, vw - sprW - pad)
      : clamp(vw - sprW - 18, vw * 0.65, vw - sprW - pad);

    const topOpenY = clamp(24, 14, Math.max(14, vh * 0.16));
    const midY = clamp(vh * 0.44 - sprH * 0.5, pad, Math.max(pad, vh - sprH - pad));
    const botOpenY = isWide
      ? clamp(vh * 0.68 - sprH * 0.5, vh * 0.42, Math.max(vh * 0.42, vh - sprH - pad))
      : clamp(cardRect.bottom + 4, cardRect.bottom - 14, Math.max(cardRect.bottom - 14, vh - sprH - 8));
    const altSide = cycleCount % 2 === 0;

    if (phaseIndex === 0) {
      // Opposite Sides Exploration
      return {
        b1: { x: leftWingX, y: midY, arriveMode: 'idle', bubble: 'Over here Laluuuu! 👋', face: 1 },
        b2: { x: rightWingX, y: topOpenY + 26, arriveMode: 'peek', bubble: 'Guess our code! ✌️', face: -1 },
        duoDance: false
      };
    }
    if (phaseIndex === 1) {
      // Cross-screen chase + corner twirl
      return {
        b1: { x: altSide ? rightWingX : leftWingX, y: altSide ? botOpenY : topOpenY, arriveMode: 'twirl', bubble: 'Wheee catch up!! ✨', face: altSide ? -1 : 1 },
        b2: { x: altSide ? leftWingX : rightWingX, y: altSide ? topOpenY : botOpenY, arriveMode: 'twirl', bubble: 'Can’t catch me! 😜', face: altSide ? 1 : -1 },
        duoDance: false
      };
    }
    if (phaseIndex === 2) {
      // Meet Together & Cute Duo Dance!
      const meetCenterX = isWide
        ? (altSide ? (cardRect.right + vw) * 0.5 - sprW * 0.5 : cardRect.left * 0.5 - sprW * 0.5)
        : vw * 0.5 - sprW * 0.5;
      const meetY = isWide ? midY : topOpenY;
      const gap = isWide ? 56 : 40;
      return {
        b1: { x: clamp(meetCenterX - gap, pad, vw - sprW * 1.6), y: meetY, arriveMode: 'dance', bubble: 'Bestie dance time! 💃', face: 1 },
        b2: { x: clamp(meetCenterX + gap, sprW * 0.7, vw - sprW - pad), y: meetY, arriveMode: 'dance', bubble: 'Happy 25th!! 🎶', face: -1 },
        duoDance: true
      };
    }
    if (phaseIndex === 3) {
      // Funny Peekaboo Right Next to Lock Card
      const peekLeftX = clamp(cardRect.left - sprW * 0.78, 8, vw - sprW - 10);
      const peekRightX = clamp(cardRect.right - sprW * 0.22, 8, vw - sprW - 10);
      return {
        b1: { x: peekLeftX, y: clamp(cardRect.top + 30, pad, vh - sprH - pad), arriveMode: 'peek', bubble: 'Is she typing 2412? 👀', face: 1 },
        b2: { x: peekRightX, y: clamp(cardRect.top + 60, pad, vh - sprH - pad), arriveMode: 'peek', bubble: 'Shhh don’t tell! 🤭', face: -1 },
        duoDance: false
      };
    }
    // Phase 4: Silly Hop & Victory Dash
    return {
      b1: { x: clamp(leftWingX, pad, vw - sprW - pad), y: botOpenY, arriveMode: 'jump', bubble: 'Laluuuu = Queen! 👑', face: 1 },
      b2: { x: clamp(rightWingX, pad, vw - sprW - pad), y: midY, arriveMode: 'jump', bubble: 'Hurrry open it! 🎀', face: -1 },
      duoDance: false
    };
  }

  function tickBestiesRoam(now) {
    if (flowRoot.classList.contains('hidden') || !lockGate.classList.contains('active')) {
      roamRafId = null;
      return;
    }

    const dt = Math.min(0.05, Math.max(0.008, (now - roamLastTime) / 1000));
    roamLastTime = now;

    const totalSec = (now - roamStartTime) / 1000;
    const phaseDur = 4.2;
    const totalPhases = 5;
    const phaseRaw = totalSec / phaseDur;
    const cycleCount = Math.floor(phaseRaw / totalPhases);
    const phaseIndex = Math.floor(phaseRaw) % totalPhases;
    const phaseElapsed = totalSec % phaseDur;

    const plan = getChoreographyTargets(phaseIndex, cycleCount);
    const targets = [plan.b1, plan.b2];

    let bothArrived = true;
    const sprW = window.innerWidth <= 520 ? 92 : Math.min(152, Math.max(106, Math.round(window.innerWidth * 0.13)));

    for (let i = 0; i < 2; i++) {
      const s = actorState[i];
      const tgt = targets[i];
      const elSet = actorEls[i];
      if (!elSet.wrap) continue;

      s.tx = tgt.x;
      s.ty = tgt.y;

      const dx = s.tx - s.x;
      const dy = s.ty - s.y;
      const dist = Math.hypot(dx, dy);

      const speed = 1 - Math.exp(-dt * 2.9);
      s.x += dx * speed;
      s.y += dy * speed;

      const isReacting = now < reactionUntil[i];
      if (dist > 14) {
        bothArrived = false;
        if (!isReacting) setActorMode(i, 'walk');
        if (Math.abs(dx) > 4) s.face = dx > 0 ? 1 : -1;
      } else {
        s.face = tgt.face;
        if (!isReacting) {
          if (phaseIndex === 2 && phaseElapsed > 2.3 && phaseElapsed < 3.2 && twirlTriggeredPhase !== cycleCount * 10 + i) {
            twirlTriggeredPhase = cycleCount * 10 + i;
            setActorMode(i, 'twirl');
          } else if (!(phaseIndex === 2 && phaseElapsed > 2.3 && phaseElapsed < 3.2)) {
            setActorMode(i, tgt.arriveMode);
          }
        }
      }

      if (!isReacting) {
        setActorBubble(i, tgt.bubble, true);
      }

      // Gentle vertical hopping arc while traveling
      const walkBob = dist > 14 ? Math.sin(now * 0.014 + i * 2) * 5 : 0;
      elSet.wrap.style.transform = `translate3d(${s.x.toFixed(1)}px, ${(s.y + walkBob).toFixed(1)}px, 0)`;
      if (elSet.flip) {
        elSet.flip.style.transform = `scaleX(${s.face})`;
      }
    }

    if (duoDanceAura) {
      if (plan.duoDance && bothArrived) {
        const midX = (actorState[0].x + actorState[1].x) * 0.5 + sprW * 0.35;
        const topY = Math.min(actorState[0].y, actorState[1].y) - 34;
        duoDanceAura.style.transform = `translate3d(${midX.toFixed(1)}px, ${Math.max(8, topY).toFixed(1)}px, 0) scale(1)`;
        duoDanceAura.classList.add('active');
      } else {
        duoDanceAura.classList.remove('active');
      }
    }

    roamRafId = requestAnimationFrame(tickBestiesRoam);
  }

  function startBestiesRoam() {
    if (!bestie1El || !bestie2El) return;
    stopBestiesRoam();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const sprW = vw <= 520 ? 92 : Math.min(152, Math.max(106, Math.round(vw * 0.13)));
    actorState[0].x = Math.max(16, vw * 0.1);
    actorState[0].y = Math.max(20, vh * 0.36);
    actorState[0].face = 1;
    actorState[1].x = Math.max(16, vw - sprW - vw * 0.1);
    actorState[1].y = Math.max(20, vh * 0.24);
    actorState[1].face = -1;

    bestie1El.style.transform = `translate3d(${actorState[0].x.toFixed(1)}px, ${actorState[0].y.toFixed(1)}px, 0)`;
    bestie2El.style.transform = `translate3d(${actorState[1].x.toFixed(1)}px, ${actorState[1].y.toFixed(1)}px, 0)`;
    if (bestie1Flip) bestie1Flip.style.transform = 'scaleX(1)';
    if (bestie2Flip) bestie2Flip.style.transform = 'scaleX(-1)';
    setActorMode(0, 'idle');
    setActorMode(1, 'peek');
    setActorBubble(0, 'Hii Laluuuu! 💗', true);
    setActorBubble(1, 'Guess our code! ✌️', true);

    roamStartTime = performance.now();
    roamLastTime = roamStartTime;
    twirlTriggeredPhase = -1;
    roamRafId = requestAnimationFrame(tickBestiesRoam);
  }

  function stopBestiesRoam() {
    if (roamRafId) {
      cancelAnimationFrame(roamRafId);
      roamRafId = null;
    }
    if (duoDanceAura) duoDanceAura.classList.remove('active');
  }

  function reactBestiesOnPin(count) {
    const now = performance.now();
    const quips = ['Ooh nice! ✨', 'Keep going! 💗', 'One more!! 🎀', 'Unlocking... 🔓'];
    reactionUntil[0] = now + 900;
    reactionUntil[1] = now + 900;
    setActorMode(0, 'jump');
    setActorMode(1, 'jump');
    setActorBubble(0, quips[Math.min(3, count - 1)], true);
  }

  function celebrateBestiesUnlock() {
    const now = performance.now();
    reactionUntil[0] = now + 1200;
    reactionUntil[1] = now + 1200;
    setActorMode(0, 'twirl');
    setActorMode(1, 'twirl');
    setActorBubble(0, 'YAYYY!! 🎉', true);
    setActorBubble(1, 'Open the cloth!! 🎀', true);
  }

  [bestie1El, bestie2El].forEach((el, idx) => {
    if (!el) return;
    el.addEventListener('click', () => {
      reactionUntil[idx] = performance.now() + 1500;
      const line = funnyTapLines[Math.floor(Math.random() * funnyTapLines.length)];
      setActorMode(idx, idx === 0 ? 'jump' : 'twirl');
      setActorBubble(idx, line, true);
    });
  });

  window.openSurpriseEntranceFlow = function () {
    clearTimeout(closeFlowTimeout);
    clearTimeout(finalizeFlowTimeout);
    clearTimeout(pinTransitionTimeout);
    isCheckingPin = false;
    curtainsOpened = false;
    clearEnteredPin();
    if (lockHintReveal) lockHintReveal.classList.add('hidden');
    if (curtainStage) curtainStage.classList.remove('curtains-open');
    flowRoot.classList.remove('hidden', 'flow-closing');
    flowRoot.setAttribute('aria-hidden', 'false');
    activateGate(introGate);
  };

  window.resetSurpriseEntranceFlow = function () {
    clearTimeout(closeFlowTimeout);
    clearTimeout(finalizeFlowTimeout);
    clearTimeout(pinTransitionTimeout);
    stopBestiesRoam();
    isCheckingPin = false;
    curtainsOpened = false;
    clearEnteredPin();
    if (lockHintReveal) lockHintReveal.classList.add('hidden');
    if (curtainStage) curtainStage.classList.remove('curtains-open');
    flowRoot.classList.add('hidden');
    flowRoot.classList.remove('flow-closing');
    flowRoot.setAttribute('aria-hidden', 'true');
    activateGate(introGate);
  };
}

/* ==========================================================================
   0C. Full-Screen Funny 3D Animated Moving & Dancing Character (Single Character)
   ========================================================================== */
function initSurprisesDanceStage() {
  const stage = document.getElementById('surprisesDanceStage');
  const wrap = document.getElementById('stageCrew1');
  const flip = document.getElementById('stageCrew1Flip');
  const anim = document.getElementById('stageCrew1Anim');
  const bubble = document.getElementById('stageCrew1Bubble');

  if (!stage || !wrap) return;

  const actor = { x: 28, y: 220, face: 1, mode: '', text: '' };
  let rafId = null;
  let lastT = 0;
  let startT = 0;
  let cheerUntil = 0;
  let isStageActive = false;

  function setMode(mode) {
    if (!anim || actor.mode === mode) return;
    actor.mode = mode;
    anim.classList.remove('mode-dance', 'mode-walk', 'mode-pogo', 'mode-shimmy', 'mode-moonwalk', 'mode-peek');
    anim.classList.add(`mode-${mode}`);
  }

  function setBubble(text) {
    if (!bubble) return;
    if (text && actor.text !== text) {
      actor.text = text;
      bubble.textContent = text;
    }
    bubble.classList.toggle('visible', Boolean(text));
  }

  function clamp(val, min, max) {
    if (min > max) return min;
    return Math.max(min, Math.min(max, val));
  }

  function getTarget(beat) {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const actW = Math.max(82, wrap.offsetWidth || (vw <= 720 ? 74 : 112));
    const actH = Math.max(120, wrap.offsetHeight || (vw <= 720 ? 132 : 194));

    // Safe margins so character + bubble + 360 spin NEVER clip off any screen edge
    const padX = vw <= 720 ? 14 : 28;
    const topSafeY = 92;
    const botSafeY = Math.max(topSafeY + 20, vh - actH - 28);
    const midSafeY = clamp(vh * 0.48 - actH * 0.5, topSafeY, botSafeY);

    const activePanel = document.querySelector('.stage-panel.active');
    const container = activePanel ? activePanel.querySelector('.container') : null;
    const rect = container ? container.getBoundingClientRect() : null;

    // Prefer spacious left/right wings beside content container
    const leftX = rect && rect.left > actW + 32
      ? clamp(rect.left * 0.5 - actW * 0.5, padX, rect.left - actW - 18)
      : padX;
    const rightX = rect && (vw - rect.right) > actW + 32
      ? clamp(rect.right + (vw - rect.right) * 0.5 - actW * 0.5, rect.right + 18, vw - actW - padX)
      : Math.max(padX, vw - actW - padX);

    if (beat === 0) {
      return { x: leftX, y: midSafeY, mode: 'dance', face: 1, text: 'Party time!! 💃' };
    }
    if (beat === 1) {
      return { x: rightX, y: topSafeY + 12, mode: 'moonwalk', face: -1, text: 'Moonwalkin~ 🌙' };
    }
    if (beat === 2) {
      return { x: rightX, y: botSafeY, mode: 'shimmy', face: -1, text: 'Jelly wiggle!! 😆' };
    }
    if (beat === 3) {
      return { x: leftX, y: botSafeY, mode: 'pogo', face: 1, text: 'Boing boing!! 🐰' };
    }
    return { x: leftX, y: topSafeY + 16, mode: 'peek', face: 1, text: 'Tap every card! 👀' };
  }

  function tick(now) {
    if (!isStageActive || stage.classList.contains('hidden')) {
      rafId = null;
      return;
    }

    const dt = Math.min(0.05, Math.max(0.008, (now - lastT) / 1000));
    lastT = now;

    const sec = (now - startT) / 1000;
    const beatDur = 4.4;
    const beat = Math.floor(sec / beatDur) % 5;
    const t = getTarget(beat);
    const cheering = now < cheerUntil;

    const dx = t.x - actor.x;
    const dy = t.y - actor.y;
    const dist = Math.hypot(dx, dy);
    const step = 1 - Math.exp(-dt * 2.4);
    actor.x += dx * step;
    actor.y += dy * step;

    if (dist > 16) {
      if (!cheering) setMode(beat === 1 ? 'moonwalk' : 'walk');
      if (Math.abs(dx) > 4) actor.face = dx > 0 ? 1 : -1;
    } else {
      actor.face = t.face;
      if (!cheering) setMode(t.mode);
    }

    if (!cheering) setBubble(t.text);

    // Clamp final rendered position inside safe viewport every frame
    const actW = Math.max(82, wrap.offsetWidth || 110);
    const actH = Math.max(120, wrap.offsetHeight || 190);
    const drawX = clamp(actor.x, 14, Math.max(14, window.innerWidth - actW - 14));
    const hopArc = dist > 16 ? Math.sin(now * 0.015) * 6 : 0;
    const drawY = clamp(actor.y + hopArc, 86, Math.max(86, window.innerHeight - actH - 18));

    wrap.style.transform = `translate3d(${drawX.toFixed(1)}px, ${drawY.toFixed(1)}px, 0)`;
    if (flip) flip.style.transform = `scaleX(${actor.face})`;

    rafId = requestAnimationFrame(tick);
  }

  window.setSurprisesDanceActive = function (active) {
    isStageActive = Boolean(active);
    stage.classList.toggle('hidden', !isStageActive);
    if (isStageActive) {
      actor.x = 28;
      actor.y = clamp(window.innerHeight * 0.45, 92, Math.max(92, window.innerHeight - 220));
      actor.face = 1;
      wrap.style.transform = `translate3d(${actor.x.toFixed(1)}px, ${actor.y.toFixed(1)}px, 0)`;
      if (flip) flip.style.transform = 'scaleX(1)';
      setMode('dance');
      setBubble('Party time!! 💃');
      startT = performance.now();
      lastT = startT;
      if (!rafId) rafId = requestAnimationFrame(tick);
    } else if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  };

  window.onSurpriseStageChanged = function (stageNum) {
    stage.classList.toggle('movie-dim', stageNum === 5);
    window.boostDanceCrewCheer(stageNum === 3 ? 'Two surprises in one!! 🎀' : stageNum === 6 ? 'Happy 25th Finale!! 🎂' : 'Ooh next surprise!! ✨');
  };

  window.boostDanceCrewCheer = function (customLine) {
    if (!isStageActive) return;
    cheerUntil = performance.now() + 1700;
    setMode('pogo');
    setBubble(customLine || 'YAYY!! 🎉');
  };

  // Start immediately if splash was skipped or already hidden
  const splash = document.getElementById('birthdaySplashScreen');
  const flow = document.getElementById('surpriseEntranceFlow');
  if (splash && splash.style.display === 'none' && (!flow || flow.classList.contains('hidden'))) {
    window.setSurprisesDanceActive(true);
  }
}

/* ==========================================================================
   1. Multi-Stage Navigation Engine (6 Sequential Surprises)
   ========================================================================== */
let currentStage = 1;
const totalStages = 6;

const stageTitles = {
  1: "Surprise 1: A Little Letter",
  2: "Surprise 2: Seven Years of Us",
  3: "Surprise 3: Nicknames & Why You're Special",
  4: "Surprise 4: A Little Gift for You",
  5: "Surprise 5: Our Friendship Movie",
  6: "Surprise 6: My Forever Person"
};

function initStageNavigation() {
  const prevBtn = document.getElementById('prevStageBtn');
  const prevBtnLabel = document.getElementById('prevBtnLabel');
  const stageBadgeTag = document.getElementById('stageBadgeTag');
  const progressText = document.getElementById('progressText');
  const hearts = document.querySelectorAll('.progress-heart');

  // Next Buttons
  const toStage2Btn = document.getElementById('toStage2Btn');
  const toStage3Btn = document.getElementById('toStage3Btn');
  const toStage4Btn = document.getElementById('toStage4Btn');
  const toStage5Btn = document.getElementById('toStage5Btn');
  const toStage6Btn = document.getElementById('toStage6Btn');
  const replayMovieBtn = document.getElementById('replayMovieBtn');
  const restartAllSurprisesBtn = document.getElementById('restartAllSurprisesBtn');

  function updateStageUI() {
    // Show active panel, hide others
    for (let i = 1; i <= totalStages; i++) {
      const panel = document.getElementById(`stage${i}`);
      if (panel) {
        if (i === currentStage) {
          panel.classList.add('active');
        } else {
          panel.classList.remove('active');
        }
      }
    }

    // Update Progress Indicator (6 hearts)
    if (progressText) {
      progressText.textContent = `Surprise ${currentStage} of ${totalStages}`;
    }

    hearts.forEach((heart, idx) => {
      const step = idx + 1;
      heart.classList.remove('active', 'completed');
      if (step === currentStage) {
        heart.classList.add('active');
      } else if (step < currentStage) {
        heart.classList.add('completed');
      }
    });

    // Update Back Button & Chapter Tag
    if (prevBtn) {
      if (currentStage > 1) {
        prevBtn.classList.remove('hidden');
        if (prevBtnLabel) {
          prevBtnLabel.textContent = `Back to Surprise ${currentStage - 1}`;
        }
      } else {
        prevBtn.classList.add('hidden');
      }
    }

    if (stageBadgeTag) {
      stageBadgeTag.textContent = stageTitles[currentStage] || `Surprise ${currentStage}`;
    }

    // Scroll smoothly to top of stage
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function goToStage(stageNum) {
    if (stageNum < 1 || stageNum > totalStages) return;
    currentStage = stageNum;
    updateStageUI();

    if (typeof window.onSurpriseStageChanged === 'function') {
      window.onSurpriseStageChanged(currentStage);
    }

    // Auto-start movie when entering Surprise 5
    if (currentStage === 5) {
      startFriendshipMovie();
    }
  }

  // Back button
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      if (currentStage > 1) {
        goToStage(currentStage - 1);
      }
    });
  }

  // Next buttons
  if (toStage2Btn) {
    toStage2Btn.addEventListener('click', () => {
      goToStage(2);
      showToast('Surprise 2: Seven Years of Us 📸');
    });
  }

  if (toStage3Btn) {
    toStage3Btn.addEventListener('click', () => {
      goToStage(3);
      showToast('Surprise 3: Nicknames & Why You Are So Special 🎀');
    });
  }

  if (toStage4Btn) {
    toStage4Btn.addEventListener('click', () => {
      goToStage(4);
      showToast('Surprise 4: A Little Gift For You 🎁');
    });
  }

  if (toStage5Btn) {
    toStage5Btn.addEventListener('click', () => {
      goToStage(5);
      showToast('Surprise 5: Our Friendship Movie 🎬✨');
    });
  }

  if (toStage6Btn) {
    toStage6Btn.addEventListener('click', () => {
      goToStage(6);
      showToast('Surprise 6: My Forever Person 🤍');
      if (triggerConfettiBurst) {
        triggerConfettiBurst(window.innerWidth / 2, window.innerHeight / 3);
      }
    });
  }

  // Final Action Buttons
  if (replayMovieBtn) {
    replayMovieBtn.addEventListener('click', () => {
      goToStage(5);
      replayMovieFromStart();
      showToast('Replaying Our Friendship Movie 🎬✨');
    });
  }

  if (restartAllSurprisesBtn) {
    restartAllSurprisesBtn.addEventListener('click', () => {
      goToStage(1);
      showToast('Restarting all six surprises from the beginning 🎀');
    });
  }

  updateStageUI();
}

/* ==========================================================================
   2. Live Birthday Countdown to December 24, 2026
   ========================================================================== */
function initCountdown() {
  const daysEl = document.getElementById('daysValue');
  const hoursEl = document.getElementById('hoursValue');
  const minutesEl = document.getElementById('minutesValue');
  const secondsEl = document.getElementById('secondsValue');
  const gridEl = document.getElementById('countdownGrid');
  const celebrationEl = document.getElementById('countdownCelebration');
  const noteEl = document.getElementById('countdownNote');

  // Exact target: December 24, 2026 00:00:00 local time
  const targetDate = new Date(2026, 11, 24, 0, 0, 0, 0);
  const targetEnd = new Date(2026, 11, 24, 23, 59, 59, 999);

  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (noteEl && tz) {
      noteEl.textContent = `Syncing to your local time (${tz})`;
    }
  } catch (e) {
    if (noteEl) noteEl.textContent = 'Syncing to your local time';
  }

  function update() {
    const now = new Date();

    if (now >= targetDate && now <= targetEnd) {
      if (gridEl) gridEl.classList.add('hidden');
      if (celebrationEl) celebrationEl.classList.remove('hidden');
      return;
    } else if (now > targetEnd) {
      if (gridEl) gridEl.classList.add('hidden');
      if (celebrationEl) {
        celebrationEl.classList.remove('hidden');
        const title = celebrationEl.querySelector('.celebration-title');
        const text = celebrationEl.querySelector('.celebration-text');
        if (title) title.textContent = "It’s your day, Babeee! Happy 25th Birthday! 🎂💗";
        if (text) text.textContent = "Seven years of us, and a lifetime of memories ahead!";
      }
      return;
    }

    if (gridEl) gridEl.classList.remove('hidden');
    if (celebrationEl) celebrationEl.classList.add('hidden');

    const diff = targetDate.getTime() - now.getTime();
    if (diff <= 0) return;

    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / (3600 * 24));
    const hours = Math.floor((totalSeconds % (3600 * 24)) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
    if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
    if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, '0');
    if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, '0');
  }

  update();
  setInterval(update, 1000);
}

/* ==========================================================================
   3. Ambient Floating Hearts & Petals Canvas
   ========================================================================== */
let triggerConfettiBurst = null;

function initFloatingCanvas() {
  const canvas = document.getElementById('floatingCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const ambientCount = prefersReducedMotion ? 10 : 28;
  const particles = [];
  const colors = [
    'rgba(249, 203, 210, 0.7)',
    'rgba(238, 147, 160, 0.6)',
    'rgba(234, 240, 233, 0.7)',
    'rgba(243, 239, 249, 0.7)',
    'rgba(255, 230, 234, 0.8)'
  ];

  class AmbientParticle {
    constructor() { this.reset(true); }
    reset(initial = false) {
      this.x = Math.random() * width;
      this.y = initial ? Math.random() * height : -20;
      this.size = Math.random() * 8 + 6;
      this.speedY = Math.random() * 0.6 + 0.3;
      this.speedX = Math.random() * 0.5 - 0.25;
      this.angle = Math.random() * Math.PI * 2;
      this.angularSpeed = (Math.random() - 0.5) * 0.02;
      this.color = colors[Math.floor(Math.random() * colors.length)];
      this.type = Math.random() > 0.45 ? 'petal' : 'heart';
      this.opacity = Math.random() * 0.45 + 0.3;
    }
    update() {
      if (prefersReducedMotion) return;
      this.y += this.speedY;
      this.x += Math.sin(this.angle) * 0.4 + this.speedX;
      this.angle += this.angularSpeed;
      if (this.y > height + 20 || this.x < -20 || this.x > width + 20) {
        this.reset(false);
      }
    }
    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(this.angle);
      ctx.globalAlpha = this.opacity;
      ctx.fillStyle = this.color;
      if (this.type === 'heart') {
        const s = this.size * 0.7;
        ctx.beginPath();
        ctx.moveTo(0, s / 4);
        ctx.bezierCurveTo(-s / 2, -s / 2, -s, s / 3, 0, s);
        ctx.bezierCurveTo(s, s / 3, s / 2, -s / 2, 0, s / 4);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.ellipse(0, 0, this.size * 0.6, this.size * 1.1, Math.PI / 4, 0, 2 * Math.PI);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  for (let i = 0; i < ambientCount; i++) {
    particles.push(new AmbientParticle());
  }

  let confettiParticles = [];
  class ConfettiPiece {
    constructor(x, y) {
      this.x = x;
      this.y = y;
      const angle = Math.random() * Math.PI * 2;
      const velocity = Math.random() * 8 + 3;
      this.vx = Math.cos(angle) * velocity;
      this.vy = Math.sin(angle) * velocity - 3;
      this.gravity = 0.18;
      this.friction = 0.98;
      this.rotation = Math.random() * 360;
      this.rotSpeed = (Math.random() - 0.5) * 8;
      this.size = Math.random() * 9 + 6;
      this.color = colors[Math.floor(Math.random() * colors.length)];
      this.alpha = 1;
      this.decay = Math.random() * 0.015 + 0.01;
      this.isHeart = Math.random() > 0.4;
    }
    update() {
      this.vx *= this.friction;
      this.vy *= this.friction;
      this.vy += this.gravity;
      this.x += this.vx;
      this.y += this.vy;
      this.rotation += this.rotSpeed;
      this.alpha -= this.decay;
    }
    draw() {
      if (this.alpha <= 0) return;
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate((this.rotation * Math.PI) / 180);
      ctx.globalAlpha = Math.max(0, this.alpha);
      ctx.fillStyle = this.color;
      if (this.isHeart) {
        const s = this.size * 0.8;
        ctx.beginPath();
        ctx.moveTo(0, s / 4);
        ctx.bezierCurveTo(-s / 2, -s / 2, -s, s / 3, 0, s);
        ctx.bezierCurveTo(s, s / 3, s / 2, -s / 2, 0, s / 4);
        ctx.fill();
      } else {
        ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size * 0.6);
      }
      ctx.restore();
    }
  }

  triggerConfettiBurst = function(originX = width / 2, originY = height / 2) {
    const count = prefersReducedMotion ? 18 : 65;
    for (let i = 0; i < count; i++) {
      confettiParticles.push(new ConfettiPiece(originX, originY));
    }
  };

  function render() {
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();
    }
    for (let i = confettiParticles.length - 1; i >= 0; i--) {
      confettiParticles[i].update();
      confettiParticles[i].draw();
      if (confettiParticles[i].alpha <= 0) {
        confettiParticles.splice(i, 1);
      }
    }
    requestAnimationFrame(render);
  }
  render();
}

/* ==========================================================================
   4. Surprise 1: Interactive Envelope & Letter Reveal
   ========================================================================== */
function initEnvelopeSurprise1() {
  const envelope = document.getElementById('heroEnvelope');
  const openBtn = document.getElementById('openFirstSurpriseBtn');
  const letterCard = document.getElementById('surprise1Letter');
  const hint = document.getElementById('envelopeHint');
  const btnWrap = document.getElementById('envelopeBtnWrap');

  function openEnvelope() {
    if (envelope) envelope.classList.add('open');
    if (hint) hint.textContent = '✨ Letter opened with love! ✨';
    if (btnWrap) btnWrap.classList.add('hidden');

    setTimeout(() => {
      if (letterCard) {
        letterCard.classList.remove('hidden');
        letterCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 450);
  }

  if (envelope) {
    envelope.addEventListener('click', openEnvelope);
    envelope.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openEnvelope();
      }
    });
  }

  if (openBtn) {
    openBtn.addEventListener('click', openEnvelope);
  }
}

/* ==========================================================================
   5. Surprise 2: 16 Memories Scrapbook Gallery (Local Previews & Lightbox)
   ========================================================================== */
const uploadedPhotoUrls = {}; // Tracks active local object URLs

const defaultBestiePhotos = {
  1: 'asserts/bestie 1.png',
  2: 'asserts/bestie2.png',
  3: 'asserts/bestie3.png',
  4: 'asserts/bestie 4.png',
  5: 'asserts/bestie5.png',
  6: 'asserts/bestie 6.png',
  7: 'asserts/bestie7.png',
  8: 'asserts/bestie 8.png',
  9: 'asserts/bestie 9.png',
  10: 'asserts/bestie 10.png',
  11: 'asserts/Best Friends 11.png',
  12: 'asserts/bestie 12.png',
  13: 'asserts/besties 13.png',
  14: 'asserts/besties 14.png',
  15: 'asserts/bestie15.png',
  16: 'asserts/Bestie 16.png'
};

function initScrapbookGallery() {
  const cardIds = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16];

  // Lightbox elements
  const lightboxModal = document.getElementById('photoLightboxModal');
  const lightboxBackdrop = document.getElementById('lightboxBackdrop');
  const lightboxCloseBtn = document.getElementById('lightboxCloseBtn');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTag = document.getElementById('lightboxTag');
  const lightboxCaption = document.getElementById('lightboxCaption');

  function openLightbox(src, tagText, captionText) {
    if (!lightboxModal || !lightboxImg) return;
    lightboxImg.src = src;
    if (lightboxTag) lightboxTag.textContent = tagText || 'Memory 🤍';
    if (lightboxCaption) lightboxCaption.textContent = captionText || 'Special moment with Babeee';
    lightboxModal.classList.remove('hidden');
  }

  function closeLightbox() {
    if (!lightboxModal) return;
    lightboxModal.classList.add('hidden');
    if (lightboxImg) lightboxImg.src = '';
  }

  if (lightboxCloseBtn) lightboxCloseBtn.addEventListener('click', closeLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeLightbox);
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightboxModal && !lightboxModal.classList.contains('hidden')) {
      closeLightbox();
    }
  });

  // Setup each card
  cardIds.forEach(id => {
    const fileInput = document.getElementById(`photoInput${id}`);
    const previewImg = document.getElementById(`previewImg${id}`);
    const placeholder = document.getElementById(`placeholder${id}`);
    const imgWrapper = document.getElementById(`imgWrapper${id}`);
    const cardEl = document.getElementById(`memoryCard${id}`);
    const resetBtn = document.querySelector(`.btn-reset-photo[data-target="${id}"]`);

    // Click on photo wrapper opens Lightbox zoom
    if (imgWrapper && previewImg) {
      function triggerZoom() {
        const currentSrc = previewImg.src;
        if (!currentSrc || previewImg.classList.contains('hidden')) return;
        const tagText = cardEl ? cardEl.querySelector('.polaroid-tag')?.textContent : `Memory ${id}`;
        const captionText = cardEl ? cardEl.querySelector('.polaroid-caption span')?.textContent : '';
        openLightbox(currentSrc, tagText, captionText);
      }

      imgWrapper.addEventListener('click', triggerZoom);
      imgWrapper.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          triggerZoom();
        }
      });
    }

    if (!fileInput) return;

    // File input change
    fileInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;

      if (uploadedPhotoUrls[id]) {
        URL.revokeObjectURL(uploadedPhotoUrls[id]);
        delete uploadedPhotoUrls[id];
      }

      const url = URL.createObjectURL(file);
      uploadedPhotoUrls[id] = url;

      if (previewImg && placeholder) {
        previewImg.src = url;
        previewImg.classList.remove('hidden');
        placeholder.classList.add('hidden');
      }
      showToast(`Memory ${id} photo updated locally! 📸`);
    });

    // Reset button restores the original bestie photo
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (uploadedPhotoUrls[id]) {
          URL.revokeObjectURL(uploadedPhotoUrls[id]);
          delete uploadedPhotoUrls[id];
        }
        if (fileInput) fileInput.value = '';
        if (previewImg) {
          const originalSrc = defaultBestiePhotos[id] || '';
          if (originalSrc) {
            previewImg.src = originalSrc;
            previewImg.classList.remove('hidden');
            if (placeholder) placeholder.classList.add('hidden');
            showToast(`Memory ${id} restored to original bestie photo! 🌸`);
          } else {
            previewImg.src = '';
            previewImg.classList.add('hidden');
            if (placeholder) placeholder.classList.remove('hidden');
            showToast(`Memory ${id} reset to placeholder.`);
          }
        }
      });
    }
  });

  // Filter tabs logic
  const filterBtns = document.querySelectorAll('.scrapbook-filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter') || 'all';

      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      cardIds.forEach(id => {
        const card = document.getElementById(`memoryCard${id}`);
        if (!card) return;

        const cat = card.getAttribute('data-category');
        if (filter === 'all' || filter === cat) {
          card.classList.remove('filter-hidden');
        } else {
          card.classList.add('filter-hidden');
        }
      });
    });
  });

  window.addEventListener('beforeunload', () => {
    Object.keys(uploadedPhotoUrls).forEach(id => {
      URL.revokeObjectURL(uploadedPhotoUrls[id]);
    });
  });
}

/* ==========================================================================
   6. Surprise 3: Our Little Nicknames (3D Flip Cards)
   ========================================================================== */
function initNicknameFlipCards() {
  const cards = document.querySelectorAll('.flip-card');

  cards.forEach(card => {
    function toggleFlip() {
      const isFlipped = card.classList.toggle('flipped');
      card.setAttribute('aria-expanded', isFlipped ? 'true' : 'false');
      if (isFlipped && typeof window.boostDanceCrewCheer === 'function') {
        window.boostDanceCrewCheer('Cutest nickname!! 🧸');
      }
    }

    card.addEventListener('click', toggleFlip);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleFlip();
      }
    });
  });
}

/* ==========================================================================
   7. Surprise 4: A Little Gift for You (Animated Box & Note)
   ========================================================================== */
function initGiftBoxSurprise() {
  const giftBox = document.getElementById('stage4GiftBox');
  const unboxedCard = document.getElementById('unboxedCard');
  const hint = document.getElementById('giftHint');
  const secondNoteBtn = document.getElementById('openSecondNoteBtn');
  const secondNoteContent = document.getElementById('secondNoteContent');

  if (giftBox && unboxedCard) {
    giftBox.addEventListener('click', () => {
      giftBox.classList.add('open');
      if (hint) hint.textContent = '✨ Untied with love for Babeee! ✨';

      if (triggerConfettiBurst) {
        const rect = giftBox.getBoundingClientRect();
        triggerConfettiBurst(rect.left + rect.width / 2, rect.top + rect.height / 2);
      }

      setTimeout(() => {
        unboxedCard.classList.remove('hidden');
        unboxedCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 450);
    });
  }

  if (secondNoteBtn && secondNoteContent) {
    secondNoteBtn.addEventListener('click', () => {
      secondNoteContent.classList.remove('hidden');
      secondNoteBtn.classList.add('hidden');
      showToast('Opened a second note for Nana 🥹');
    });
  }
}

/* ==========================================================================
   8. Surprise 5: Why You Are So Special (6 Expandable Cards)
   ========================================================================== */
function initReasonCards() {
  const cards = document.querySelectorAll('.reason-expand-card');

  cards.forEach(card => {
    function toggleCard() {
      const isOpen = card.classList.toggle('open');
      card.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      if (isOpen && typeof window.boostDanceCrewCheer === 'function') {
        window.boostDanceCrewCheer('Sooo true!! 💗');
      }
    }

    card.addEventListener('click', toggleCard);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleCard();
      }
    });
  });
}

/* ==========================================================================
   9. Surprise 6: Our Friendship Movie (Real Video Player with Dynamic Captions)
   ========================================================================== */
function initFriendshipMovie() {
  const video = document.getElementById('friendshipMovieVideo');
  const playPauseBtn = document.getElementById('moviePlayPauseBtn');
  const playIcon = document.getElementById('moviePlayIcon');
  const playLabel = document.getElementById('moviePlayLabel');
  const replayBtn = document.getElementById('movieReplayBtn');
  const muteBtn = document.getElementById('movieMuteBtn');
  const muteIcon = document.getElementById('movieMuteIcon');
  const muteLabel = document.getElementById('movieMuteLabel');
  const fullscreenBtn = document.getElementById('movieFullscreenBtn');
  const scrubber = document.getElementById('movieScrubber');
  const progressBar = document.getElementById('movieProgressBar');
  const timeDisplay = document.getElementById('movieTimeDisplay');
  const bigPlayOverlay = document.getElementById('bigPlayOverlay');
  if (!video) return;

  // Video is completely silent with no audio sound
  video.muted = true;

  function formatTime(seconds) {
    if (isNaN(seconds) || seconds < 0) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  }

  function updatePlayState(isPlaying) {
    if (isPlaying) {
      if (playIcon) playIcon.textContent = '⏸';
      if (playLabel) playLabel.textContent = 'Pause';
      if (bigPlayOverlay) bigPlayOverlay.classList.add('hidden');
    } else {
      if (playIcon) playIcon.textContent = '▶';
      if (playLabel) playLabel.textContent = 'Play';
      if (bigPlayOverlay) bigPlayOverlay.classList.remove('hidden');
    }
  }

  function togglePlay() {
    if (video.paused || video.ended) {
      video.play().then(() => {
        updatePlayState(true);
      }).catch(() => {
        // Autoplay policy fallback: mute and play
        video.muted = true;
        video.play();
        updatePlayState(true);
      });
    } else {
      video.pause();
      updatePlayState(false);
    }
  }

  if (playPauseBtn) playPauseBtn.addEventListener('click', togglePlay);
  if (bigPlayOverlay) bigPlayOverlay.addEventListener('click', togglePlay);
  video.addEventListener('click', togglePlay);

  video.addEventListener('play', () => updatePlayState(true));
  video.addEventListener('pause', () => updatePlayState(false));

  if (replayBtn) {
    replayBtn.addEventListener('click', () => {
      video.currentTime = 0;
      video.play();
      updatePlayState(true);
      showToast('Replaying Our Friendship Movie 🎬✨');
    });
  }

  if (muteBtn) {
    muteBtn.addEventListener('click', () => {
      video.muted = !video.muted;
      if (video.muted) {
        if (muteIcon) muteIcon.textContent = '🔇';
        if (muteLabel) muteLabel.textContent = 'Muted';
      } else {
        if (muteIcon) muteIcon.textContent = '🔊';
        if (muteLabel) muteLabel.textContent = 'Sound On';
      }
    });
  }

  if (fullscreenBtn) {
    fullscreenBtn.addEventListener('click', () => {
      const container = document.getElementById('movieScreen') || video;
      if (!document.fullscreenElement) {
        if (container.requestFullscreen) {
          container.requestFullscreen();
        } else if (video.webkitEnterFullscreen) {
          video.webkitEnterFullscreen();
        }
      } else {
        if (document.exitFullscreen) document.exitFullscreen();
      }
    });
  }

  // Scrubber seeking
  if (scrubber) {
    scrubber.addEventListener('click', (e) => {
      const rect = scrubber.getBoundingClientRect();
      const clickPos = (e.clientX - rect.left) / rect.width;
      if (video.duration) {
        video.currentTime = clickPos * video.duration;
      }
    });
  }

  // Dynamic emotional subtitles based on video time
  const movieSubtitles = [
    { start: 0, end: 8, text: "“Every beautiful story has a beginning… 7 years of us, Babeee. 🤍”" },
    { start: 8, end: 17, text: "“Seven years ago, two strangers became each other's favorite person. ✨”" },
    { start: 17, end: 25, text: "“The late-night talks, silly laughter, and memories that stay forever. 🌸”" },
    { start: 25, end: 34, text: "“Through every storm and every sunshine, you remained my constant. 🌷”" },
    { start: 34, end: 43, text: "“No matter where life takes us, you will always be my person, Nana. 🥹”" },
    { start: 43, end: 52, text: "“Seven years down… and a whole lifetime of memories still waiting for us. 💗”" },
    { start: 52, end: 75, text: "“Happy 25th Birthday, my Babeee! You are loved beyond words. 🎂🎀✨”" }
  ];

  video.addEventListener('timeupdate', () => {
    const cur = video.currentTime;
    const dur = video.duration || 68;

    if (progressBar && dur) {
      const pct = (cur / dur) * 100;
      progressBar.style.width = `${pct}%`;
    }

    if (timeDisplay) {
      timeDisplay.textContent = `${formatTime(cur)} / ${formatTime(dur)}`;
    }

    if (captionText) {
      const currentSub = movieSubtitles.find(s => cur >= s.start && cur < s.end);
      if (currentSub && captionText.textContent !== currentSub.text) {
        captionText.textContent = currentSub.text;
      }
    }
  });

  video.addEventListener('ended', () => {
    updatePlayState(false);
    if (triggerConfettiBurst) {
      triggerConfettiBurst(window.innerWidth / 2, window.innerHeight / 3);
    }
    showToast('Happy 25th Birthday, Babeee! 🎂💗');
  });
}

function startFriendshipMovie() {
  const video = document.getElementById('friendshipMovieVideo');
  if (video) {
    // Attempt smooth play
    video.play().catch(() => {
      // Browser policy: will play on click of the big play button overlay
    });
  }
}

function replayMovieFromStart() {
  const video = document.getElementById('friendshipMovieVideo');
  if (video) {
    video.currentTime = 0;
    video.play().catch(() => {});
  }
}

/* ==========================================================================
   10. Surprise 7: Birthday Cake 25 Flickering Candles
   ========================================================================== */
function initCakeCandles() {
  const row = document.getElementById('candlesRow');
  if (!row) return;

  row.innerHTML = '';
  // Generate exactly 25 glowing candles
  for (let i = 1; i <= 25; i++) {
    const candle = document.createElement('div');
    candle.className = 'cake-candle';
    candle.title = `Candle ${i} of 25`;

    const flame = document.createElement('div');
    flame.className = 'candle-flame';
    flame.style.animationDelay = `${(i * 0.08) % 1.2}s`;

    candle.appendChild(flame);
    row.appendChild(candle);
  }
}

/* ==========================================================================
   10B. Surprise 7: Interactive Cake Tap Wish Surprise
   ========================================================================== */
function initFinaleCakeSurprise() {
  const cakeBtn = document.getElementById('finaleCakeBtn');
  const wishCard = document.getElementById('cakeWishSurprise');
  const wishText = document.getElementById('cakeWishText');
  const tapHint = document.getElementById('cakeTapHint');
  if (!cakeBtn || !wishCard || !wishText) return;

  const cakeWishes = [
    "Close your eyes and make your 25th wish, Laluuuu — whatever your heart asks for today, I hope life gives you all of it and more. 💗",
    "May your 25th year bring soft mornings, loud laughter, peaceful nights, and endless love, Babeee.",
    "Seven years down and so many birthdays ahead — thank you for always being my favorite person, Nana.",
    "No matter how many candles glow on this cake, you will always shine brightest in my life, Bangaram.",
    "Here is to 25 years of your beautiful smile and a lifetime of memories still waiting for us, Ammayi."
  ];

  let wishIndex = 0;

  cakeBtn.addEventListener('click', () => {
    wishText.textContent = cakeWishes[wishIndex];
    wishIndex = (wishIndex + 1) % cakeWishes.length;

    wishCard.classList.remove('hidden');
    // Re-trigger popIn animation on repeat taps
    wishCard.style.animation = 'none';
    void wishCard.offsetWidth;
    wishCard.style.animation = '';

    cakeBtn.classList.remove('wished');
    void cakeBtn.offsetWidth;
    cakeBtn.classList.add('wished');

    if (tapHint) {
      tapHint.textContent = 'Make a wish! Tap the cake again for another blessing 💗';
    }

    if (typeof triggerConfettiBurst === 'function') {
      const rect = cakeBtn.getBoundingClientRect();
      triggerConfettiBurst(rect.left + rect.width / 2, rect.top + rect.height / 2);
    }

    showToast('Make a 25th birthday wish, Laluuuu! 🎂');
  });
}

/* ==========================================================================
   11. Toast Notification Feedback
   ========================================================================== */
let toastTimeout = null;
function showToast(message) {
  const toast = document.getElementById('toastNotification');
  const msgEl = document.getElementById('toastMessage');
  if (!toast || !msgEl) return;

  msgEl.textContent = message;
  toast.classList.remove('hidden');

  if (toastTimeout) clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.add('hidden');
  }, 3200);
}
