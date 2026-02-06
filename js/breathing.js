const circle = document.getElementById("circle");
const text = document.getElementById("breathText");
const btn = document.getElementById("breathBtn");

let running = false;
let timeout1, timeout2, timeout3;

function breathingCycle() {
  if (!running) return;

  // Inhale
  text.innerText = "Inhale";
  circle.classList.add("inhale");
  circle.classList.remove("exhale");

  timeout1 = setTimeout(() => {
    if (!running) return;

    // Hold
    text.innerText = "Hold";

    timeout2 = setTimeout(() => {
      if (!running) return;

      // Exhale
      text.innerText = "Exhale";
      circle.classList.remove("inhale");
      circle.classList.add("exhale");

      timeout3 = setTimeout(() => {
        breathingCycle(); // 🔁 loop again
      }, 6000);

    }, 4000);

  }, 4000);
}

btn.addEventListener("click", () => {
  if (!running) {
    running = true;
    btn.innerText = "Stop";
    breathingCycle();
  } else {
    running = false;
    btn.innerText = "Start";

    clearTimeout(timeout1);
    clearTimeout(timeout2);
    clearTimeout(timeout3);

    text.innerText = "Ready";
    circle.classList.remove("inhale", "exhale");
  }
});
