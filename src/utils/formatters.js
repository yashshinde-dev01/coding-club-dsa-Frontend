import { TOTAL_DAYS } from "./constants";

export function formatDayNumber(day) {
  return String(day).padStart(2, "0");
}

export function formatPercent(solvedCount, total = TOTAL_DAYS) {
  return Math.round((solvedCount / total) * 100);
}

export function formatUserInitial(username) {
  return username.slice(0, 1).toUpperCase();
}

export function formatBreadcrumb(page, selectedDay, navItems) {
  if (page === "day") return `Day ${selectedDay}`;
  return navItems.find(([id]) => id === page)?.[1] || "Dashboard";
}
