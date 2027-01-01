const tokyoDate = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Asia/Tokyo",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

export function readTokyoDate() {
  return tokyoDate.format(Date.now());
}

export function monthLabel(month: string) {
  const [year, number] = month.split("-");
  return `${year}年${Number(number)}月`;
}

function dateLabel(date: string) {
  return `${monthLabel(date.slice(0, 7))}${Number(date.slice(8))}日`;
}

export function dateRangeLabel(start: string, end = start) {
  if (start === end) return dateLabel(start);
  const endLabel = start.slice(0, 7) === end.slice(0, 7)
    ? `${Number(end.slice(8))}日`
    : dateLabel(end);
  return `${dateLabel(start)}〜${endLabel}`;
}

export function shiftMonth(month: string, offset: number) {
  const date = new Date(`${month}-01T00:00:00Z`);
  date.setUTCMonth(date.getUTCMonth() + offset);
  return date.toISOString().slice(0, 7);
}

export function calendarWeeks(month: string) {
  const firstWeekday = new Date(`${month}-01T00:00:00Z`).getUTCDay();
  const lastDay = new Date(Date.parse(`${shiftMonth(month, 1)}-01T00:00:00Z`) - 1).getUTCDate();
  const weekCount = Math.ceil((firstWeekday + lastDay) / 7);

  return Array.from({ length: weekCount }, (_, week) => (
    Array.from({ length: 7 }, (_, weekday) => {
      const day = week * 7 + weekday - firstWeekday + 1;
      return day >= 1 && day <= lastDay ? day : null;
    })
  ));
}
