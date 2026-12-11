// To-do list (/check): K's own lists first (tick boxes), then what is measured, the lights plan and the shopping list (no ticks),
// sizes and management questions folded, keys day (3 Dec) folded at the bottom. Ticks are shared (t:<id>, public/ticks.js).
import {CHECK} from './buy-plan.mjs';
import {pageHead} from './ui.mjs';
import {roomSizesTable} from './sizes.mjs';
const h = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));

// Groups that count towards "done": tickable and not keys day.
export const todoGroups = () => CHECK.filter(g => !g.info && !g.past && !g.fold);

export function checkPage(v = {}, ro = false) {
 const todo = todoGroups(), all = todo.flatMap(g => g.items), done = all.filter(x => v[`t:${x.id}`] === '1').length;
 const row = x => {const on = v[`t:${x.id}`] === '1'; return `<li class="ck-row${on ? ' is-done' : ''}"><label><input type="checkbox" data-tick="t:${h(x.id)}"${on ? ' checked' : ''}${ro ? ' disabled' : ''}><span class="ck-box" aria-hidden="true"></span><span class="ck-text"><b>${h(x.t)}</b>${x.n ? `<small>${h(x.n)}</small>` : ''}</span></label></li>`;};
 const info = x => `<li class="ck-row ck-info"><span class="ck-text"><b>${h(x.t)}</b>${x.n ? `<small>${h(x.n)}</small>` : ''}</span></li>`;
 const count = g => g.info ? '' : ` <small data-tick-count="${h(g.id)}">${g.items.filter(x => v[`t:${x.id}`] === '1').length} of ${g.items.length}</small>`;
 const list = g => `<ul class="ck-list">${g.items.map(g.info ? info : row).join('')}</ul>`;
 const open = g => `<section class="ck-group${g.info ? ' ck-infogroup' : ''}" id="ck-${h(g.id)}" data-tick-group="${h(g.id)}"${g.info ? '' : ' data-tick-main'}><h2>${h(g.title)}${count(g)}</h2>${list(g)}</section>`;
 const folded = g => `<details class="ck-group ck-fold" id="ck-${h(g.id)}" data-tick-group="${h(g.id)}"><summary><h2>${h(g.title)}${count(g)}</h2></summary>${list(g)}</details>`;
 const main = CHECK.filter(g => !g.past && !g.fold), more = CHECK.filter(g => !g.past && g.fold), past = CHECK.filter(g => g.past);
 return `<section class="ck-page">
${pageHead('check', {title: 'To-do list', sub: 'What to do next, what is measured, and where to buy. Tick when done: the whole family sees it.'})}
<div class="ck-sum"><div class="ck-bar" aria-hidden="true"><i data-tick-bar style="width:${Math.round(done / all.length * 100)}%"></i></div><p><b data-tick-count>${done} of ${all.length}</b> done <span class="ck-status" data-tick-status role="status">${ro ? 'View only' : ''}</span></p></div>
<nav class="ck-jump" aria-label="Parts of this page">${[...main, ...more].map(g => `<a href="#ck-${h(g.id)}"><b>${h(g.time)}</b></a>`).join('')}</nav>
${main.map(open).join('')}
${more.map(folded).join('')}
<details class="ck-group ck-fold ck-past" id="ck-keys-day"><summary><h2>Keys day, Thu 3 Dec (done) <small>${past.flatMap(g => g.items).filter(x => v[`t:${x.id}`] === '1').length} of ${past.flatMap(g => g.items).length} ticked</small></h2></summary>
${past.map(g => `<section class="ck-sub" id="ck-${h(g.id)}" data-tick-group="${h(g.id)}"><h3><span class="ck-time">${h(g.time)}</span>${h(g.title)}${count(g)}</h3>${list(g)}</section>`).join('')}
</details>
<details class="ck-group ck-fold" id="ck-room-sizes"><summary><h2>Room sizes (sq ft)</h2></summary>${roomSizesTable('check-room-sizes')}</details>
<p class="ck-links"><a class="button secondary" href="/schedule">Calendar</a><a class="button secondary" href="/plan">Floor plan</a><a class="button secondary" href="/buy">To-buy list</a></p>
</section>`;
}
