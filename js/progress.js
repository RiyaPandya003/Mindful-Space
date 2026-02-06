// Meditation stats
const meditationStats =
  JSON.parse(localStorage.getItem("meditationStats")) || {
    sessions: 0,
    minutes: 0
  };

// Journal stats
const journalStats =
  JSON.parse(localStorage.getItem("journalStats")) || {
    entries: 0,
    moods: 0
  };

// Update text
document.getElementById("progSessions").innerText =
  meditationStats.sessions;

document.getElementById("progMinutes").innerText =
  meditationStats.minutes;

document.getElementById("progJournals").innerText =
  journalStats.entries;

document.getElementById("progMoods").innerText =
  journalStats.moods;

// Update progress bars
document.getElementById("sessionBar").value =
  meditationStats.sessions;

document.getElementById("minuteBar").value =
  meditationStats.minutes;

document.getElementById("journalBar").value =
  journalStats.entries;

document.getElementById("moodBar").value =
  journalStats.moods;
