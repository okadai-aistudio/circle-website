import { events } from "@/data/events";
import { publishedMonths, scheduleRange, schedules } from "@/data/schedules";

function isDate(date: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date.startsWith("0000")) return false;
  const parsed = new Date(`${date}T00:00:00Z`);
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === date;
}

function isTime(time: string) {
  return /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(time);
}

export function validateSchedules() {
  const { first, last } = scheduleRange;
  if (!isDate(`${first}-01`) || !isDate(`${last}-01`) || last < first) {
    throw new Error("活動予定の閲覧範囲を YYYY-MM で、開始月から終了月の順に指定してください。");
  }

  for (const month of publishedMonths) {
    if (!isDate(`${month}-01`) || month < first || month > last) {
      throw new Error(`${month}: 公開月は活動予定の閲覧範囲内に指定してください。`);
    }
  }

  for (const event of events) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(event.slug)) {
      throw new Error(`${event.slug}: イベントのURLには半角小文字英数字とハイフンを使ってください。`);
    }
  }

  const ids = new Set<string>();
  for (const entry of schedules) {
    const { id, start, end = start, startTime, endTime, kind, eventSlug } = entry;
    if (!id.trim() || ids.has(id)) throw new Error(`${id}: 予定IDが空欄または重複しています。`);
    ids.add(id);

    if (!isDate(start) || !isDate(end) || end < start) {
      throw new Error(`${id}: 開始日・終了日を YYYY-MM-DD で、開始日から終了日の順に指定してください。`);
    }
    if ((startTime !== undefined && !isTime(startTime))
      || (endTime !== undefined && (!isTime(endTime) || !startTime || (start === end && endTime <= startTime)))) {
      throw new Error(`${id}: 時刻は HH:mm で、同日の終了時刻は開始時刻より後にしてください。`);
    }
    if (kind === "event" ? !events.some((event) => event.slug === eventSlug) : eventSlug !== undefined) {
      throw new Error(`${id}: 関連イベントのリンクが予定の種別またはイベントデータと一致しません。`);
    }
  }
}
