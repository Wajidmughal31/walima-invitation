
/*
  EDIT YOUR INVITATION DETAILS HERE
*/
const EVENT = {
  groom: "Ubaid ur Rehman",
  date: "2026-11-07",
  time: "20:30",
  displayDate: "Saturday, 7 November 2026",
  displayTime: "8:30 PM",
  venue: "Bait-e-Ahmad, Street No. 2, Haider Town, Defence Road, Sialkot",
  family: "Nisar Ahmed (Late)"
};

let currentPage = 0;

const pages = document.querySelectorAll(".page");
const tabs = document.querySelectorAll(".tab");
const previousButton = document.getElementById("previousButton");
const nextButton = document.getElementById("nextButton");
const pageNumber = document.getElementById("pageNumber");

function showPage(pageIndex) {
  currentPage = Math.max(0, Math.min(2, pageIndex));

  pages.forEach((page, index) => {
    page.classList.toggle("active", index === currentPage);
  });

  tabs.forEach((tab, index) => {
    tab.classList.toggle("active", index === currentPage);
  });

  previousButton.disabled = currentPage === 0;
  nextButton.disabled = currentPage === 2;
  pageNumber.textContent = `Page ${currentPage + 1} of 3`;

  window.scrollTo({ top: 0, behavior: "smooth" });
}

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    showPage(Number(tab.dataset.page));
  });
});

document.querySelectorAll("[data-next]").forEach(button => {
  button.addEventListener("click", () => {
    showPage(Number(button.dataset.next));
    startMusic();
  });
});

previousButton.addEventListener("click", () => showPage(currentPage - 1));
nextButton.addEventListener("click", () => showPage(currentPage + 1));

/* MUSIC */
const audio = document.getElementById("nasheed");
const musicButton = document.getElementById("musicButton");
const musicLabel = document.getElementById("musicLabel");

async function startMusic() {
  try {
    await audio.play();
    musicButton.classList.add("playing");
    musicLabel.textContent = "Pause Nasheed";
  } catch (error) {
    musicLabel.textContent = "Tap to Play";
  }
}

musicButton.addEventListener("click", async () => {
  if (audio.paused) {
    await startMusic();
  } else {
    audio.pause();
    musicButton.classList.remove("playing");
    musicLabel.textContent = "Play Nasheed";
  }
});

/* MAP DIRECTIONS */
const mapUrl =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(EVENT.venue);

document.getElementById("mapButton").href = mapUrl;

/* CALENDAR FILE */
document.getElementById("calendarButton").addEventListener("click", () => {
  const start = EVENT.date.replaceAll("-", "") +
    "T" + EVENT.time.replace(":", "") + "00";

  // Dinner is set to a 3-hour event in the calendar.
  const endDate = new Date(
    `${EVENT.date}T${EVENT.time}:00`
  );
  endDate.setHours(endDate.getHours() + 3);

  const end = endDate.getFullYear().toString() +
    String(endDate.getMonth() + 1).padStart(2, "0") +
    String(endDate.getDate()).padStart(2, "0") +
    "T" +
    String(endDate.getHours()).padStart(2, "0") +
    String(endDate.getMinutes()).padStart(2, "0") +
    "00";

  const escapeICS = value => String(value)
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\n/g, "\\n");

  const calendar = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Walima Invitation//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:walima-${EVENT.date}@invitation`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "")}`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:${escapeICS("Walima of " + EVENT.groom)}`,
    `LOCATION:${escapeICS(EVENT.venue)}`,
    `DESCRIPTION:${escapeICS("You are warmly invited to the Walima of " + EVENT.groom)}`,
    "END:VEVENT",
    "END:VCALENDAR"
  ].join("\r\n");

  const blob = new Blob([calendar], {
    type: "text/calendar;charset=utf-8"
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "walima-invitation.ics";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
});

/* COUNTDOWN */
function updateCountdown() {
  const eventDate = new Date(`${EVENT.date}T${EVENT.time}:00`);
  const now = new Date();
  const difference = eventDate.getTime() - now.getTime();
  const countdown = document.getElementById("countdown");

  if (Number.isNaN(eventDate.getTime())) {
    countdown.textContent = "Date to be announced";
    return;
  }

  if (difference <= 0) {
    countdown.textContent = "The special day has arrived!";
    return;
  }

  const days = Math.floor(difference / 86400000);
  const hours = Math.floor((difference % 86400000) / 3600000);
  const minutes = Math.floor((difference % 3600000) / 60000);
  const seconds = Math.floor((difference % 60000) / 1000);

  countdown.textContent =
    `${days} Days · ${hours} Hours · ${minutes} Minutes · ${seconds} Seconds`;
}

/* DISPLAY DETAILS */
document.getElementById("dateText").textContent = EVENT.displayDate;
document.getElementById("timeText").textContent = EVENT.displayTime;
document.getElementById("venueText").textContent = EVENT.venue;

updateCountdown();
setInterval(updateCountdown, 1000);
showPage(0);
