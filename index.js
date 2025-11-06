const quizData = [
  {
    field: "Astronomy",
    question: "What is the name of the galaxy that Earth is part of?",
    options: ["Andromeda Galaxy", "Triangulum Galaxy", "Sombrero Galaxy", "Milky Way Galaxy"],
    answer: 3,
    insight: "Our solar system orbits within the Milky Way Galaxy, a barred spiral galaxy.",
  },
  {
    field: "Botany",
    question: "Which part of a plant uses sunlight to make food?",
    options: ["Roots", "Leaves", "Stems", "Flowers"],
    answer: 1,
    insight: "Leaves contain chlorophyll, which captures sunlight for photosynthesis.",
  },
  {
    field: "Physics",
    question: "What force pulls objects toward the ground on Earth?",
    options: ["Friction", "Magnetism", "Gravity", "Electricity"],
    answer: 2,
    insight: "Gravity is the attractive force between objects with mass and keeps us grounded.",
  },
  {
    field: "Chemistry",
    question: "Water is made from which two elements?",
    options: [
      "Hydrogen and oxygen",
      "Carbon and oxygen",
      "Hydrogen and nitrogen",
      "Carbon and hydrogen",
    ],
    answer: 0,
    insight: "Each water molecule has two hydrogen atoms bonded to one oxygen atom (H₂O).",
  },
  {
    field: "Earth Science",
    question: "Which layer of Earth do we live on?",
    options: ["Core", "Mantle", "Crust", "Inner core"],
    answer: 2,
    insight: "The crust is the thin, solid outer layer where continents and oceans rest.",
  },
  {
    field: "Weather",
    question: "What tool do meteorologists use to measure temperature?",
    options: ["Barometer", "Thermometer", "Rain gauge", "Wind vane"],
    answer: 1,
    insight: "A thermometer uses materials that change with heat to display temperature.",
  },
  {
    field: "Space",
    question: "Which planet in our solar system is known as the Red Planet?",
    options: ["Mercury", "Venus", "Mars", "Jupiter"],
    answer: 2,
    insight: "Mars looks reddish because iron-rich dust covers much of its surface.",
  },
  {
    field: "Biology",
    question: "How many chambers does the human heart have?",
    options: ["Two", "Three", "Four", "Five"],
    answer: 2,
    insight: "The heart's four chambers pump oxygen-rich and oxygen-poor blood around the body.",
  },
  {
    field: "Ecology",
    question: "What do bees collect from flowers to make honey?",
    options: ["Water", "Nectar", "Pollen", "Sap"],
    answer: 1,
    insight: "Bees gather nectar, which they transform and store in the hive as honey.",
  },
  {
    field: "Human Body",
    question: "Which gas do humans need to breathe in order to stay alive?",
    options: ["Carbon dioxide", "Oxygen", "Hydrogen", "Nitrogen"],
    answer: 1,
    insight: "Oxygen is carried by the blood to help cells release energy from food.",
  },
];

const questionTitle = document.getElementById("question-title");
const optionsContainer = document.getElementById("options-container");
const progressBar = document.getElementById("progress-bar");
const questionCount = document.getElementById("question-count");
const scoreDisplay = document.getElementById("score-display");
const feedback = document.getElementById("feedback");
const nextBtn = document.getElementById("next-btn");
const resultsCard = document.getElementById("results-card");
const finalScore = document.getElementById("final-score");
const performanceMessage = document.getElementById("performance-message");
const restartBtn = document.getElementById("restart-btn");
const gravityTrigger = document.getElementById("gravity-trigger");
const pageHeader = document.querySelector("header");
const scorePanel = document.getElementById("score-panel");
const progressTrack = document.getElementById("progress-track");
const quizCard = document.getElementById("quiz-card");

let currentQuestionIndex = 0;
let score = 0;
let hasAnswered = false;

const GRAVITY_CLASS = "gravity-item";
const gravityState = {
  active: false,
  elements: [],
  frame: 0,
  dragging: null,
  pointerBound: false,
  resetTimer: null,
  snapshot: null,
};
let secretClickCount = 0;

const baseOptionClasses =
  "relative flex items-center gap-4 px-6 py-4 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm transition transform hover:-translate-y-0.5 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-aurora focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900";

const badgeClasses =
  "flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-sm font-semibold uppercase tracking-wider text-white/90";

const fieldPillClasses =
  "absolute -top-3 right-4 px-3 py-1 rounded-full bg-white/10 text-xs uppercase tracking-wide text-slate-200";

