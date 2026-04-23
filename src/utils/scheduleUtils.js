import { PAIRS, TASKS, ROTATION, ROOMMATES } from "../data/initialData";

// ─── Weekday helpers ──────────────────────────────────────────────────────────

// Returns true if the date is a weekday (Mon–Fri)
export function isWeekday(date) {
  const day = date.getDay(); // 0=Sun, 6=Sat
  return day !== 0 && day !== 6;
}

// Count how many weekdays have passed since the fixed start date (Mon 6 Jan 2025)
// This gives us a monotonically increasing "weekday index" we use for rotation.
const START_DATE = new Date("2025-01-06"); // first Monday of 2025

export function getWeekdayIndex(date = new Date()) {
  // Normalise both dates to midnight to avoid DST issues
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const s = new Date(START_DATE.getFullYear(), START_DATE.getMonth(), START_DATE.getDate());

  let count = 0;
  const cursor = new Date(s);

  while (cursor < d) {
    cursor.setDate(cursor.getDate() + 1);
    if (isWeekday(cursor)) count++;
  }

  return count; // 0 on the start date itself
}

// Get the rotation entry for a given weekday index
function getRotationForIndex(idx) {
  return ROTATION[idx % ROTATION.length];
}

// Build the full schedule array for a single date
function buildDaySchedule(date) {
  const idx      = getWeekdayIndex(date);
  const rotation = getRotationForIndex(idx);

  return TASKS.map((task) => {
    const pairId  = rotation[task.id];
    const pair    = PAIRS.find((p) => p.id === pairId);
    const members = pair.members.map((mid) => ROOMMATES.find((r) => r.id === mid));
    return { task, pair, members, date: date.toDateString() };
  });
}

// ─── Next weekday ─────────────────────────────────────────────────────────────

// Returns the next weekday after `date` (skips Sat & Sun)
export function nextWeekday(date = new Date()) {
  const d = new Date(date);
  do {
    d.setDate(d.getDate() + 1);
  } while (!isWeekday(d));
  return d;
}

// ─── Public API ───────────────────────────────────────────────────────────────

/**
 * Returns { today, tomorrow, isWeekend }
 * - today    → schedule for today  (null on weekends)
 * - tomorrow → schedule for the next weekday
 * - isWeekend → true when today is Sat/Sun
 */
export function getSchedule(date = new Date()) {
  const todayIsWeekday = isWeekday(date);
  const nextWD         = nextWeekday(date);

  return {
    today:     todayIsWeekday ? buildDaySchedule(date) : null,
    tomorrow:  buildDaySchedule(nextWD),
    nextWDDate: nextWD,
    isWeekend: !todayIsWeekday,
  };
}

// Get the cooking pair for the next weekday (used by MealBoard & NotificationBell)
export function getTomorrowCookingPair() {
  const nextWD   = nextWeekday(new Date());
  const idx      = getWeekdayIndex(nextWD);
  const rotation = getRotationForIndex(idx);
  const pairId   = rotation["cooking"];
  const pair     = PAIRS.find((p) => p.id === pairId);
  const members  = pair.members.map((mid) => ROOMMATES.find((r) => r.id === mid));
  return { pair, members, date: nextWD };
}

export function getRoommateById(id) {
  return ROOMMATES.find((r) => r.id === id);
}

export function getPairForRoommate(roommateId) {
  return PAIRS.find((p) => p.members.includes(roommateId));
}
