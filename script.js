const PATTERN_GENERATORS = [
  // 1. Exact Word Match
  () => {
    const words = ['cat', 'dog', 'wolf', 'code', 'node', 'rust', 'byte', 'data', 'grid'];
    const word = words[Math.floor(Math.random() * words.length)];
    return {
      pattern: word,
      hint: `Matches the exact word "${word}"`,
      validSample: word
    };
  },

  // 2. Variable Digits 12323232
  () => {
    const len = Math.floor(Math.random() * 4) + 2; // 2 to 5 digits
    return {
      pattern: `\\d{${len}}`,
      hint: `Matches exactly ${len} digits`,
      validSample: Array.from({ length: len }, () => Math.floor(Math.random() * 10)).join('')
    };
  },

  // 3. One or More Digits ++++
  () => ({
    pattern: '\\d+',
    hint: 'Matches one or more digits',
    validSample: String(Math.floor(Math.random() * 89999) + 10000)
  }),

  // 4. Exact Uppercase Letter Count
  () => {
    const count = Math.floor(Math.random() * 3) + 1; // 1 to 3
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let sample = '';
    for (let i = 0; i < count; i++) {
      sample += chars[Math.floor(Math.random() * chars.length)];
    }
    return {
      pattern: `[A-Z]{${count}}`,
      hint: `Matches exactly ${count} uppercase letter(s)`,
      validSample: sample
    };
  },

  // 5. Alternation or or or (a|b)
  () => {
    const options = [
      ['cat', 'dog'],
      ['yes', 'no'],
      ['red', 'blue'],
      ['a', 'b'],
      ['html', 'css']
    ];
    const pair = options[Math.floor(Math.random() * options.length)];
    const chosen = pair[Math.floor(Math.random() * pair.length)];
    return {
      pattern: `${pair[0]}|${pair[1]}`,
      hint: `Matches either "${pair[0]}" or "${pair[1]}"`,
      validSample: chosen
    };
  },

  // 6. Phone / Code Format (XXX-XXXX)
  () => {
    const p1 = Math.floor(Math.random() * 3) + 2; // 2 to 4
    const p2 = Math.floor(Math.random() * 3) + 3; // 3 to 5
    const s1 = Array.from({ length: p1 }, () => Math.floor(Math.random() * 10)).join('');
    const s2 = Array.from({ length: p2 }, () => Math.floor(Math.random() * 10)).join('');
    return {
      pattern: `\\d{${p1}}-\\d{${p2}}`,
      hint: `Matches digit format ${'X'.repeat(p1)}-${'X'.repeat(p2)}`,
      validSample: `${s1}-${s2}`
    };
  },

  // 7. Binary String
  () => {
    const len = [4, 8, 12][Math.floor(Math.random() * 3)];
    let sample = '';
    for (let i = 0; i < len; i++) {
      sample += Math.random() > 0.5 ? '1' : '0';
    }
    return {
      pattern: `[01]{${len}}`,
      hint: `Matches an ${len}-bit binary string`,
      validSample: sample
    };
  },

  // 8. Custom Letter Count
  () => {
    const len = Math.floor(Math.random() * 4) + 4; // 4 to 7
    const alpha = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let sample = '';
    for (let i = 0; i < len; i++) {
      sample += alpha[Math.floor(Math.random() * alpha.length)];
    }
    return {
      pattern: `[A-Za-z]{${len}}`,
      hint: `Matches exactly ${len} letters`,
      validSample: sample
    };
  },

  // 9. Hex Color Code
  () => {
    const isShort = Math.random() > 0.5;
    const len = isShort ? 3 : 6;
    const hexChars = '0123456789abcdef';
    let sample = '#';
    for (let i = 0; i < len; i++) {
      sample += hexChars[Math.floor(Math.random() * hexChars.length)];
    }
    return {
      pattern: `#[a-fA-F0-9]{${len}}`,
      hint: `Matches a ${len}-digit hex color code`,
      validSample: sample
    };
  },

  // 10. Zip Code Format
  () => {
    const zip = String(Math.floor(Math.random() * 89999) + 10000);
    return {
      pattern: '^\\d{5}$',
      hint: 'Matches exactly a 5-digit zip code',
      validSample: zip
    };
  },

  // 11. Simple Email Format
  () => {
    const users = ['user', 'admin', 'player', 'coder', 'test'];
    const domains = ['gmail', 'yahoo', 'domain', 'server'];
    const tlds = ['com', 'org', 'net', 'io'];
    const u = users[Math.floor(Math.random() * users.length)];
    const d = domains[Math.floor(Math.random() * domains.length)];
    const t = tlds[Math.floor(Math.random() * tlds.length)];
    return {
      pattern: '\\w+@\\w+\\.\\w+',
      hint: 'Matches a simple email format',
      validSample: `${u}@${d}.${t}`
    };
  },

  // 12. Lowercase Only
  () => {
    const len = Math.floor(Math.random() * 3) + 4; // 4 to 6
    const alpha = 'abcdefghijklmnopqrstuvwxyz';
    let sample = '';
    for (let i = 0; i < len; i++) {
      sample += alpha[Math.floor(Math.random() * alpha.length)];
    }
    return {
      pattern: `^[a-z]{${len}}$`,
      hint: `Matches exactly ${len} lowercase letters`,
      validSample: sample
    };
  },

  // 13. Time Format (H:MM or HH:MM)
  () => {
    const h = Math.floor(Math.random() * 12) + 1;
    const m = String(Math.floor(Math.random() * 50) + 10);
    return {
      pattern: '^(0?[1-9]|1[0-2]):[0-5][0-9]$',
      hint: 'Matches a 12-hour time format (e.g., 9:30 or 12:45)',
      validSample: `${h}:${m}`
    };
  },

  // 14. Date Format (MM/YYYY)
  () => {
    const month = String(Math.floor(Math.random() * 12) + 1).padStart(2, '0');
    const year = Math.floor(Math.random() * 10) + 2024;
    return {
      pattern: '^(0[1-9]|1[0-2])\\/\\d{4}$',
      hint: 'Matches date format MM/YYYY',
      validSample: `${month}/${year}`
    };
  },

  // 15. Single Digit Hour Format
  () => {
    const h = Math.floor(Math.random() * 9) + 1;
    const m = String(Math.floor(Math.random() * 50) + 10);
    return {
      pattern: '^[0-9]:[0-5][0-9]$',
      hint: 'Matches single-digit hour time format (e.g., 3:45)',
      validSample: `${h}:${m}`
    };
  }
];

