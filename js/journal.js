const moodButtons = document.querySelectorAll(".mood-selector button");
const journalText = document.getElementById("journalText");
const saveBtn = document.getElementById("saveJournal");
const saveMsg = document.getElementById("saveMsg");

let selectedMood = null;

// Select mood
moodButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    moodButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    selectedMood = btn.dataset.mood;
  });
});

// Save journal
saveBtn.addEventListener("click", () => {
  if (!selectedMood) {
    alert("Please select a mood first");
    return;
  }

  const entry = journalText.value;
  const date = new Date().toLocaleDateString();

  const journalEntry = {
    mood: selectedMood,
    text: entry,
    date: date
  };

  let journalData =
    JSON.parse(localStorage.getItem("journalEntries")) || [];

  journalData.push(journalEntry);

  localStorage.setItem("journalEntries", JSON.stringify(journalData));

  updateStats();

  saveMsg.innerText = "Saved successfully 🌿";
  journalText.value = "";
});

// Update dashboard stats
function updateStats() {
  let stats =
    JSON.parse(localStorage.getItem("journalStats")) || {
      entries: 0,
      moods: 0
    };

  stats.entries += 1;
  stats.moods += 1;

  localStorage.setItem("journalStats", JSON.stringify(stats));
}
