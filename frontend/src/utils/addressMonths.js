const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const formatMonth = (month) => {
  const [year, monthNumber] = month.split("-");
  return `${MONTH_NAMES[Number(monthNumber) - 1].slice(0, 3)} ${year}`;
};

const longMonth = (month) => {
  const [year, monthNumber] = month.split("-");
  return `${MONTH_NAMES[Number(monthNumber) - 1]} ${year}`;
};

export const formatRange = (from, to) =>
  `${formatMonth(from)} – ${to ? formatMonth(to) : "Present"}`;

export const monthsLabel = (count) => `${count} ${count === 1 ? "month" : "months"}`;

export const monthsSubject = (from, to, count) => {
  if (count === 1) {
    return longMonth(from);
  }
  if (count === 2) {
    return `${longMonth(from)} and ${longMonth(to)}`;
  }
  return `The months from ${longMonth(from)} to ${longMonth(to)}`;
};

export const haveVerb = (count) => (count === 1 ? "has" : "have");
