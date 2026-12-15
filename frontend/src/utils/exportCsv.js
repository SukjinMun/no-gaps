// CSV export of the Jobs & Schools history: one row per activity and one per gap.

const HEADERS = [
  "Type",
  "Organization",
  "Role / program / explanation",
  "Start",
  "End",
  "Contact name",
  "Contact role",
  "Contact phone",
  "Contact email",
];

const TYPE_NAMES = { work: "Work", school: "School", other: "Other" };

// "2020-09" -> "09/2020". Anything else (missing or malformed) becomes "".
function toMonthYear(month) {
  const match = /^(\d{4})-(\d{2})$/.exec(month ?? "");
  return match ? `${match[2]}/${match[1]}` : "";
}

// A spreadsheet runs a cell that starts with = + - or @ as a formula, so those get a
// leading apostrophe. Then a cell with a comma, a double quote or a line break is quoted,
// with its inner quotes doubled.
function toCell(value) {
  let text = value == null ? "" : String(value);
  if (/^[=+\-@]/.test(text)) text = `'${text}`;
  if (/[",\r\n]/.test(text)) text = `"${text.replace(/"/g, '""')}"`;
  return text;
}

function activityRow(activity) {
  const contact = activity.contact ?? {};
  return {
    start: activity.startMonth,
    cells: [
      TYPE_NAMES[activity.type] ?? activity.type,
      activity.type === "other" ? "" : activity.organization,
      activity.title,
      toMonthYear(activity.startMonth),
      activity.isCurrent ? "Present" : toMonthYear(activity.endMonth),
      contact.name,
      contact.role,
      contact.phone,
      contact.email,
    ],
  };
}

function gapRow(gap) {
  return {
    start: gap.start,
    cells: [
      "Gap",
      "",
      "No activity recorded",
      toMonthYear(gap.start),
      toMonthYear(gap.end),
      "",
      "",
      "",
      "",
    ],
  };
}

// Builds the CSV text. `gaps` are the ones of the Gap check ({ start, end } as "YYYY-MM").
// Rows go from the newest start month to the oldest.
export function toCsv(activities = [], gaps = []) {
  const rows = [...activities.map(activityRow), ...gaps.map(gapRow)];
  // "YYYY-MM" strings sort in date order.
  rows.sort((a, b) => (b.start ?? "").localeCompare(a.start ?? ""));

  const lines = [HEADERS, ...rows.map((row) => row.cells)].map((cells) =>
    cells.map(toCell).join(","),
  );
  // The UTF-8 BOM lets Excel show accented letters correctly.
  return `\uFEFF${lines.join("\r\n")}\r\n`;
}

// Saves `text` as a file through a temporary link.
export function downloadCsv(text, filename) {
  const blob = new Blob([text], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  // Revoked after the click has been handled.
  setTimeout(() => URL.revokeObjectURL(url), 0);
}

// "no-gaps-jobs-schools-2026-12-14.csv", with today's local date.
export function csvFilename(date = new Date()) {
  const pad = (number) => String(number).padStart(2, "0");
  const day = `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  return `no-gaps-jobs-schools-${day}.csv`;
}
