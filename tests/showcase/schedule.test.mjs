import test from 'node:test';
import assert from 'node:assert/strict';
import {validSchLog, schList, schedulePage, daysOf, weeksFor, SCH_SEED, SCH_KEY, PARTIES} from '../../showcase/schedule.mjs';

test('schedule: seed is valid and used until the family saves', () => {
 assert.ok(validSchLog(JSON.stringify(SCH_SEED)));
 assert.deepEqual(schList({}), SCH_SEED);
 const mine = [{id: 'x1', who: 'family', kind: 'due', date: '2026-12-01', end: '', t: 'Buy lights', note: ''}];
 assert.deepEqual(schList({[SCH_KEY]: JSON.stringify(mine)}), mine);
 assert.ok(SCH_SEED.some(e => e.who === 'vhaus' && e.date === '2026-12-05'), 'V Haus measures on 5 Dec (moved, K 4 Dec)');
});
test('schedule: bad lists are rejected', () => {
 const ok = {id: 'x1', who: 'iniche', kind: 'work', date: '2026-12-04', end: '2026-12-05', t: 'Hacking', note: ''};
 assert.ok(validSchLog(JSON.stringify([ok])));
 for (const bad of [{...ok, who: 'nobody'}, {...ok, kind: 'party'}, {...ok, date: '4 Dec'}, {...ok, end: '2026-12-01'}, {...ok, t: ' '}, {...ok, end: '2026-12-05', date: ''}]) assert.equal(validSchLog(JSON.stringify([bad])), false);
 assert.equal(validSchLog(JSON.stringify([ok, ok])), false, 'duplicate ids');
 assert.equal(validSchLog('not json'), false);
});
test('schedule: multi-day entries and weeks', () => {
 assert.deepEqual(daysOf({date: '2026-12-04', end: '2026-12-05'}), ['2026-12-04', '2026-12-05']);
 assert.deepEqual(daysOf({date: '', end: ''}), []);
 const w = weeksFor(SCH_SEED, '2026-11-26');
 assert.equal(w[0], '2026-11-30');
 assert.ok(w.every(d => new Date(d + 'T00:00:00Z').getUTCDay() === 1), 'weeks start on Monday');
});
test('calendar: 3 Dec plan with times, opens on the next busy day', () => {
 const html = schedulePage({}, false, '2026-12-02');
 assert.match(html, /data-cal-day="2026-12-03"/);
 assert.match(html, /data-agenda="2026-12-03"><h2>Tomorrow · Thu 3 Dec/);
 const ag = html.slice(html.indexOf('data-agenda="2026-12-03"'));
 assert.ok(ag.indexOf('Hafary') < ag.indexOf('Get the keys') && ag.indexOf('Get the keys') < ag.indexOf('electrician'), 'sorted by time');
 assert.match(ag, /cal-time">2pm</);
 assert.ok(validSchLog(JSON.stringify([{id: 'x', who: 'family', kind: 'due', date: '', end: '', t: 'X', time: '2pm', note: ''}])));
 assert.equal(validSchLog(JSON.stringify([{id: 'x', who: 'family', kind: 'due', date: '', end: '', t: 'X', time: 'x'.repeat(21), note: ''}])), false);
});
test('schedule page: calendar, parties, form and no address', () => {
 const html = schedulePage({}, false, '2026-11-26');
 assert.match(html, /data-month="2026-11"/);
 assert.match(html, /\+ Add to the calendar/);
 assert.match(html, /Date to confirm/);
 for (const p of PARTIES) assert.ok(html.includes(p.full.replace(/&/g, '&amp;')), p.id);
 assert.doesNotMatch(html, /woodlands|#07-31/i);
 assert.doesNotMatch(schedulePage({}, true, '2026-11-26'), /Add to the calendar/);
});
