// Date-boundary test for the /events page flyers.
// Run: node --test tests/events-page-visibility.test.mjs
// The four October 3 flyers follow the homepage event: visible through
// October 3 in America/Chicago and gone from the next local midnight,
// regardless of the host process timezone.
import { test } from "node:test";
import assert from "node:assert/strict";
import { getUpcomingEvents } from "../data/events.ts";
import { getOctober3Flyers } from "../data/october-3-flyers.ts";

console.log(
  "process timezone:",
  Intl.DateTimeFormat().resolvedOptions().timeZone
);

const EXPECTED_ORDER = [
  ["market", "/events/26/October/aim1.png"],
  ["anniversary", "/events/26/October/aim2.png"],
  ["sassy-sandy-october-3", "/events/26/October/ss.png"],
  ["sassy-sandy-products", "/events/26/October/ss2.png"],
];

// Same instants as tests/event-visibility.test.mjs.
// October 2026 in America/Chicago is CDT (UTC-5).
const cases = [
  ["before-event (Oct 2, 12:00 PM CDT)", "2026-10-02T17:00:00Z", 4],
  ["start-of-day (Oct 3, 12:00 AM CDT)", "2026-10-03T05:00:00Z", 4],
  ["late-event-day (Oct 3, 11:59:59 PM CDT)", "2026-10-04T04:59:59Z", 4],
  ["October 4 retirement (Oct 4, 12:00 AM CDT)", "2026-10-04T05:00:00Z", 0],
];

for (const [name, instant, expectedCount] of cases) {
  test(name, (t) => {
    t.mock.timers.enable({ apis: ["Date"], now: new Date(instant) });
    const flyers = getOctober3Flyers(getUpcomingEvents());
    assert.equal(flyers.length, expectedCount, `${name} at ${instant}`);
    if (expectedCount > 0) {
      assert.deepEqual(
        flyers.map((f) => [f.id, f.src]),
        EXPECTED_ORDER,
        `flyer order at ${instant}`
      );
    }
  });
}