function init() {
  const staticGravityCandidates = [
    quizCard,
    pageHeader,
    questionTitle,
    scorePanel,
    progressTrack,
    feedback,
    nextBtn,
  ];

  staticGravityCandidates.forEach((element) => {
    if (element) {
      element.classList.add(GRAVITY_CLASS);
    }
  });

  if (gravityTrigger) {
    gravityTrigger.addEventListener("click", () => {
      if (gravityState.active) return;
      secretClickCount += 1;
      if (secretClickCount >= 10) {
        activateGravity();
      }
    });
  }

  renderQuestion();
  nextBtn.addEventListener("click", handleNext);
  restartBtn.addEventListener("click", restartQuiz);
}

function renderQuestion() {
  if (gravityState.active) return;

  const current = quizData[currentQuestionIndex];
  hasAnswered = false;
  nextBtn.disabled = true;
  nextBtn.textContent =
    currentQuestionIndex === quizData.length - 1
      ? "Reveal Debrief"
      : "Next Discovery →";

  questionTitle.textContent = current.question;
  questionCount.textContent = `${currentQuestionIndex + 1} / ${quizData.length}`;
  feedback.textContent = `Mission focus: ${current.field}`;
  feedback.classList.remove("text-emerald-300", "text-rose-300");
  feedback.classList.add("text-slate-300");

  optionsContainer.innerHTML = "";

  current.options.forEach((option, idx) => {
    const optionButton = document.createElement("button");
    optionButton.type = "button";
    optionButton.className = baseOptionClasses;
    optionButton.dataset.index = idx.toString();
    optionButton.classList.add(GRAVITY_CLASS);

    optionButton.innerHTML = `
      <span class="${badgeClasses}">${String.fromCharCode(65 + idx)}</span>
      <span class="text-left leading-relaxed text-slate-100">${option}</span>
      <span class="${fieldPillClasses}">${current.field}</span>
    `;

    optionButton.addEventListener("click", () => handleOptionSelect(idx));
    optionsContainer.appendChild(optionButton);
  });
}

function handleOptionSelect(selectedIndex) {
  if (gravityState.active) return;
  if (hasAnswered) return;

  hasAnswered = true;
  nextBtn.disabled = false;

  const current = quizData[currentQuestionIndex];
  const optionButtons = Array.from(optionsContainer.querySelectorAll("button"));

  optionButtons.forEach((button, idx) => {
    button.disabled = true;
    button.classList.remove("hover:-translate-y-0.5", "hover:bg-white/10");
    button.classList.add("border-white/20");

    if (idx === current.answer) {
      button.classList.add("border-emerald-400/60", "bg-emerald-500/15");
    }

    if (idx === selectedIndex && idx !== current.answer) {
      button.classList.add("border-rose-400/60", "bg-rose-500/10");
    }
  });

  if (selectedIndex === current.answer) {
    score += 1;
    scoreDisplay.textContent = score.toString();
    feedback.textContent = `Correct! ${current.insight}`;
    feedback.classList.remove("text-slate-300", "text-rose-300");
    feedback.classList.add("text-emerald-300");
  } else {
    feedback.textContent = `Not quite. ${current.insight}`;
    feedback.classList.remove("text-slate-300", "text-emerald-300");
    feedback.classList.add("text-rose-300");
  }

  updateProgress(currentQuestionIndex + 1);
}

function handleNext() {
  if (gravityState.active) return;
  if (currentQuestionIndex === quizData.length - 1) {
    showResults();
    return;
  }

  currentQuestionIndex += 1;
  renderQuestion();
}

function updateProgress(step) {
  const progress = Math.round((step / quizData.length) * 100);
  progressBar.style.width = `${progress}%`;
}

function showResults() {
  nextBtn.disabled = true;
  optionsContainer.innerHTML =
    '<p class="text-center text-slate-300 py-6">Mission complete! Review your debrief below.</p>';
  feedback.textContent = "Mission accomplished!";
  feedback.classList.remove("text-rose-300");
  feedback.classList.add("text-emerald-300");

  const percentage = Math.round((score / quizData.length) * 100);
  finalScore.textContent = `You secured ${score} of ${quizData.length} stellar confirmations (${percentage}%).`;

  let message = "Try again!";
  if (percentage === 100) {
    message = "Perfect mission!";
  } else if (percentage >= 80) {
    message = "Outstanding work!";
  } else if (percentage >= 60) {
    message = "Solid effort! But keep trying!";
  }

  performanceMessage.textContent = message;
  resultsCard.classList.remove("hidden");
}

