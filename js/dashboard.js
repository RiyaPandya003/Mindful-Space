const userData = localStorage.getItem("currentUser");

if (!userData) {
  window.location.href = "auth.html";
}

const user = JSON.parse(userData);
document.getElementById("welcomeText").innerText =
  `Welcome back, ${user.name}`;

  const meditationStats =
  JSON.parse(localStorage.getItem("meditationStats")) || {
    sessions: 0,
    minutes: 0
  };

  const journalStats =
  JSON.parse(localStorage.getItem("journalStats")) || {
    entries: 0,
    moods: 0
  };

document.getElementById("journalCount").innerText =
  journalStats.entries;

document.getElementById("moodCount").innerText =
  journalStats.moods;


document.getElementById("sessionCount").innerText =
  meditationStats.sessions;

document.getElementById("minuteCount").innerText =
  meditationStats.minutes;


document.getElementById("logoutBtn").addEventListener("click", () => {
  localStorage.removeItem("currentUser");
  window.location.href = "index.html";
});
