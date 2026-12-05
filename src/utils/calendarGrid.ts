export interface CalendarCell {
  day: number | null;
  isoDate: string | null;
  isWeekend: boolean;
}

/**
 * Builds a Monday-first 7-column calendar grid for a given year & 1-indexed month (1..12).
 */
export function buildMonthGrid(year: number, month: number): CalendarCell[] {
  const firstDay = new Date(Date.UTC(year, month - 1, 1));
  const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();

  // Convert JS Sunday=0..Saturday=6 into Monday=0..Sunday=6
  const jsWeekday = firstDay.getUTCDay();
  const leadingEmpty = (jsWeekday + 6) % 7;

  const cells: CalendarCell[] = [];
  for (let i = 0; i < leadingEmpty; i++) {
    cells.push({ day: null, isoDate: null, isWeekend: false });
  }

  for (let d = 1; d <= daysInMonth; d++) {
    const colIndex = (leadingEmpty + d - 1) % 7;
    const mm = String(month).padStart(2, '0');
    const dd = String(d).padStart(2, '0');
    cells.push({
      day: d,
      isoDate: `${year}-${mm}-${dd}`,
      isWeekend: colIndex === 5 || colIndex === 6,
    });
  }

  while (cells.length % 7 !== 0) {
    cells.push({ day: null, isoDate: null, isWeekend: false });
  }

  return cells;
}
