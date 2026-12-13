// All invitation wording, dates and links live here so the pages never hard-code them.


//invitation detail

export const wedding = {
  bride: "V.S. Shilfa",
  groomPrefix: "Adv.",
  groom: "H. Hoxin",
  initials: { bride: "S", groom: "H" },
  verse: "He has made everything beautiful in its time",
  verseRef: "Ecclesiastes 3:11",
  mapUrl: "https://maps.app.goo.gl/csKhBAJRLEwmS3WP8?g_st=ic",
  town: "Kuzhiturai",
  ceremony: {
    title: "Wedding Ceremony",
    day: "Monday",
    month: "December",
    date: "28",
    year: "2026",
    dateLine: "Monday, 28th December 2026",
    time: "10:00 AM",
    venueLines: ["Ringeletaube Memorial", "C.S.I District Church, Kuzhiturai"],
    // 10:00 AM India time
    startIso: "2026-12-28T10:00:00+05:30",
    endIso: "2026-12-28T12:00:00+05:30",
  },
  reception: {
    title: "Reception",
    dateLine: "Sunday, 27th December 2026",
    time: "5:00 PM to 8:00 PM",
    venueLines: ["Ringeletaube Memorial", "C.S.I Community Hall, Kuzhiturai"],
    startIso: "2026-12-27T17:00:00+05:30",
    endIso: "2026-12-27T20:00:00+05:30",
  },
} as const;

export type WeddingEvent = typeof wedding.ceremony | typeof wedding.reception;

export interface Countdown {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  done: boolean;
}

/** Time left from `now` until `target`, both in epoch milliseconds. */
export function getCountdown(target: number, now: number): Countdown {
  const diff = target - now;
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, done: true };
  const totalSeconds = Math.floor(diff / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    done: false,
  };
}

function toCalendarStamp(iso: string): string {
  return new Date(iso)
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}Z$/, "Z");
}

/** Google Calendar link that pre-fills the event for a guest. */
export function calendarUrl(event: WeddingEvent): string {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `${event.title} of ${wedding.bride} & ${wedding.groomPrefix} ${wedding.groom}`,
    dates: `${toCalendarStamp(event.startIso)}/${toCalendarStamp(event.endIso)}`,
    location: event.venueLines.join(", "),
    details: `Map: ${wedding.mapUrl}`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
