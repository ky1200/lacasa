// To-do list (/check). 16 Dec redesign (K: "focus on what's next"): the next two weeks day by day first
// (calendar lines + dated to-dos, tick in place), then John's punch list before the keys come back, then
// to-dos with no date and past-date to-dos (folded). Measurements, lights, shops, sizes and the office
// questions stay folded. The old day lists (3–15 Dec) are folded at the bottom. Ticks are shared (t:<id>, public/ticks.js).
import {CHECK, BUY} from './buy-plan.mjs';
import {pageHead} from './ui.mjs';
import {roomSizesTable} from './sizes.mjs';
import {schList, entriesOn, PARTIES} from './schedule.mjs';
import {dayLabel, sgToday} from './buy.mjs';
const h = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const addDays = (d, n) => new Date(Date.parse(d + 'T00:00:00Z') + n * 864e5).toISOString().slice(0, 10);
const isDoneLine = t => /^Done\b/i.test(String(t ?? ''));
const AHEAD = 14;

// Groups that count towards "done": tickable, not folded, not an old day list.
export const todoGroups = () => CHECK.filter(g => !g.info && !g.past && !g.fold);
// Dated to-dos from today to two weeks ahead (ticked ones included, so the count moves when ticked).
export const comingTodos = (today = sgToday()) => (BUY.todo ?? []).filter(x => x.date && x.date >= today && x.date <= addDays(today, AHEAD) && !isDoneLine(x.t));
// Every box that counts on Home and in the bar at the top.
export const todoItems = (today = sgToday()) => [...comingTodos(today), ...todoGroups().flatMap(g => g.items)];

