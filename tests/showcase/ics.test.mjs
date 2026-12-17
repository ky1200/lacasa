import test from 'node:test';
import assert from 'node:assert/strict';
import { calendarICS, parseTime } from '../../showcase/ics.mjs';

test('parseTime reads simple and range times', () => {
 assert.deepEqual(parseTime('3pm'), {start: [15, 0], end: [16, 0]});
 assert.deepEqual(parseTime('9am–12noon'), {start: [9, 0], end: [12, 0]});
 assert.deepEqual(parseTime('4–6pm'), {start: [16, 0], end: [18, 0]});
 assert.equal(parseTime('Evening'), null);
 assert.equal(parseTime(''), null);
});

test('calendar feed is valid iCalendar with schedule and due payments', () => {
 const ics = calendarICS({}, '2026-12-17', new Date('2026-12-17T00:00:00Z')); // 8am SGT
 assert.match(ics, /^BEGIN:VCALENDAR\r\n/);
 assert.match(ics, /END:VCALENDAR\r\n$/);
 const begins = ics.match(/BEGIN:VEVENT/g).length, ends = ics.match(/END:VEVENT/g).length;
 assert.equal(begins, ends);
 assert.ok(begins > 10);
 assert.match(ics, /UID:sch-b8@lacasa/);
 assert.match(ics, /UID:jobs-20261219@lacasa|UID:jobs-2026-12-19@lacasa/); // Dunlopillo payment folded into the day
 assert.doesNotMatch(ics, /SUMMARY:Done/);
 assert.doesNotMatch(ics, /DTSTART[^\r]*:2026121[0-6]/); // nothing in the past
 const late = calendarICS({}, '2026-12-17', new Date('2026-12-17T10:00:00Z')); // 6pm SGT
 assert.doesNotMatch(late, /DTSTART[^\r]*:20261217/);
 assert.match(ics, /DTSTART;TZID=Asia\/Singapore:20261221T150000/); // Be Mitey 3pm
 for (const line of ics.split('\r\n')) assert.ok(new TextEncoder().encode(line).length <= 75, line);
});
