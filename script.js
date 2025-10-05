const display = document.getElementById("display");
const mainBtn = document.getElementById("mainBtn");
const lapBtn = document.getElementById("lapBtn");
const lapsContainer = document.getElementById("laps");
const themeToggle = document.getElementById("themeToggle");

let startTime = 0;
let elapsedTime = 0;
let timer;
let isRunning = false;
let isPaused = false;
let lapCount = 0;

// Format time with milliseconds
function formatTime(ms) {
  const totalSeconds = Math.floor(ms / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const milliseconds = ms % 1000;

  return (
    String(hours).padStart(2, "0") +
    ":" +
    String(minutes).padStart(2, "0") +
    ":" +
    String(seconds).padStart(2, "0") +
    "." +
    String(milliseconds).padStart(3, "0")
  );
}

// Update display
function updateTimer() {
  const now = Date.now();
  elapsedTime = now - startTime;
  display.textContent = formatTime(elapsedTime);
}

// Main button logic
mainBtn.addEventListener("click", () => {
  if (!isRunning && !isPaused) {
    // Start
    startTime = Date.now() - elapsedTime;
    timer = setInterval(updateTimer, 10);
    isRunning = true;
    lapBtn.disabled = false;
    mainBtn.textContent = "stop";
  } else if (isRunning && !isPaused) {
    // Stop
    clearInterval(timer);
    isRunning = false;
    isPaused = true;
    mainBtn.textContent = "reset";
  } else {
    // Reset
    clearInterval(timer);
    elapsedTime = 0;
    display.textContent = "00:00:00.000";
    isRunning = false;
    isPaused = false;
    lapCount = 0;
    lapsContainer.innerHTML = "";
    mainBtn.textContent = "start";
    lapBtn.disabled = true;
  }
});

// Lap button
lapBtn.addEventListener("click", () => {
  if (isRunning) {
    lapCount++;
    const lapTime = formatTime(elapsedTime);
    const lapElement = document.createElement("div");
    lapElement.classList.add("lap");
    lapElement.textContent = `Lap ${lapCount}: ${lapTime}`;
    lapsContainer.prepend(lapElement);
  }
});

// Theme toggle
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeToggle.textContent = document.body.classList.contains("dark")
    
});

// Updated stopwatch logic -Okoronkwo Nnamdi Paschal
console.log ("stopwatch script loaded successfully!");