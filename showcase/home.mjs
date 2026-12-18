import {DOCS} from './docs.mjs';
import {BUY, buyTotals} from './buy-plan.mjs';
import {todoItems} from './check.mjs';
import {section, ico, iconOf} from './ui.mjs';
import {progressSummary} from './progress.mjs';
import {RESEARCH} from './research.mjs';
import {dayLabel, sgToday} from './buy.mjs';
import {SIZES} from './sizes.mjs';
import {palette} from './look.mjs';
import {payList, payOrders, payLeft} from './pay.mjs';
import {schList, entriesOn, daysOf, PARTIES} from './schedule.mjs';
const h = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const sgd = n => 'S$' + Math.round(n).toLocaleString('en-SG');
const money = e => (e.cur === 'MYR' ? 'RM' : 'S$') + Number(e.amt).toLocaleString('en-SG', Number.isInteger(Number(e.amt)) ? {} : {minimumFractionDigits: 2, maximumFractionDigits: 2});
const KEYS = '2026-12-03', MOVE_IN = 'Wed 30 Dec 2026', MOVE_DAY = '2026-12-30';
const daysBetween = (a, b) => Math.round((Date.parse(b + 'T00:00:00Z') - Date.parse(a + 'T00:00:00Z')) / 864e5);

const addDays = (d, n) => new Date(Date.parse(d + 'T00:00:00Z') + n * 864e5).toISOString().slice(0, 10);

// Where the whole move stands, as five steps. The first step not finished is the current one.
export const MILESTONES = [
 {t: 'Keys', d: 'Thu 3 Dec', to: '2026-12-03'},
 {t: 'Reno', d: 'handover Tue 22 Dec', to: '2026-12-22'},
 {t: 'Deliveries', d: '21–23 Dec', to: '2026-12-23'},
 {t: 'Move in', d: 'Wed 30 Dec', to: '2026-12-30'},
 {t: 'Settle in', d: 'Jan (Apple TV)', to: '2027-01-31'},
];
// Short names for the "Choose with John" to-dos, so the grouped step lists only what is really left.
const CHOICE_NAMES = {'kitchen-door': 'kitchen door', 'pick-tiles': 'tiles + grout', 'pick-bath-door': 'bathroom door', 'pick-glass': 'shower glass', 'pick-paint': 'paint', 'pick-vinyl': 'vinyl', 'pick-lights': 'lights'};
// Lines that only record something already done are left out of "what is next".
const isDoneLine = t => /^Done\b|^Done:/i.test(String(t ?? ''));

