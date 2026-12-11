/**
 * A Magical 25th Birthday Surprise for Babeee 💗🎀
 * 7 Interactive Surprises • Pinterest-Inspired Scrapbook & Friendship Movie
 * 100% Client-Side, Zero External Dependencies, Zero Tracking.
 */

document.addEventListener('DOMContentLoaded', () => {
  initSplashScreen();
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

  // Total fairytale movie duration: exactly 60 seconds (1 minute)
  const TOTAL_DURATION = 60;
  let startTime = performance.now();
  let animationFrameId = null;
  let completed = false;
  let currentScene = 1;

  // 6 Smooth Moments (10 seconds each = 60 seconds total)
  const sceneData = {
    1: { name: "The Magical Beginning", chapter: "Moment 1 • 0–10s", status: "Wishing you the most magical 25th Birthday, Lalasa...", theme: "theme-scene-1" },
    2: { name: "The Floating Dream World", chapter: "Moment 2 • 10–20s", status: "Where every wish is wrapped with endless love for you, Babeee...", theme: "theme-scene-2" },
    3: { name: "Seven Years of Memories", chapter: "Moment 3 • 20–30s", status: "Through every laugh and memory, you still feel like home, Nana...", theme: "theme-scene-3" },
    4: { name: "Pure Magic Moments", chapter: "Moment 4 • 30–40s", status: "Every moment brings us closer to your special surprises, Bangaram...", theme: "theme-scene-4" },
    5: { name: "The Garden of Seven Stars", chapter: "Moment 5 • 40–50s", status: "Seven stars, seven surprises, all made just for you, Babeee...", theme: "theme-scene-5" },
    6: { name: "The Final Surprise", chapter: "Moment 6 • 50–60s", status: "Something magical is waiting for you... Get ready, Babeee! 💗", theme: "theme-scene-6" }
  };

  const sceneStartTimes = { 1: 0, 2: 10, 3: 20, 4: 30, 5: 40, 6: 50 };

  const sweetQuotes = [
    "“25 Years of Brightening the World with Your Smile”",
    "“Seven Years of Friendship That Feels Like Home”",
    "“The Cutest Babeee, Sweetest Ammayi, Most Precious Bangaram”",
    "“You Are Someone I Treasure More Than Words Can Say”",
    "“Every Single Moment with You is a Memory I Cherish”"
  ];

  // Preload active splash images into memory immediately
  const imageAssets = [
    'asserts/fairytale_teddy.jpg',
    'asserts/bestie 1.png',
    'asserts/bestie2.png',
    'asserts/bestie3.png',
    'asserts/bestie 4.png'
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

    // 5. Falling Flower Petals (Scene 3 & 4)
    if (currentScene === 3 || currentScene === 4) {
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

    // 6. Glowing Fairytale Fireflies (Scene 5)
    if (currentScene === 5) {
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

    // 7. Cascading Celebration Confetti (Scene 6)
    if (currentScene === 6) {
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
    for (let i = 1; i <= 6; i++) {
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
    if (liveSecs) liveSecs.textContent = '060';
    if (timerBadge) timerBadge.textContent = '01:00 / 01:00';
    if (statusText) statusText.textContent = 'Opening your 25th Birthday World, Babeee! 🎂💗';

    // Celebration confetti burst in center of screen
    if (typeof triggerConfettiBurst === 'function') {
      triggerConfettiBurst(window.innerWidth / 2, window.innerHeight / 2);
    }

    setTimeout(() => {
      splash.classList.add('fade-out');
      showToast('Welcome to your 25th Birthday World, Babeee! 🎀');
      setTimeout(() => {
        splash.style.display = 'none';
      }, 950);
    }, 450);
  }

  // ------------------------------------------------------------------------
  // Master Animation Frame Loop (Syncs Canvas, Clock, & 6 Moments for 60s)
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
    if (timerBadge) timerBadge.textContent = `${formatTimer(elapsed)} / 01:00`;

    // Determine and set active moment according to 60s (1 minute) timeline
    let targetScene = 1;
    if (elapsed >= 50) {
      targetScene = 6;
    } else if (elapsed >= 40) {
      targetScene = 5;
    } else if (elapsed >= 30) {
      targetScene = 4;
    } else if (elapsed >= 20) {
      targetScene = 3;
    } else if (elapsed >= 10) {
      targetScene = 2;
    } else {
      targetScene = 1;
    }

    if (currentScene !== targetScene) {
      setActiveScene(targetScene);
    }

    // Scene 4: Revolving sweet quotes every 2 seconds
    if (targetScene === 4) {
      if (countdownHeroDisplay) {
        countdownHeroDisplay.textContent = currentSecond;
      }
      if (countdownSweetQuote) {
        const quoteIdx = Math.floor(Math.max(0, elapsed - 30) / 2) % sweetQuotes.length;
        const quoteEl = countdownSweetQuote.querySelector('.quote-text');
        if (quoteEl && quoteEl.textContent !== sweetQuotes[quoteIdx]) {
          quoteEl.textContent = sweetQuotes[quoteIdx];
        }
      }
    }

    // Scene 6: Update countdown tag
    if (targetScene === 6 && finalCountdownTag) {
      const remaining = Math.max(1, Math.ceil(TOTAL_DURATION - elapsed));
      finalCountdownTag.textContent = `Opening your world in ${remaining}s...`;
    }

    // Render Canvas particles
    drawCanvasParticles(elapsed);

    // Exactly at 60 seconds (1 minute), automatically finish and reveal Surprise 1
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

  // Replay Splash Screen button in Surprise 7
  if (replaySplashBtn) {
    replaySplashBtn.addEventListener('click', () => {
      completed = false;
      confetti = [];
      startTime = performance.now();
      splash.style.display = 'flex';
      splash.classList.remove('fade-out');

      if (fill) fill.style.width = '0%';
      if (percentText) percentText.textContent = '0%';
      if (liveSecs) liveSecs.textContent = '001';
      if (timerBadge) timerBadge.textContent = '00:00 / 01:00';

      setActiveScene(1);
      window.scrollTo({ top: 0, behavior: 'smooth' });

      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      animationFrameId = requestAnimationFrame(tick);
    });
  }
}

/* ==========================================================================
   1. Multi-Stage Navigation Engine (Exactly 7 Sequential Surprises)
   ========================================================================== */
let currentStage = 1;
const totalStages = 7;

const stageTitles = {
  1: "Surprise 1: A Little Letter",
  2: "Surprise 2: Seven Years of Us",
  3: "Surprise 3: Our Little Nicknames",
  4: "Surprise 4: A Little Gift for You",
  5: "Surprise 5: Why You Are So Special",
  6: "Surprise 6: Our Friendship Movie",
  7: "Surprise 7: My Forever Person"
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
  const toStage7Btn = document.getElementById('toStage7Btn');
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

    // Update Progress Indicator (7 hearts)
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

    // Auto-start movie when entering Surprise 6
    if (currentStage === 6) {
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
      showToast('Surprise 3: Our Little Nicknames 🎀');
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
      showToast('Surprise 5: Why You Are So Special 🌸');
    });
  }

  if (toStage6Btn) {
    toStage6Btn.addEventListener('click', () => {
      goToStage(6);
      showToast('Surprise 6: Our Friendship Movie 🎬✨');
    });
  }

  if (toStage7Btn) {
    toStage7Btn.addEventListener('click', () => {
      goToStage(7);
      showToast('Surprise 7: My Forever Person 🤍');
      if (triggerConfettiBurst) {
        triggerConfettiBurst(window.innerWidth / 2, window.innerHeight / 3);
      }
    });
  }

  // Final Action Buttons
  if (replayMovieBtn) {
    replayMovieBtn.addEventListener('click', () => {
      goToStage(6);
      replayMovieFromStart();
      showToast('Replaying Our Friendship Movie 🎬✨');
    });
  }

  if (restartAllSurprisesBtn) {
    restartAllSurprisesBtn.addEventListener('click', () => {
      goToStage(1);
      showToast('Restarting all seven surprises from the beginning 🎀');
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
    "Close your eyes and make your 25th wish, Lalasa — whatever your heart asks for today, I hope life gives you all of it and more. 💗",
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

    showToast('Make a 25th birthday wish, Lalasa! 🎂');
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