// Helper function to build 10 randomized challenges kada round
function generateRandomizedPool(count = 10) {
  const shuffledGenerators = shuffleArray(PATTERN_GENERATORS);
  const selectedGenerators = shuffledGenerators.slice(0, count);
  return selectedGenerators.map(gen => gen());
}

const DIFFICULTY_SETTINGS = {
  easy: { 
    timeLimit: 20, 
    comparison: "Easy Level gives you 20 seconds per challenge. Designed for deliberate reading without heavy pressure compared to Medium (15s) or Hard (10s)." 
  },
  medium: { 
    timeLimit: 15, 
    comparison: "Medium Level gives you 15 seconds per challenge. Requires speedy pattern recognition compared to Easy Level." 
  },
  hard: { 
    timeLimit: 10, 
    comparison: "Hard Level gives you 10 seconds per challenge. The most intense level testing rapid recall and quick typing." 
  }
};

let currentDifficulty = 'easy';
let activeChallenges = [];
let currentIndex = 0;
let score = 0;
let timeLeft = 0;
let timerInterval = null;
let previewTimeout = null;
let isProcessingAnswer = false;

let solvedCount = 0;
let wrongCount = 0;
let skippedCount = 0;
let roundHistory = [];

// DOM Elements
const welcomeScreen = document.getElementById('welcome-screen');
const briefingScreen = document.getElementById('briefing-screen');
const gameScreen = document.getElementById('game-screen');
const gameCard = document.getElementById('game-card');
const endScreen = document.getElementById('end-screen');

const diffButtons = document.querySelectorAll('.diff-btn');
const startGameBtn = document.getElementById('start-game-btn');
const restartButton = document.getElementById('restart-button');
const quitButton = document.getElementById('quit-button');

const regexDisplay = document.getElementById('regex-display');
const hintEl = document.getElementById('hint');
const answerInput = document.getElementById('answer');
const charCountEl = document.getElementById('char-count');
const submitButton = document.getElementById('submit-button');
const skipButton = document.getElementById('skip-button');

