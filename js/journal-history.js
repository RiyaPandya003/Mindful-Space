const historyList = document.getElementById("historyList");

const journalData =
  JSON.parse(localStorage.getItem("journalEntries")) || [];

if (journalData.length === 0) {
  historyList.innerHTML = "<p>No entries yet 🌱</p>";
} else {
  journalData
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .forEach(entry => {
      const card = document.createElement("div");
      card.className = "history-card";

      card.innerHTML = `
        <div class="history-date">${entry.date}</div>
        <div>
          <span class="history-mood">${getMoodEmoji(entry.mood)}</span>
          <span class="history-preview">
            ${entry.text.substring(0, 60)}${entry.text.length > 60 ? "..." : ""}
          </span>
        </div>
      `;

      card.addEventListener("click", () => {
        alert(
          `📅 ${entry.date}\n\n${entry.text}`
        );
      });

      historyList.appendChild(card);
    });
}

function getMoodEmoji(mood) {
  switch (mood) {
    case "happy": return "😊";
    case "calm": return "😌";
    case "neutral": return "😐";
    case "sad": return "😔";
    case "angry": return "😡";
    default: return "💭";
  }
}
