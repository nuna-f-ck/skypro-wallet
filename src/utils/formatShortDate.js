export function formatShortDate(isoDate) {
  return new Date(isoDate).toLocaleDateString("ru-RU");
}