const challengeNumberEl = document.getElementById('challenge-number');
const scoreEl = document.getElementById('score');
const timerDisplay = document.getElementById('timer-display');
const timerBar = document.getElementById('timer-bar');
const feedback = document.getElementById('feedback');
const scorePop = document.getElementById('score-pop');

// --- Web Audio API (Synthesized SFX Engine) ---
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function initAudio() {
  if (audioCtx.state === 'suspended') audioCtx.resume();
}

function playClickSound() {
  initAudio();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(400, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(200, audioCtx.currentTime + 0.05);
  
  gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.05);
  
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  
  osc.start();
  osc.stop(audioCtx.currentTime + 0.05);
}

function playStartSound() {
  initAudio();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(150, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(450, audioCtx.currentTime + 0.2);
  
  gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.2);
  
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  
  osc.start();
  osc.stop(audioCtx.currentTime + 0.2);
}

function playHighlightSound() {
  initAudio();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  
  osc.type = 'sine';
  osc.frequency.setValueAtTime(523.25, audioCtx.currentTime); // C5
  osc.frequency.exponentialRampToValueAtTime(659.25, audioCtx.currentTime + 0.12); // E5
  
  gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.12);
  
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  
  osc.start();
  osc.stop(audioCtx.currentTime + 0.12);
}

function playTingSound() {
  initAudio();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  
  osc.type = 'sine';
  osc.frequency.setValueAtTime(880, audioCtx.currentTime); 
  osc.frequency.exponentialRampToValueAtTime(1760, audioCtx.currentTime + 0.15); 
  
  gain.gain.setValueAtTime(0.3, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);
  
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  
  osc.start();
  osc.stop(audioCtx.currentTime + 0.3);
}

function playWrongSound() {
  initAudio();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(150, audioCtx.currentTime);
  osc.frequency.linearRampToValueAtTime(60, audioCtx.currentTime + 0.25);
  
  gain.gain.setValueAtTime(0.3, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.25);
  
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  
  osc.start();
  osc.stop(audioCtx.currentTime + 0.25);
}

function playSkipSound() {
  initAudio();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  
  osc.type = 'sine';
  osc.frequency.setValueAtTime(300, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(150, audioCtx.currentTime + 0.15);
  
  gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.15);
  
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  
  osc.start();
  osc.stop(audioCtx.currentTime + 0.15);
}

function playWinSound() {
  initAudio();
  const notes = [523.25, 659.25, 783.99, 1046.50];
  notes.forEach((freq, index) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    
    osc.type = 'triangle';
    osc.frequency.value = freq;
    
    const startTime = audioCtx.currentTime + (index * 0.1);
    gain.gain.setValueAtTime(0.25, startTime);
    gain.gain.exponentialRampToValueAtTime(0.01, startTime + 0.25);
    
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    
    osc.start(startTime);
    osc.stop(startTime + 0.25);
  });
}

function playLoseSound() {
  initAudio();
  const notes = [300, 260, 220, 180];
  notes.forEach((freq, index) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    
    osc.type = 'sawtooth';
    osc.frequency.value = freq;
    
    const startTime = audioCtx.currentTime + (index * 0.12);
    gain.gain.setValueAtTime(0.25, startTime);
    gain.gain.exponentialRampToValueAtTime(0.01, startTime + 0.2);
    
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    
    osc.start(startTime);
    osc.stop(startTime + 0.2);
  });
}

// Attach audio feedback on button interactions
document.addEventListener('click', (e) => {
  if (e.target.tagName === 'BUTTON' || e.target.closest('button')) {
    playClickSound();
  }
});

// Event Listeners
diffButtons.forEach(btn => {
  btn.addEventListener('click', () => showBriefing(btn.dataset.difficulty));
});

startGameBtn.addEventListener('click', () => {
  playStartSound();
  startGame();
});

restartButton.addEventListener('click', () => {
  endScreen.classList.add('hidden');
  welcomeScreen.classList.remove('hidden');
});

quitButton.addEventListener('click', quitGame);
submitButton.addEventListener('click', evaluateAnswer);
skipButton.addEventListener('click', skipChallenge);

// Live Input Character Counter
answerInput.addEventListener('input', () => {
  charCountEl.textContent = answerInput.value.length;
});