function restartQuiz() {
  if (gravityState.active) return;
  currentQuestionIndex = 0;
  score = 0;
  scoreDisplay.textContent = "0";
  resultsCard.classList.add("hidden");
  updateProgress(0);
  feedback.textContent = "Choose wisely, explorer.";
  feedback.classList.remove("text-emerald-300", "text-rose-300");
  feedback.classList.add("text-slate-300");
  renderQuestion();
}

init();

// extra for easter egg
// Secret gravity easter egg inspired by Google Gravity.
function activateGravity() {
  if (gravityState.active) return;
  gravityState.active = true;
  gravityState.snapshot = {
    feedbackText: feedback.textContent,
    feedbackClassName: feedback.className,
    nextDisabled: nextBtn.disabled,
    restartDisabled: restartBtn.disabled,
  };
  if (gravityState.resetTimer) {
    clearTimeout(gravityState.resetTimer);
    gravityState.resetTimer = null;
  }
  nextBtn.disabled = true;
  restartBtn.disabled = true;
  feedback.textContent = "Gravity anomaly detected! Systems offline.";
  feedback.classList.remove("text-slate-300", "text-emerald-300", "text-rose-300");
  feedback.classList.add("text-aurora");

  const targets = collectGravityTargets();
  if (!targets.length) {
    deactivateGravity();
    return;
  }

  targets.forEach(prepareGravityElement);

  if (!gravityState.pointerBound) {
    window.addEventListener("pointermove", handleGravityPointerMove);
    window.addEventListener("pointerup", endGravityDrag);
    window.addEventListener("pointercancel", endGravityDrag);
    gravityState.pointerBound = true;
  }

  gravityState.frame = requestAnimationFrame(stepGravity);
  gravityState.resetTimer = setTimeout(deactivateGravity, 10000);
}

function collectGravityTargets() {
  const nodes = Array.from(document.querySelectorAll(`.${GRAVITY_CLASS}`));
  return nodes.filter((el) => !el.dataset.gravityEnabled);
}

function prepareGravityElement(el) {
  if (el.dataset.gravityEnabled) return;

  const rect = el.getBoundingClientRect();
  const item = {
    el,
    width: rect.width || el.offsetWidth || 1,
    height: rect.height || el.offsetHeight || 1,
    x: rect.left,
    y: rect.top,
    vx: (Math.random() - 0.5) * 18,
    vy: -Math.random() * 14,
    rotation: (Math.random() - 0.5) * 10,
    vr: (Math.random() - 0.5) * 2,
    isDragging: false,
    pointerId: null,
    dragOffsetX: 0,
    dragOffsetY: 0,
    lastPointerX: 0,
    lastPointerY: 0,
    lastMoveTime: performance.now(),
  };

  el.dataset.gravityEnabled = "true";
  el.style.position = "fixed";
  el.style.left = "0px";
  el.style.top = "0px";
  el.style.width = `${item.width}px`;
  el.style.height = `${item.height}px`;
  el.style.margin = "0";
  el.style.transform = `translate3d(${item.x}px, ${item.y}px, 0) rotate(${item.rotation}deg)`;
  el.style.transition = "none";
  el.style.willChange = "transform";
  el.style.pointerEvents = "auto";
  el.style.touchAction = "none";
  el.style.userSelect = "none";
  el.style.zIndex = `${300 + gravityState.elements.length}`;
  el.classList.add("cursor-grab");

  const pointerDownHandler = (event) => beginGravityDrag(event, item);
  el.addEventListener("pointerdown", pointerDownHandler);
  item.pointerDownHandler = pointerDownHandler;

  gravityState.elements.push(item);
}

function stepGravity() {
  gravityState.frame = requestAnimationFrame(stepGravity);
  const gravity = 0.9;
  const floorFriction = 0.92;
  const airFriction = 0.995;
  const rotationDamping = 0.985;
  const floor = window.innerHeight;
  const wall = window.innerWidth;

  gravityState.elements.forEach((item) => {
    if (item.isDragging) return;

    item.vy += gravity;
    item.x += item.vx;
    item.y += item.vy;
    item.rotation += item.vr;

    if (item.y + item.height >= floor) {
      item.y = floor - item.height;
      if (Math.abs(item.vy) > 1) {
        item.vy *= -0.6;
      } else {
        item.vy = 0;
      }
      item.vx *= floorFriction;
    } else {
      item.vx *= airFriction;
    }

    if (item.x <= 0) {
      item.x = 0;
      item.vx = Math.abs(item.vx) * 0.6;
    } else if (item.x + item.width >= wall) {
      item.x = wall - item.width;
      item.vx = -Math.abs(item.vx) * 0.6;
    }

    item.vr *= rotationDamping;
    item.el.style.transform = `translate3d(${item.x}px, ${item.y}px, 0) rotate(${item.rotation}deg)`;
  });
}