// Home (16 Dec redesign, K: "focus on what's next"): move-in countdown, the four pages used most (to-do, money,
// sizes, calendar), today + tomorrow, money due next, the next two weeks day by day, then next steps.
// Pages used less (floor plan, progress, research ...) sit in a small row at the bottom and in the ⋯ menu.
export function homePage(v = {}, today = sgToday(), {isOwner = false, audit = false, ro = false} = {}) {
 const t = buyTotals(BUY, v);
 const todo = BUY.todo ?? [], open = todo.filter(x => v[`t:${x.id}`] !== '1' && !isDoneLine(x.t));
 const days = daysBetween(today, KEYS), toMove = daysBetween(today, MOVE_DAY);
 const pays = payList(v), dueAll = pays.filter(e => e.status === 'due').sort((a, b) => (a.date || '9') < (b.date || '9') ? -1 : 1);
 const nextPay = dueAll.find(e => e.date && e.date >= today);
 // Today + the next busy day, with times, from the calendar.
 const sch = schList(v).filter(e => !isDoneLine(e.t)), party = Object.fromEntries(PARTIES.map(p => [p.id, p]));
 const busy = [...new Set(sch.flatMap(daysOf))].filter(d => d > today).sort();
 const label = d => d === today ? 'Today' : d === addDays(today, 1) ? 'Tomorrow' : 'Next';
 const evLine = ({e, i, n}) => `<li style="--pc:${party[e.who]?.c ?? '#888'}"><span class="hq-t">${e.time ? h(e.time) : n > 1 ? `Day ${i + 1}/${n}` : 'All day'}</span><span>${h(e.t)}</span></li>`;
 const dayBox = d => {const ev = entriesOn(sch, d).filter(({i}) => d === today || i === 0); return `<div class="hq-dayb"><h2><span>${label(d)}</span> ${h(dayLabel(d))}</h2>${ev.length ? `<ol>${ev.map(evLine).join('')}</ol>` : '<p class="hq-free">Nothing on the calendar.</p>'}</div>`;};
 // An empty today is left out when something is coming up, so the next busy day leads.
 const dayDays = [entriesOn(sch, today).length || !busy[0] ? today : null, busy[0]].filter(Boolean);
 const ckAll = todoItems(today), ckDone = ckAll.filter(x => v[`t:${x.id}`] === '1').length;
 const dayBtns = `<a class="hq-btn hq-btn-check" href="/check">${ico('check')}<span>Open the to-do list <small>${ckDone} of ${ckAll.length} done</small></span></a><a class="hq-btn hq-btn-quiet" href="/schedule">${ico('schedule')}<span>Open the calendar</span></a>`;
 // Coming up: the two weeks after the days shown above, one row per day, starts only (a 3-day job shows once).
 const shown = new Set(dayDays), until = addDays(today, 15);
 const upDays = busy.filter(d => !shown.has(d) && d <= until);
 const startsOn = d => entriesOn(sch, d).filter(({i}) => i === 0);
 const upcoming = upDays.map(d => [d, startsOn(d)]).filter(([, ev]) => ev.length);
 // Money due next: the next payments with dates, and balances still without a date.
 const moneyRows = dueAll.filter(e => !e.date || e.date <= addDays(today, 45)).slice(0, 6);
 const sg = e => e.cur === 'MYR' ? ` <small>≈ ${sgd(e.amt / BUY.rate)}</small>` : '';
 const money6 = moneyRows.length ? `<ol class="hq-money">${moneyRows.map(e => `<li class="${e.date && e.date < today ? 'is-late' : ''}"><a href="/pay"><span class="hq-when">${e.date ? h(dayLabel(e.date)) : 'Date TBC'}</span><span class="hq-mto"><b>${h(String(e.to).replace(/ \(.*\)$/, ''))}</b><small>${h(e.what || '')}</small></span><span class="hq-amt">${h(money(e))}${sg(e)}</span></a></li>`).join('')}</ol>` : '<p class="muted">Nothing due.</p>';
 // Next steps: to-dos from today on (not ticked), soonest first. John's choices are one grouped line.
 const choose = open.filter(x => CHOICE_NAMES[x.id] && x.date && x.date >= today);
 const steps = [...open.filter(x => x.date && x.date >= today && !choose.includes(x) && x.id !== 'pick-tvwall' && !/^site-/.test(x.id)),
  ...(choose.length ? [{id: 'choose', date: choose.map(x => x.date).sort()[0], t: `Give John the last ${choose.length === 1 ? 'choice' : `${choose.length} choices`}: ${choose.map(x => CHOICE_NAMES[x.id]).join(', ')}`, href: '/buy#buy-todo'}] : [])]
  .sort((a, b) => a.date.localeCompare(b.date)).slice(0, 8);
 const older = open.filter(x => (!x.date || x.date < today) && x.id !== 'pick-tvwall');
 const go = x => x.href ? (x.href.startsWith('#') ? '/buy' + x.href : x.href) : `/buy#buy-todo`;
 // Where the move stands.
 const cur = MILESTONES.findIndex(m => today <= m.to);
 const hero = days > 1 ? `Keys in ${days} days` : days === 1 ? 'Keys tomorrow' : days === 0 ? 'Keys today' : toMove > 1 ? `Move in in ${toMove} days` : toMove === 1 ? 'Move in tomorrow' : toMove === 0 ? 'Move-in day' : 'Settling in';
 const kicker = today < KEYS ? `La Casa · move in by ${MOVE_IN}` : today <= '2026-12-22' ? `La Casa · final handover with John Tue 22 Dec · move in ${MOVE_IN}` : today <= MOVE_DAY ? `La Casa · deliveries, cleaning, then move in ${MOVE_IN}` : 'La Casa · home';
 const track = `<ol class="hq-track" aria-label="Where the move stands">${MILESTONES.map((m, i) => `<li class="${i < cur ? 'is-done' : i === cur ? 'is-now' : ''}"${i === cur ? ' aria-current="step"' : ''}><i aria-hidden="true"></i><b>${h(m.t)}</b><small>${i < cur ? 'Done' : h(m.d)}</small></li>`).join('')}</ol>`;
 const prog = progressSummary(v, today), nextBusy = busy[0] ? entriesOn(sch, busy[0])[0] : null;
 const tile = (key, figure, line, extra = '') => {const x = section(key); return `<a class="hq-tile sec-${key}" href="${x.href}"><span class="hq-tile-top">${ico(iconOf(key))}<b>${h(x.name)}</b></span>${extra}${figure ? `<strong>${figure}</strong>` : ''}<span class="hq-tile-line">${line}</span></a>`;};
 const left = payLeft(payOrders(pays));
 const nSizes = SIZES.reduce((n, g) => n + g.items.length, 0);
 const openNow = ckAll.length - ckDone;
 return `<article class="hq">
<header class="hq-hero">
 <h1>${h(hero)}</h1>
 <p class="hq-kicker">${h(kicker)}</p>
 ${track}
</header>
<nav class="hq-pages hq-main" aria-label="Main pages">
 ${tile('check', `${openNow} open`, `${ckDone} of ${ckAll.length} done · what is next, day by day`)}
 ${tile('pay', sgd(left), `left to pay${nextPay ? ` · next ${h(money(nextPay))} ${h(dayLabel(nextPay.date))}` : ''}`)}
 ${tile('specs', '4 colours', 'Paint codes, models, serials, room by room')}
 ${tile('sizes', `${nSizes} items`, 'Room sizes, beds, sofa, TV, fridge, washer, wardrobe')}
</nav>
<section class="hq-days" aria-label="Today and next">${dayDays.map(dayBox).join('')}<div class="hq-day-btns">${dayBtns}</div></section>
<section class="hq-next hq-pay" aria-labelledby="hq-pay-title"><h2 id="hq-pay-title">Money due next <a class="hq-h-link" href="/pay">All money ›</a></h2>${money6}</section>
${upcoming.length ? `<section class="hq-next hq-up" aria-labelledby="hq-up-title"><h2 id="hq-up-title">Coming up <a class="hq-h-link" href="/schedule">Calendar ›</a></h2><ol class="hq-upl">${upcoming.map(([d, ev]) => `<li><span class="hq-when">${h(dayLabel(d))}</span><ul>${ev.map(({e}) => `<li style="--pc:${party[e.who]?.c ?? '#888'}">${e.time ? `<span class="hq-t">${h(e.time)}</span> ` : ''}${h(e.t)}</li>`).join('')}</ul></li>`).join('')}</ol></section>` : ''}
<section class="hq-next" aria-labelledby="hq-next-title"><h2 id="hq-next-title">Next steps</h2>
 ${steps.length ? `<ol class="hq-steps">${steps.map(x => `<li><a href="${h(go(x))}"><span class="hq-when">${h(dayLabel(x.date))}</span><b>${h(x.t)}</b><span class="hq-arrow" aria-hidden="true">›</span></a></li>`).join('')}</ol>` : '<p class="muted">No dated steps.</p>'}
 ${older.length ? `<details class="hq-older"><summary><b>${older.length} older ${older.length === 1 ? 'to-do' : 'to-dos'}</b> Done already? Tick to clear <span class="hq-older-status" data-tick-status role="status"></span></summary><ul>${older.map(x => `<li><label><input type="checkbox" data-tick="t:${h(x.id)}"${ro ? ' disabled' : ''}><span><b>${h(x.t)}</b>${x.date ? `<small>Was due ${h(dayLabel(x.date))}</small>` : '<small>No date</small>'}</span></label></li>`).join('')}</ul></details>` : ''}
</section>
<nav class="hq-pages hq-minor" aria-label="More pages"><h2>More pages</h2>
 ${tile('schedule', nextBusy ? h(dayLabel(busy[0])) : 'Nothing booked', nextBusy ? h(nextBusy.e.t) : 'Add a visit or delivery')}
 ${tile('buy', sgd(t.left), `left to buy (${t.leftN} items) · ${t.boughtN} bought`)}
 ${tile('plan', '', 'Layout to scale + 3D view')}
 ${tile('progress', `${prog.done} of ${prog.total}`, 'steps done', `<span class="hq-bar" aria-hidden="true"><i style="width:${prog.pct}%"></i></span>`)}
 ${tile('docs', `${DOCS.reduce((n, g) => n + g.items.length, 0)} files`, 'Receipts, warranties, who did what')}
 ${tile('bath', '', 'Fitted 15 Dec · plumber 2nd visit TBC')}
 ${tile('research', `${RESEARCH.length} topics`, 'Options compared')}
 ${tile('look', '', 'Colours, floor, sofa', palette(v))}
</nav>
<p class="hq-foot"><a class="text-link" href="/earlier">Archive</a></p>
</article>`;
}
