export const hours = [
  { key: "monday", schemaDay: "Monday", dayIndex: 1, open: 720, close: 1440 },
  { key: "tuesday", schemaDay: "Tuesday", dayIndex: 2, open: 960, close: 1440 },
  { key: "wednesday", schemaDay: "Wednesday", dayIndex: 3, open: null, close: null },
  { key: "thursday", schemaDay: "Thursday", dayIndex: 4, open: 960, close: 1440 },
  { key: "friday", schemaDay: "Friday", dayIndex: 5, open: 960, close: 1440 },
  { key: "saturday", schemaDay: "Saturday", dayIndex: 6, open: 960, close: 1440 },
  { key: "sunday", schemaDay: "Sunday", dayIndex: 0, open: 720, close: 1440 },
];

export function formatTime(minutes) {
  const h = String(Math.floor(minutes / 60)).padStart(2, "0");
  const m = String(minutes % 60).padStart(2, "0");
  return `${h}:${m}`;
}

export const openingHoursSpecification = Object.values(
  hours
    .filter((day) => day.open !== null)
    .reduce((groups, day) => {
      const id = `${day.open}-${day.close}`;
      groups[id] ??= {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [],
        opens: formatTime(day.open),
        closes: formatTime(day.close),
      };
      groups[id].dayOfWeek.push(day.schemaDay);
      return groups;
    }, {}),
);
