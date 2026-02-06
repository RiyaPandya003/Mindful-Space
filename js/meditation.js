const ambientSound = document.getElementById("ambientSound");
ambientSound.volume = 0.6;

// Sound selection
const soundOptions = document.querySelectorAll('input[name="sound"]');
let selectedSound = "rain"; // default

soundOptions.forEach(option => {
  option.addEventListener("change", () => {
    selectedSound = option.value;

    // If meditation is running, switch sound smoothly
    if (running) {
      ambientSound.src = `assets/audio/${selectedSound}.mp3`;
      ambientSound.play().catch(() => {});
    }
  });
});

let totalSeconds = 300;
let selectedMinutes = 5;
let timer = null;
let running = false;

const display = document.getElementById("timeDisplay");
const startBtn = document.getElementById("startBtn");
const resetBtn = document.getElementById("resetBtn");
const timeButtons = document.querySelectorAll(".time-options button");

function updateDisplay() {
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  display.innerText = `${minutes}:${seconds}`;
}

// Time selection
timeButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    timeButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    selectedMinutes = Number(btn.dataset.time);
    totalSeconds = selectedMinutes * 60;
    updateDisplay();
  });
});

// Start / Pause
startBtn.addEventListener("click", () => {
  if (!running) {
    running = true;
    startBtn.innerText = "Pause";

    ambientSound.src = `assets/audio/${selectedSound}.mp3`;
    ambientSound.play().catch(() => {});

    timer = setInterval(() => {
      if (totalSeconds > 0) {
        totalSeconds--;
        updateDisplay();
      } else {
        clearInterval(timer);
        running = false;
        startBtn.innerText = "Start";

        ambientSound.pause();
        ambientSound.currentTime = 0;

        saveProgress();
        alert("Meditation complete 🌿");
      }
    }, 1000);

  } else {
    running = false;
    clearInterval(timer);
    startBtn.innerText = "Start";

    ambientSound.pause();
  }
});

// Reset
resetBtn.addEventListener("click", () => {
  clearInterval(timer);
  running = false;
  startBtn.innerText = "Start";

  ambientSound.pause();
  ambientSound.currentTime = 0;

  totalSeconds = selectedMinutes * 60;
  updateDisplay();
});

// Save progress
function saveProgress() {
  let stats = JSON.parse(localStorage.getItem("meditationStats")) || {
    sessions: 0,
    minutes: 0
  };

  stats.sessions += 1;
  stats.minutes += selectedMinutes;

  localStorage.setItem("meditationStats", JSON.stringify(stats));
}

updateDisplay();