answerInput.addEventListener('keyup', (e) => {
  if (e.key === 'Enter' && !submitButton.disabled) evaluateAnswer();
});

function shuffleArray(arr) {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function anchorIfNeeded(p) {
  let res = p;
  if (!res.startsWith('^')) res = '^' + res;
  if (!res.endsWith('$')) res = res + '$';
  return res;
}

function showBriefing(diff) {
  currentDifficulty = diff;
  welcomeScreen.classList.add('hidden');
  briefingScreen.classList.remove('hidden');

  document.getElementById('briefing-comparison').textContent = DIFFICULTY_SETTINGS[diff].comparison;
  
  const listEl = document.getElementById('briefing-pattern-list');
  listEl.innerHTML = '';
  
  // Dynamically generate a preview sample of patterns for briefing
  const previewPool = PATTERN_GENERATORS.map(gen => gen());
  previewPool.forEach(item => {
    const li = document.createElement('li');
    li.innerHTML = `<span>${item.hint}</span><span class="pattern-code">/${item.pattern}/</span>`;
    listEl.appendChild(li);
  });
}

function startTimer() {
  const maxTime = DIFFICULTY_SETTINGS[currentDifficulty].timeLimit;
  timeLeft = maxTime;
  updateTimerUI(maxTime);

  if (timerInterval) clearInterval(timerInterval);

  timerInterval = setInterval(() => {
    timeLeft -= 0.1;
    
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      processResult(false, 'Time Expired!');
    } else {
      updateTimerUI(maxTime);
    }
  }, 100);
}

function updateTimerUI(maxTime) {
  timerDisplay.textContent = `${Math.max(0, Math.ceil(timeLeft))}s`;
  const pct = Math.max(0, (timeLeft / maxTime) * 100);
  timerBar.style.width = `${pct}%`;
}

function stopTimer() {
  if (timerInterval) clearInterval(timerInterval);
  if (previewTimeout) clearTimeout(previewTimeout);
}

function startGame() {
  briefingScreen.classList.add('hidden');
  gameScreen.classList.remove('hidden');

  // Generate 10 fresh, dynamically calculated pattern objects
  activeChallenges = generateRandomizedPool(10);
  
  currentIndex = 0;
  score = 0;
  solvedCount = 0;
  wrongCount = 0;
  skippedCount = 0;
  roundHistory = [];

  scoreEl.textContent = score;
  showChallenge();
}

function showChallenge() {
  isProcessingAnswer = false;
  stopTimer();

  const item = activeChallenges[currentIndex];
  challengeNumberEl.textContent = currentIndex + 1;
  regexDisplay.textContent = `/${item.pattern}/`;
  hintEl.textContent = '💡 Hint: ' + item.hint;

  answerInput.value = '';
  charCountEl.textContent = '0';
  answerInput.className = '';
  
  feedback.textContent = '';
  feedback.className = 'feedback';
  gameCard.className = 'card horror-card';

  // --- 2-Second Highlight & Timer Delay ---
  regexDisplay.classList.add('highlight-pattern');
  playHighlightSound();

  // Lock input and submit buttons during highlight preview
  answerInput.disabled = true;
  submitButton.disabled = true;
  skipButton.disabled = true;
  
  const maxTime = DIFFICULTY_SETTINGS[currentDifficulty].timeLimit;
  timerDisplay.textContent = `PREVIEW...`;
  timerBar.style.width = `100%`;

  previewTimeout = setTimeout(() => {
    regexDisplay.classList.remove('highlight-pattern');
    
    // Unlock input controls
    answerInput.disabled = false;
    submitButton.disabled = false;
    skipButton.disabled = false;
    answerInput.focus();

    // Start timer countdown right after preview ends
    startTimer();
  }, 2000);
}

function triggerScorePop(points) {
  scorePop.textContent = `+${points}`;
  scorePop.classList.remove('hidden', 'pop-animate');
  void scorePop.offsetWidth;
  scorePop.classList.add('pop-animate');
}

function evaluateAnswer() {
  if (isProcessingAnswer || answerInput.disabled) return;

  const answer = answerInput.value.trim();
  const item = activeChallenges[currentIndex];
  const pattern = anchorIfNeeded(item.pattern);

  let re;
  try {
    re = new RegExp(pattern);
  } catch (e) {
    re = new RegExp(item.pattern);
  }

  const isCorrect = re.test(answer);
  processResult(isCorrect, isCorrect ? 'Correct!' : 'Incorrect!');
}

