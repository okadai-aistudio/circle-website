"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useTokyoDate } from "@/components/use-tokyo-date";
import { eventHref, eventStatus, events } from "@/data/events";
import { publishedMonths, scheduleKindLabels, scheduleRange, schedules, type ScheduleEntry } from "@/data/schedules";
import { calendarWeeks, dateRangeLabel, monthLabel, shiftMonth } from "@/lib/calendar";
import type { ScheduleImage } from "@/lib/schedule-images.mjs";

const weekdays = ["日", "月", "火", "水", "木", "金", "土"];

function timeLabel(entry: ScheduleEntry) {
  if (!entry.startTime) return "時間未掲載";
  return entry.endTime ? `${entry.startTime}〜${entry.endTime}` : `${entry.startTime}〜`;
}

function entryStatus(entry: ScheduleEntry, today: string) {
  if (entry.status === "cancelled") return "中止";
  const event = events.find(({ slug }) => slug === entry.eventSlug);
  return event ? eventStatus(event, today) : null;
}

export default function ActivitySchedule({ scheduleImages }: { scheduleImages: readonly ScheduleImage[] }) {
  const [selection, setSelection] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const details = useRef<HTMLDivElement>(null);
  const today = useTokyoDate();
  const currentMonth = today?.slice(0, 7);
  const month = selection ?? currentMonth;
  const { first, last } = scheduleRange;
  const inRange = month !== undefined && month >= first && month <= last;
  const published = inRange && month !== undefined && publishedMonths.includes(month);
  const weeks = month ? calendarWeeks(month) : [];
  const archive = scheduleImages.find((image) => image.month === month);
  const monthEntries = inRange && month
    ? schedules.filter(({ start, end = start, kind }) =>
      (published || kind === "event") && start.slice(0, 7) <= month && end.slice(0, 7) >= month)
      .sort((a, b) => a.start.localeCompare(b.start) || (a.startTime ?? "").localeCompare(b.startTime ?? ""))
    : [];
  const selected = monthEntries.find(({ id }) => id === selectedId);
  const activeId = selected?.id;

  useEffect(() => {
    if (activeId) details.current?.focus();
  }, [activeId]);

  function showMonth(nextMonth: string | null) {
    setSelection(nextMonth === currentMonth ? null : nextMonth);
    setSelectedId(null);
  }

  function showDetails(id: string) {
    setSelectedId(id);
    if (id === activeId) details.current?.focus();
  }

  return (
    <section className="content-section schedule-section" id="schedule" aria-labelledby="schedule-heading">
      <div className="container">
        <h2 id="schedule-heading">月間活動予定</h2>
        <div className="schedule-toolbar">
          <h3 id="calendar-month" aria-live="polite">{month ? monthLabel(month) : "今月（日本時間）"}</h3>
          <div className="schedule-controls">
            <button type="button" disabled={!month || month <= first} onClick={() => month && showMonth(month > last ? last : shiftMonth(month, -1))}>前月</button>
            <button type="button" disabled={!currentMonth} onClick={() => showMonth(null)}>今月</button>
            <button type="button" disabled={!month || month >= last} onClick={() => month && showMonth(month < first ? first : shiftMonth(month, 1))}>翌月</button>
          </div>
        </div>
        {month && today && (
          <>
            {!published && (
              <p className="schedule-note">
                {monthEntries.length ? "通常活動の予定は未公開です。公開済みのイベントを表示しています。" : "この月の予定は未公開です。"}
                {!inRange && ` 掲載範囲は${monthLabel(first)}〜${monthLabel(last)}です。`}
              </p>
            )}
            <table className="schedule-calendar" aria-labelledby="calendar-month">
              <thead>
                <tr>{weekdays.map((day) => <th key={day} scope="col">{day}</th>)}</tr>
              </thead>
              <tbody>
                {weeks.map((week, index) => (
                  <tr key={index}>
                    {week.map((day, weekday) => {
                      if (day === null) return <td key={weekday} className="schedule-blank" />;
                      const date = `${month}-${String(day).padStart(2, "0")}`;
                      const entries = monthEntries.filter(({ start, end = start }) => date >= start && date <= end);
                      return (
                        <td key={weekday} className={date === today ? "schedule-today" : undefined}>
                          <time className="schedule-day" dateTime={date} aria-current={date === today ? "date" : undefined}>{day}</time>
                          {entries.map((entry) => (
                            <button
                              key={entry.id}
                              type="button"
                              className={`calendar-entry kind-${entry.kind}`}
                              aria-label={`${monthLabel(month)}${day}日 ${entry.title} ${timeLabel(entry)}${entry.status === "cancelled" ? " 中止" : ""}`}
                              aria-pressed={selectedId === entry.id}
                              aria-controls="schedule-detail"
                              onClick={() => showDetails(entry.id)}
                            >
                              <span>{entry.shortTitle ?? entry.title}</span>
                              {entry.startTime && (
                                <span className="calendar-time">
                                  <span>{entry.startTime}{!entry.endTime && "〜"}</span>
                                  {entry.endTime && <span>{entry.endTime}</span>}
                                </span>
                              )}
                              {entry.status === "cancelled" && <strong>中止</strong>}
                            </button>
                          ))}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
            <div id="schedule-detail" className={selected ? "schedule-detail has-entry" : "schedule-detail"} ref={details} tabIndex={-1} aria-labelledby={selected ? "schedule-detail-title" : undefined} role={selected ? "region" : undefined}>
              {selected ? (
                <>
                  <h3 id="schedule-detail-title">{selected.title}</h3>
                  <dl>
                    <dt>日時</dt><dd>{dateRangeLabel(selected.start, selected.end)} ・ {timeLabel(selected)}（日本時間）</dd>
                    <dt>場所</dt><dd>{selected.venue}</dd>
                    <dt>内容</dt><dd>{selected.description}</dd>
                    {selected.status !== "cancelled" && <><dt>参加方法</dt><dd>{selected.participation}</dd></>}
                    {entryStatus(selected, today) && <><dt>状態</dt><dd>{entryStatus(selected, today)}</dd></>}
                  </dl>
                  {selected.eventSlug && <Link className="text-arrow" href={eventHref(selected.eventSlug)}>イベント詳細を見る →</Link>}
                </>
              ) : <p className="schedule-note">{monthEntries.length > 0 && "予定を選ぶと、日時・場所・参加方法を確認できます。"}</p>}
            </div>
            <div className="schedule-month-list">
              <h3>{monthLabel(month)}の予定一覧</h3>
              {archive && (
                <p className="schedule-note">
                  当時掲載した予定を転記しています。休館日などの未転記情報は
                  <a href={archive.src}>当時の活動予定表（画像）</a>で確認できます。
                </p>
              )}
              {monthEntries.length ? (
                <ul role="list">
                  {monthEntries.map((entry) => (
                    <li key={entry.id}>
                      <button type="button" aria-pressed={selectedId === entry.id} aria-controls="schedule-detail" onClick={() => showDetails(entry.id)}>
                        <span className={`schedule-kind kind-${entry.kind}`}>{scheduleKindLabels[entry.kind]}</span>
                        <span className="schedule-list-copy">
                          <strong>{entry.title}</strong>
                          <span>{dateRangeLabel(entry.start, entry.end)} ・ {timeLabel(entry)}</span>
                          <span>{entry.venue}</span>
                          {entryStatus(entry, today) && <strong>{entryStatus(entry, today)}</strong>}
                        </span>
                        <span aria-hidden="true">›</span>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : <p className="schedule-note">{published ? "この月に公開済みの予定はありません。" : "公開されると、この一覧に表示されます。"}</p>}
            </div>
          </>
        )}
        <noscript>
          <p>カレンダーの月切り替えにはJavaScriptが必要です。</p>
          <ul>
            {scheduleImages.map((image) => (
              <li key={image.month}><a className="text-arrow" href={image.src}>{monthLabel(image.month)}の活動予定表（画像）</a></li>
            ))}
          </ul>
        </noscript>
      </div>
    </section>
  );
}