export function checkPage(v = {}, ro = false, today = sgToday()) {
 const all = todoItems(today), done = all.filter(x => v[`t:${x.id}`] === '1').length;
 const row = x => {const on = v[`t:${x.id}`] === '1'; return `<li class="ck-row${on ? ' is-done' : ''}"><label><input type="checkbox" data-tick="t:${h(x.id)}"${on ? ' checked' : ''}${ro ? ' disabled' : ''}><span class="ck-box" aria-hidden="true"></span><span class="ck-text"><b>${h(x.t)}</b>${x.n ? `<small>${h(x.n)}</small>` : ''}</span></label></li>`;};
 // In the day-by-day list the long notes fold away, so a day reads at a glance.
 const rowF = x => {const on = v[`t:${x.id}`] === '1'; return `<li class="ck-row${on ? ' is-done' : ''}"><label><input type="checkbox" data-tick="t:${h(x.id)}"${on ? ' checked' : ''}${ro ? ' disabled' : ''}><span class="ck-box" aria-hidden="true"></span><span class="ck-text"><b>${h(x.t)}</b></span></label>${x.n ? `<details class="ck-note"><summary>Details</summary><p>${h(x.n)}</p></details>` : ''}</li>`;};
 const info = x => `<li class="ck-row ck-info"><span class="ck-text"><b>${h(x.t)}</b>${x.n ? `<small>${h(x.n)}</small>` : ''}</span></li>`;
 const count = g => g.info ? '' : ` <small data-tick-count="${h(g.id)}">${g.items.filter(x => v[`t:${x.id}`] === '1').length} of ${g.items.length}</small>`;
 const list = g => `<ul class="ck-list">${g.items.map(g.info ? info : row).join('')}</ul>`;
 const open = g => `<section class="ck-group${g.info ? ' ck-infogroup' : ''}" id="ck-${h(g.id)}" data-tick-group="${h(g.id)}"${g.info ? '' : ' data-tick-main'}><h2>${h(g.title)}${count(g)}</h2>${list(g)}</section>`;
 const folded = g => `<details class="ck-group ck-fold" id="ck-${h(g.id)}" data-tick-group="${h(g.id)}"><summary><h2>${h(g.title)}${count(g)}</h2></summary>${list(g)}</details>`;
 const main = CHECK.filter(g => !g.past && !g.fold), more = CHECK.filter(g => !g.past && g.fold), past = CHECK.filter(g => g.past);
 // Next two weeks: each day with its calendar lines (no box; the calendar is the record) and its to-dos (box).
 const sch = schList(v).filter(e => !isDoneLine(e.t)), party = Object.fromEntries(PARTIES.map(p => [p.id, p]));
 const todos = comingTodos(today);
 const days = Array.from({length: AHEAD + 1}, (_, i) => addDays(today, i)).map(d => [d, entriesOn(sch, d).filter(({i, n}) => i === 0 || d === today), todos.filter(x => x.date === d)]).filter(([, ev, td]) => ev.length || td.length);
 const evRow = ({e, i, n}) => `<li class="ck-row ck-info ck-ev" style="--pc:${party[e.who]?.c ?? '#888'}"><span class="ck-text"><b>${e.time ? `<span class="ck-evt">${h(e.time)}</span> ` : n > 1 ? `<span class="ck-evt">Day ${i + 1}/${n}</span> ` : ''}${h(e.t)}</b></span></li>`;
 const dayBlock = ([d, ev, td]) => `<section class="ck-day${d === today ? ' is-today' : ''}" id="ck-day-${h(d)}"><h3><span>${d === today ? 'Today' : d === addDays(today, 1) ? 'Tomorrow' : ''}</span> ${h(dayLabel(d))}</h3><ul class="ck-list">${td.map(rowF).join('')}${ev.map(evRow).join('')}</ul></section>`;
 const nodate = (BUY.todo ?? []).filter(x => !x.date && !isDoneLine(x.t) && v[`t:${x.id}`] !== '1');
 const late = (BUY.todo ?? []).filter(x => x.date && x.date < today && !isDoneLine(x.t) && v[`t:${x.id}`] !== '1');
 return `<section class="ck-page">
${pageHead('check', {title: 'To-do list', sub: 'What is next, day by day for two weeks, and what John still has to finish. Tick when done: the whole family sees it.'})}
<div class="ck-sum"><div class="ck-bar" aria-hidden="true"><i data-tick-bar style="width:${all.length ? Math.round(done / all.length * 100) : 0}%"></i></div><p><b data-tick-count>${done} of ${all.length}</b> done <span class="ck-status" data-tick-status role="status">${ro ? 'View only' : ''}</span></p></div>
<nav class="ck-jump" aria-label="Parts of this page"><a href="#ck-next"><b>Next 2 weeks</b></a>${main.map(g => `<a href="#ck-${h(g.id)}"><b>${h(g.time)}</b></a>`).join('')}${nodate.length ? '<a href="#ck-nodate"><b>No date yet</b></a>' : ''}<a href="#ck-room-sizes"><b>Room sizes</b></a>${more.map(g => `<a href="#ck-${h(g.id)}"><b>${h(g.time)}</b></a>`).join('')}</nav>
<section class="ck-group ck-next" id="ck-next" data-tick-group="next" data-tick-main><h2>Next 2 weeks, day by day <small data-tick-count="next">${todos.filter(x => v[`t:${x.id}`] === '1').length} of ${todos.length}</small></h2>
${days.length ? days.map(dayBlock).join('') : '<p class="muted">Nothing on the calendar for the next two weeks.</p>'}
<p class="ck-more-link"><a href="/schedule">Full calendar ›</a></p></section>
${main.map(open).join('')}
${nodate.length ? `<section class="ck-group" id="ck-nodate" data-tick-group="nodate"><h2>No date yet</h2><ul class="ck-list">${nodate.map(rowF).join('')}</ul></section>` : ''}
${late.length ? `<details class="ck-group ck-fold ck-late" id="ck-late" data-tick-group="late"><summary><h2>Past their date: done already? <small>${late.length} to tick</small></h2></summary><ul class="ck-list">${late.map(rowF).join('')}</ul></details>` : ''}
<details class="ck-group ck-fold" id="ck-room-sizes"><summary><h2>Room sizes (sq ft)</h2></summary>${roomSizesTable('check-room-sizes')}</details>
${more.map(folded).join('')}
<details class="ck-group ck-fold ck-past" id="ck-keys-day"><summary><h2>Earlier lists, 3–15 Dec (keys day, site visits) <small>${past.flatMap(g => g.items).filter(x => v[`t:${x.id}`] === '1').length} of ${past.flatMap(g => g.items).length} ticked</small></h2></summary>
${past.map(g => `<section class="ck-sub" id="ck-${h(g.id)}" data-tick-group="${h(g.id)}"><h3><span class="ck-time">${h(g.time)}</span>${h(g.title)}${count(g)}</h3>${list(g)}</section>`).join('')}
</details>
<p class="ck-links"><a class="button secondary" href="/schedule">Calendar</a><a class="button secondary" href="/pay">Money</a><a class="button secondary" href="/sizes">Sizes</a></p>
</section>`;
}
