// --- Paragraph Bank ---
const paragraphs = [
  "Technology continues to evolve rapidly, transforming the way we work, communicate, and solve everyday problems across the globe.",
  "Consistency and discipline are the cornerstones of mastery. Typing with high accuracy builds confidence and productivity over time.",
  "Web development bridges creativity and logic, allowing developers to craft immersive digital experiences with clean code and modern aesthetics.",
  "The speed of thought often outpaces our keystrokes. Practicing regular typing sessions sharpens muscle memory and cognitive reflexes.",
  "Artificial intelligence and cloud computing are reshaping modern software architectures, driving efficiency and innovative breakthroughs."
];

// --- State Variables ---
let maxTime = 30;
let timeLeft = maxTime;
let timer = null;
let mistakes = 0;
let isTyping = false;

// --- DOM References ---
const paragraphEl = document.getElementById("paragraph");
const inputBox = document.getElementById("inputBox");
const timeLeftEl = document.getElementById("timeLeft");
const wpmEl = document.getElementById("wpm");
const accuracyEl = document.getElementById("accuracy");
const mistakesEl = document.getElementById("mistakes");
const tryAgainBtn = document.getElementById("tryAgainBtn");
const timeButtons = document.querySelectorAll(".time-btn");

// Modal Elements
const resultModal = document.getElementById("resultModal");
const modalCloseBtn = document.getElementById("modalCloseBtn");
const resultWpm = document.getElementById("resultWpm");
const resultAcc = document.getElementById("resultAcc");
const resultCpm = document.getElementById("resultCpm");
const resultMistakes = document.getElementById("resultMistakes");

// --- Initialization ---
document.addEventListener("DOMContentLoaded", () => {
  loadParagraph();
  setupEventListeners();
});

// --- Load Random Paragraph into Display Box ---
function loadParagraph() {
  const randIndex = Math.floor(Math.random() * paragraphs.length);
  paragraphEl.innerHTML = "";
  
  paragraphs[randIndex].split("").forEach((char) => {
    paragraphEl.innerHTML += `<span>${char}</span>`;
  });

  const firstSpan = paragraphEl.querySelectorAll("span")[0];
  if (firstSpan) firstSpan.classList.add("active");
}

// --- Typing Handler for Input Area ---
function handleTyping() {
  const characters = paragraphEl.querySelectorAll("span");
  const typedChars = inputBox.value.split("");
  const currentLength = typedChars.length;

  if (timeLeft <= 0) return;

  // Start timer on first keystroke
  if (!isTyping && currentLength > 0) {
    timer = setInterval(updateTimer, 1000);
    isTyping = true;
  }

  mistakes = 0;

  // Compare typed input against displayed paragraph characters
  characters.forEach((charSpan, index) => {
    const character = typedChars[index];

    charSpan.classList.remove("active");

    if (character == null) {
      charSpan.classList.remove("correct", "incorrect");
    } else if (character === charSpan.innerText) {
      charSpan.classList.add("correct");
      charSpan.classList.remove("incorrect");
    } else {
      charSpan.classList.add("incorrect");
      charSpan.classList.remove("correct");
      mistakes++;
    }
  });

  // Set active cursor indicator on upcoming character
  if (currentLength < characters.length) {
    characters[currentLength].classList.add("active");
  }

  calculateLiveStats(currentLength);

  // End test if complete paragraph is typed
  if (currentLength >= characters.length) {
    clearInterval(timer);
    finishTest(currentLength);
  }
}

// --- Live Stats Calculation ---
function calculateLiveStats(totalTyped) {
  const timeSpent = maxTime - timeLeft;
  const correctChars = totalTyped - mistakes > 0 ? totalTyped - mistakes : 0;

  // WPM Calculation
  let calculatedWpm = 0;
  if (timeSpent > 0) {
    calculatedWpm = Math.round((correctChars / 5) / (timeSpent / 60));
  }
  calculatedWpm = calculatedWpm < 0 || !calculatedWpm || calculatedWpm === Infinity ? 0 : calculatedWpm;

  // Accuracy Calculation
  let calculatedAcc = 100;
  if (totalTyped > 0) {
    calculatedAcc = Math.round((correctChars / totalTyped) * 100);
    calculatedAcc = calculatedAcc < 0 ? 0 : calculatedAcc;
  }

  wpmEl.innerText = calculatedWpm;
  accuracyEl.innerText = `${calculatedAcc}%`;
  mistakesEl.innerText = mistakes;
}

// --- Timer Countdown ---
function updateTimer() {
  if (timeLeft > 0) {
    timeLeft--;
    timeLeftEl.innerText = `${timeLeft}s`;
    const totalTyped = inputBox.value.length;
    calculateLiveStats(totalTyped);
  } else {
    clearInterval(timer);
    finishTest(inputBox.value.length);
  }
}

// --- Finish Test & Trigger Modal ---
function finishTest(totalTyped) {
  inputBox.disabled = true;
  const timeSpent = maxTime - timeLeft || 1;
  const correctChars = totalTyped - mistakes > 0 ? totalTyped - mistakes : 0;
  const finalWpm = Math.round((correctChars / 5) / (timeSpent / 60)) || 0;
  const finalAcc = totalTyped > 0 ? Math.round((correctChars / totalTyped) * 100) : 100;

  resultWpm.innerText = `${finalWpm} WPM`;
  resultAcc.innerText = `${finalAcc}%`;
  resultCpm.innerText = `${totalTyped} CPM`;
  resultMistakes.innerText = mistakes;

  resultModal.classList.add("open");
}

// --- Reset / Restart Test ---
function resetTest() {
  clearInterval(timer);
  timeLeft = maxTime;
  mistakes = 0;
  isTyping = false;
  
  inputBox.disabled = false;
  inputBox.value = "";
  
  timeLeftEl.innerText = `${maxTime}s`;
  wpmEl.innerText = "0";
  accuracyEl.innerText = "100%";
  mistakesEl.innerText = "0";

  resultModal.classList.remove("open");
  loadParagraph();
  inputBox.focus();
}

// --- Setup Event Listeners ---
function setupEventListeners() {
  inputBox.addEventListener("input", handleTyping);
  tryAgainBtn.addEventListener("click", resetTest);
  modalCloseBtn.addEventListener("click", resetTest);

  // Time duration options
  timeButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      timeButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      maxTime = parseInt(btn.dataset.time, 10);
      resetTest();
    });
  });
}