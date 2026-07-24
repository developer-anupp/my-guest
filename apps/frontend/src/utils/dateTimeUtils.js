export const getTodayDate = () => {
  const today = new Date();

  const day = String(today.getDate()).padStart(2, "0");
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const year = today.getFullYear();

  return `${day}/${month}/${year}`;
};

const INDIA_TIMEZONE = "Asia/Kolkata";

/**
 * Converts a UTC ISO timestamp into date/time strings
 * suitable for HTML input controls.
 *
 * Example:
 * 2026-07-19T08:45:12Z
 * ->
 * {
 *   date: "2026-07-19",
 *   time: "14:15"
 * }
 */
export function splitDateTime(dateTime) {
  if (!dateTime) {
    return {
      date: "",
      time: "",
    };
  }

  const date = new Date(dateTime);

  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: INDIA_TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  const parts = formatter.formatToParts(date);

  const get = (type) => parts.find((p) => p.type === type)?.value ?? "";

  return {
    date: `${get("year")}-${get("month")}-${get("day")}`,
    time: `${get("hour")}:${get("minute")}`,
  };
}

/**
 * Returns formatted IST datetime for display.
 *
 * Example:
 * 19 Jul 2026, 14:15
 */
export function formatDateTime(dateTime) {
  if (!dateTime) {
    return "-";
  }

  return new Intl.DateTimeFormat("en-IN", {
    timeZone: INDIA_TIMEZONE,
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date(dateTime));
}

/**
 * Returns only date.
 *
 * Example:
 * 19 Jul 2026
 */
export function formatDate(dateTime) {
  if (!dateTime) {
    return "-";
  }

  return new Intl.DateTimeFormat("en-IN", {
    timeZone: INDIA_TIMEZONE,
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(dateTime));
}

/**
 * Returns only time.
 *
 * Example:
 * 14:15
 */
export function formatTime(dateTime) {
  if (!dateTime) {
    return "-";
  }

  return new Intl.DateTimeFormat("en-IN", {
    timeZone: INDIA_TIMEZONE,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date(dateTime));
}
