"use strict";

const weekdayIndex = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
const lisbonFormat = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Lisbon",
  weekday: "short",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

document.addEventListener("astro:page-load", () => {
  const now = getLisbonNow();

  document.querySelectorAll("[data-today-line]").forEach((line) => {
    const { text, isLit } = getTodayMessage(JSON.parse(line.dataset.hours), JSON.parse(line.dataset.strings), now);

    line.querySelector(".today-line__text").textContent = text;
    line.classList.toggle("is-lit", isLit);
    line.classList.add("is-ready");
    line.hidden = false;
  });

  document.querySelectorAll("[data-day-index]").forEach((row) => {
    const isToday = Number(row.dataset.dayIndex) === now.dayIndex;

    row.classList.toggle("is-today", isToday);
    const label = row.querySelector("[data-today-label]");
    if (label) label.hidden = !isToday;
  });
});

function getLisbonNow() {
  const parts = Object.fromEntries(lisbonFormat.formatToParts(new Date()).map(({ type, value }) => [type, value]));

  return { dayIndex: weekdayIndex[parts.weekday], minutes: Number(parts.hour) * 60 + Number(parts.minute) };
}

function getTodayMessage(hours, strings, { dayIndex, minutes }) {
  const today = hours.find((day) => day.dayIndex === dayIndex);

  if (today.open === null) return { text: strings.closedToday, isLit: false };
  if (minutes >= today.open && minutes < today.close) return { text: strings.openNow, isLit: true };
  if (minutes < 360) return { text: strings.closedTonight[today.open], isLit: false };

  return { text: strings.openFrom[today.open], isLit: false };
}
