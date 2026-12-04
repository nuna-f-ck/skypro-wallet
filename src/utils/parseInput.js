const DATE_REGEXP = /^(\d{1,2})\.(\d{1,2})\.(\d{4})$/;

// «дд.мм.гггг» -> Date, либо null, если даты не существует
export function parseDate(value) {
  const match = DATE_REGEXP.exec(value.trim());
  if (!match) return null;

  const [day, month, year] = match.slice(1).map(Number);
  const date = new Date(year, month - 1, day);
  const isExistingDate =
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day;

  return isExistingDate ? date : null;
}

// «3 500 ₽» -> 3500
export function parseSum(value) {
  return Number(value.replace(/[\s₽]/g, "").replace(",", "."));
}