function beginGravityDrag(event, item) {
  event.preventDefault();
  item.isDragging = true;
  item.pointerId = event.pointerId;
  item.dragOffsetX = event.clientX - item.x;
  item.dragOffsetY = event.clientY - item.y;
  item.lastPointerX = event.clientX;
  item.lastPointerY = event.clientY;
  item.lastMoveTime = event.timeStamp;
  item.vx = 0;
  item.vy = 0;
  item.vr = 0;
  item.el.style.cursor = "grabbing";
  item.el.setPointerCapture(event.pointerId);
  gravityState.dragging = item;
}

function handleGravityPointerMove(event) {
  const item = gravityState.dragging;
  if (!item || item.pointerId !== event.pointerId) return;

  const now = event.timeStamp;
  const dt = Math.max(now - item.lastMoveTime, 16);
  const newX = event.clientX - item.dragOffsetX;
  const newY = event.clientY - item.dragOffsetY;

  item.vx = ((event.clientX - item.lastPointerX) / dt) * 16;
  item.vy = ((event.clientY - item.lastPointerY) / dt) * 16;
  item.x = newX;
  item.y = newY;
  item.rotation = 0;
  item.lastPointerX = event.clientX;
  item.lastPointerY = event.clientY;
  item.lastMoveTime = now;
  item.el.style.transform = `translate3d(${item.x}px, ${item.y}px, 0) rotate(0deg)`;
}

function endGravityDrag(event) {
  const item = gravityState.dragging;
  if (!item || item.pointerId !== event.pointerId) return;

  item.isDragging = false;
  item.pointerId = null;
  item.el.style.cursor = "grab";
  item.el.releasePointerCapture(event.pointerId);
  item.vr = (Math.random() - 0.5) * 6;
  gravityState.dragging = null;
}

function deactivateGravity() {
  if (!gravityState.active && !gravityState.elements.length) return;

  if (gravityState.resetTimer) {
    clearTimeout(gravityState.resetTimer);
    gravityState.resetTimer = null;
  }

  if (gravityState.frame) {
    cancelAnimationFrame(gravityState.frame);
    gravityState.frame = 0;
  }

  if (gravityState.pointerBound) {
    window.removeEventListener("pointermove", handleGravityPointerMove);
    window.removeEventListener("pointerup", endGravityDrag);
    window.removeEventListener("pointercancel", endGravityDrag);
    gravityState.pointerBound = false;
  }

  if (gravityState.dragging && gravityState.dragging.pointerId !== null) {
    try {
      gravityState.dragging.el.releasePointerCapture(gravityState.dragging.pointerId);
    } catch (error) {
      // ignore release errors
    }
  }
  gravityState.dragging = null;

  gravityState.elements.forEach((item) => {
    const { el, pointerDownHandler } = item;
    el.style.transition = "";
    el.style.transform = "";
    el.style.position = "";
    el.style.left = "";
    el.style.top = "";
    el.style.width = "";
    el.style.height = "";
    el.style.margin = "";
    el.style.willChange = "";
    el.style.pointerEvents = "";
    el.style.touchAction = "";
    el.style.userSelect = "";
    el.style.zIndex = "";
    el.style.cursor = "";
    el.classList.remove("cursor-grab", "cursor-grabbing");

    if (pointerDownHandler) {
      el.removeEventListener("pointerdown", pointerDownHandler);
      delete item.pointerDownHandler;
    }

    delete el.dataset.gravityEnabled;
  });

  gravityState.elements = [];

  if (gravityState.snapshot) {
    feedback.textContent = gravityState.snapshot.feedbackText;
    feedback.className = gravityState.snapshot.feedbackClassName;
    nextBtn.disabled = gravityState.snapshot.nextDisabled;
    restartBtn.disabled = gravityState.snapshot.restartDisabled;
  } else {
    feedback.textContent = "Systems stabilized. Mission can continue.";
    feedback.classList.remove("text-aurora");
    if (
      !feedback.classList.contains("text-slate-300") &&
      !feedback.classList.contains("text-emerald-300") &&
      !feedback.classList.contains("text-rose-300")
    ) {
      feedback.classList.add("text-slate-300");
    }
    nextBtn.disabled = hasAnswered ? false : true;
    restartBtn.disabled = false;
  }

  gravityState.snapshot = null;
  gravityState.active = false;
  secretClickCount = 0;
}