function skipChallenge() {
  if (isProcessingAnswer || skipButton.disabled) return;
  isProcessingAnswer = true;
  stopTimer();

  playSkipSound();
  skippedCount++;
  roundHistory.push({
    item: activeChallenges[currentIndex],
    userAnswer: 'Skipped',
    status: 'skipped'
  });

  animateSlideToNext();
}

function processResult(isCorrect, message) {
  if (isProcessingAnswer) return;
  isProcessingAnswer = true;
  stopTimer();

  const item = activeChallenges[currentIndex];

  if (isCorrect) {
    solvedCount++;
    const timeBonus = Math.max(0, Math.ceil(timeLeft) * 10);
    const pts = 100 + timeBonus;
    score += pts;
    scoreEl.textContent = score;

    playTingSound();
    triggerScorePop(pts);

    answerInput.classList.add('input-correct');
    gameCard.classList.add('correct-glow');
    feedback.textContent = '✔ Correct!';
    feedback.className = 'feedback correct';

    roundHistory.push({ item, userAnswer: answerInput.value, status: 'pass' });

    setTimeout(() => {
      animateSlideToNext();
    }, 700);

  } else {
    wrongCount++;
    playWrongSound();

    answerInput.classList.add('input-wrong');
    gameCard.classList.add('shake-card');
    feedback.textContent = message === 'Time Expired!' ? '⏳ Time Expired!' : '✖ Incorrect!';
    feedback.className = 'feedback incorrect';

    roundHistory.push({ item, userAnswer: answerInput.value || 'Time Expired', status: 'fail' });

    setTimeout(() => {
      animateSlideToNext();
    }, 900);
  }
}

function animateSlideToNext() {
  gameCard.classList.remove('correct-glow', 'shake-card');
  gameCard.classList.add('slide-out');

  setTimeout(() => {
    gameCard.classList.remove('slide-out');
    currentIndex++;

    if (currentIndex < activeChallenges.length) {
      showChallenge();
      gameCard.classList.add('slide-in');
      setTimeout(() => gameCard.classList.remove('slide-in'), 250);
    } else {
      endGame();
    }
  }, 250);
}

function quitGame() {
  if (confirm("Are you sure you want to quit this challenge?")) {
    stopTimer();
    gameScreen.classList.add('hidden');
    welcomeScreen.classList.remove('hidden');
  }
}

function endGame() {
  stopTimer();
  gameScreen.classList.add('hidden');
  endScreen.classList.remove('hidden');

  const accuracy = Math.round((solvedCount / 10) * 100);
  const isPassed = accuracy >= 70;

  const endTitle = document.getElementById('end-title');
  const endSubtitle = document.getElementById('end-subtitle');

  if (isPassed) {
    playWinSound();
    endTitle.textContent = "Mission Complete!";
    endTitle.style.color = "var(--success)";
    endSubtitle.textContent = "Great job! You met the required passing score.";
  } else {
    playLoseSound();
    endTitle.textContent = "Mission Failed!";
    endTitle.style.color = "var(--danger)";
    endSubtitle.textContent = "You did not achieve the required 70% passing grade.";
  }

  document.getElementById('final-score').textContent = score;
  document.getElementById('stat-solved').textContent = solvedCount;
  document.getElementById('stat-wrong').textContent = wrongCount;
  document.getElementById('stat-skipped').textContent = skippedCount;
  document.getElementById('stat-accuracy').textContent = `${accuracy}%`;

  const reviewContainer = document.getElementById('review-list');
  reviewContainer.innerHTML = '';

  roundHistory.forEach((record, index) => {
    const div = document.createElement('div');
    div.className = `review-item ${record.status === 'pass' ? 'pass' : 'fail'}`;
    
    div.innerHTML = `
      <div class="review-header">
        <span>#${index + 1} /${record.item.pattern}/</span>
        <span>${record.status.toUpperCase()}</span>
      </div>
      <div>Your Input: <em>${record.userAnswer}</em></div>
      <div>Correct Sample: <span class="review-sample">${record.item.validSample}</span> (${record.item.hint})</div>
    `;
    reviewContainer.appendChild(div);
  });
}