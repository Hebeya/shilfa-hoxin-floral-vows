import { describe, expect, it } from "vitest";

import { calendarUrl, getCountdown, wedding } from "@/lib/wedding";

describe("wedding details", () => {
  it("counts down to the ceremony at 10:00 AM India time on 28 December 2026", () => {
    const target = new Date(wedding.ceremony.startIso).getTime();
    expect(new Date(target).toISOString()).toBe("2026-12-28T04:30:00.000Z");

    const oneDayTwoHoursBefore = Date.UTC(2026, 11, 27, 2, 29, 55);
    expect(getCountdown(target, oneDayTwoHoursBefore)).toEqual({
      days: 1,
      hours: 2,
      minutes: 0,
      seconds: 5,
      done: false,
    });
  });

  it("stops at zero once the ceremony has started", () => {
    const target = new Date(wedding.ceremony.startIso).getTime();
    expect(getCountdown(target, target + 1000)).toEqual({
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      done: true,
    });
  });

  it("puts the reception on 27 December from 5 PM to 8 PM India time in the calendar link", () => {
    const url = new URL(calendarUrl(wedding.reception));
    expect(url.searchParams.get("dates")).toBe("20261227T113000Z/20261227T143000Z");
  });
});
