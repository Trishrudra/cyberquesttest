const stones = [
  {
    id: "mind",
    name: "Mind Stone",
    aspect: "Security Awareness",
    island: "Phishing Reef",
    color: "#f4e17d",
    position: { top: "9%", left: "44%" },
    question: "Which clue BEST signals a phishing email?",
    options: [
      "It includes your name in the greeting.",
      "It creates urgency and asks you to click an unfamiliar link.",
      "It comes from a coworker with a normal signature.",
      "It uses your company logo."
    ],
    answer: 1,
  },
  {
    id: "space",
    name: "Space Stone",
    aspect: "Network Security",
    island: "Firewall Atoll",
    color: "#52bbdb",
    position: { top: "22%", left: "72%" },
    question: "What is the PRIMARY purpose of a firewall?",
    options: [
      "To store encrypted backups.",
      "To block and filter unauthorized network traffic.",
      "To speed up internet browsing.",
      "To create stronger passwords automatically."
    ],
    answer: 1,
  },
  {
    id: "reality",
    name: "Reality Stone",
    aspect: "Data Integrity",
    island: "Checksum Cay",
    color: "#f39f7d",
    position: { top: "70%", left: "18%" },
    question: "Which method helps verify a file has not been altered?",
    options: [
      "Compare its hash value with a trusted hash.",
      "Rename the file and reopen it.",
      "Compress the file into a ZIP archive.",
      "Email the file to yourself."
    ],
    answer: 0,
  },
  {
    id: "power",
    name: "Power Stone",
    aspect: "Access Control",
    island: "Privilege Peak",
    color: "#b588ff",
    position: { top: "54%", left: "44%" },
    question: "What does the principle of least privilege mean?",
    options: [
      "Users should have admin access by default.",
      "Users get only the permissions needed for their role.",
      "Permissions should never be changed.",
      "Everyone shares one secure account."
    ],
    answer: 1,
  },
  {
    id: "time",
    name: "Time Stone",
    aspect: "Patch Management",
    island: "Update Isle",
    color: "#3ec17a",
    position: { top: "27%", left: "9%" },
    question: "Why are timely security patches important?",
    options: [
      "They only improve app color themes.",
      "They reduce known vulnerabilities attackers can exploit.",
      "They remove the need for antivirus forever.",
      "They make passwords unnecessary."
    ],
    answer: 1,
  },
  {
    id: "soul",
    name: "Soul Stone",
    aspect: "Incident Response",
    island: "Forensic Haven",
    color: "#f581d4",
    position: { top: "8%", left: "14%" },
    question: "What should happen FIRST after discovering a malware infection on a workstation?",
    options: [
      "Post about it on social media.",
      "Ignore it if the computer still works.",
      "Contain the system (isolate it) and alert incident responders.",
      "Delete random files until warnings stop."
    ],
    answer: 2,
  },
];

const collected = new Set();
let activeStone = null;

const worldMap = document.getElementById("world-map");
const tracker = document.getElementById("stone-tracker");
const progressText = document.getElementById("progress-text");
const quizPanel = document.getElementById("quiz-panel");
const quizStoneTitle = document.getElementById("quiz-stone-title");
const quizTopic = document.getElementById("quiz-topic");
const quizQuestion = document.getElementById("quiz-question");
const quizOptions = document.getElementById("quiz-options");
const quizFeedback = document.getElementById("quiz-feedback");

function renderTracker() {
  tracker.innerHTML = "";
  stones.forEach((stone) => {
    const badge = document.createElement("span");
    badge.className = "stone-badge";
    badge.textContent = `${stone.name} · ${stone.aspect}`;
    if (collected.has(stone.id)) {
      badge.classList.add("collected");
      badge.style.backgroundColor = stone.color;
    }
    tracker.appendChild(badge);
  });

  progressText.textContent = `Stones Collected: ${collected.size} / ${stones.length}`;
}

function renderMap() {
  worldMap.innerHTML = "";
  stones.forEach((stone) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "island-btn";
    button.style.top = stone.position.top;
    button.style.left = stone.position.left;
    button.innerHTML = `<strong>${stone.island}</strong><br>${stone.name}`;
    button.setAttribute("role", "listitem");

    if (collected.has(stone.id)) {
      button.classList.add("collected");
      button.style.backgroundColor = `${stone.color}66`;
    }

    button.addEventListener("click", () => openQuiz(stone.id));
    worldMap.appendChild(button);
  });
}

function openQuiz(stoneId) {
  const stone = stones.find((s) => s.id === stoneId);
  if (!stone) return;

  activeStone = stone;
  quizPanel.hidden = false;
  quizStoneTitle.textContent = `${stone.name} Challenge`;
  quizTopic.textContent = `Cybersecurity Aspect: ${stone.aspect}`;
  quizQuestion.textContent = stone.question;
  quizFeedback.textContent = collected.has(stone.id)
    ? "You already secured this stone."
    : "Answer correctly to claim this stone.";
  quizFeedback.className = "";

  renderOptions(stone);
}

function renderOptions(stone) {
  quizOptions.innerHTML = "";
  stone.options.forEach((option, index) => {
    const optionButton = document.createElement("button");
    optionButton.type = "button";
    optionButton.className = "answer-btn";
    optionButton.textContent = option;
    optionButton.addEventListener("click", () => checkAnswer(index));
    quizOptions.appendChild(optionButton);
  });
}

function checkAnswer(selectedIndex) {
  if (!activeStone) return;

  if (selectedIndex === activeStone.answer) {
    collected.add(activeStone.id);
    quizFeedback.textContent = `Correct! You collected the ${activeStone.name}.`;
    quizFeedback.className = "feedback-good";
  } else {
    quizFeedback.textContent = "Not quite. Explore and try again.";
    quizFeedback.className = "feedback-bad";
  }

  renderTracker();
  renderMap();

  if (collected.size === stones.length) {
    quizFeedback.textContent = "Legendary! You collected all cybersecurity Infinity Stones.";
    quizFeedback.className = "feedback-good";
  }
}

renderTracker();
renderMap();
