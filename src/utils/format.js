/** Format YYYY-MM-DD into DD/MM/YYYY for Vietnamese display. */
export function formatDateVN(isoDate) {
  if (!isoDate || typeof isoDate !== 'string') return '';
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  const [year, month, day] = parts;
  return `${day}/${month}/${year}`;
}

/** Format time range as HH:MM–HH:MM using en-dash with no spaces. */
export function formatTimeRange(startTime, endTime) {
  return `${startTime}\u2013${endTime}`;
}
