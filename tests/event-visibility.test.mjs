// Date-boundary test for getUpcomingEvents().
// Run: node --test tests/event-visibility.test.mjs
// Date-only events stay visible for their whole calendar day in
// America/Chicago (Moore, OK) and retire at the next local midnight,
// regardless of the host process timezone.
import { test } from "node:test";
import assert from "node:assert/strict";
import { getUpcomingEvents } from "../data/events.ts";

console.log(
  "process timezone:",
  Intl.DateTimeFormat().resolvedOptions().timeZone
);

const EVENT_ID = "outdoor-popup-2026-10";

// October 2026 in America/Chicago is CDT (UTC-5).
const cases = [
  ["before-event (Oct 2, 12:00 PM CDT)", "2026-10-02T17:00:00Z", true],
  ["start-of-day (Oct 3, 12:00 AM CDT)", "2026-10-03T05:00:00Z", true],
  ["late-event-day (Oct 3, 11:59:59 PM CDT)", "2026-10-04T04:59:59Z", true],
  ["October 4 retirement (Oct 4, 12:00 AM CDT)", "2026-10-04T05:00:00Z", false],
];

for (const [name, instant, expectVisible] of cases) {
  test(name, (t) => {
    t.mock.timers.enable({ apis: ["Date"], now: new Date(instant) });
    const visible = getUpcomingEvents().some((e) => e.id === EVENT_ID);
    assert.equal(visible, expectVisible, `${name} at ${instant}`);
  });
}
