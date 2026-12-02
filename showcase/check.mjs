// 3 Dec checklist (/check): keys day, grouped by time of day, big tick rows. Ticks are shared (t:<id>, public/ticks.js).
import {CHECK} from './buy-plan.mjs';
import {pageHead} from './ui.mjs';
const h = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));

export function checkPage(v = {}, ro = false) {
 const all = CHECK.flatMap(g => g.items), done = all.filter(x => v[`t:${x.id}`] === '1').length;
 const row = x => {const on = v[`t:${x.id}`] === '1'; return `<li class="ck-row${on ? ' is-done' : ''}"><label><input type="checkbox" data-tick="t:${h(x.id)}"${on ? ' checked' : ''}${ro ? ' disabled' : ''}><span class="ck-box" aria-hidden="true"></span><span class="ck-text"><b>${h(x.t)}</b>${x.n ? `<small>${h(x.n)}</small>` : ''}</span></label></li>`;};
 return `<section class="ck-page">
${pageHead('check', {title: '3 Dec checklist', sub: 'Keys day, Thu 3 Dec. Tick each item when done: ticks show for the whole family.'})}
<div class="ck-sum"><div class="ck-bar" aria-hidden="true"><i data-tick-bar style="width:${Math.round(done / all.length * 100)}%"></i></div><p><b data-tick-count>${done} of ${all.length}</b> done <span class="ck-status" data-tick-status role="status">${ro ? 'View only' : ''}</span></p></div>
<nav class="ck-jump" aria-label="Parts of the day">${CHECK.map(g => `<a href="#ck-${h(g.id)}"><b>${h(g.time)}</b>${h(g.title.split(':')[0])}</a>`).join('')}</nav>
${CHECK.map(g => `<section class="ck-group" id="ck-${h(g.id)}" data-tick-group="${h(g.id)}"><h2><span class="ck-time">${h(g.time)}</span>${h(g.title)} <small data-tick-count="${h(g.id)}">${g.items.filter(x => v[`t:${x.id}`] === '1').length} of ${g.items.length}</small></h2><ul class="ck-list">${g.items.map(row).join('')}</ul></section>`).join('')}
<section class="ck-after"><h2>After tonight</h2><p>Send the measurements and photos in the chat with Claude: the site, the floor plan and the to-buy list get updated from them. Then tell I-Niche the results and the remaining choices by Fri 4 Dec.</p><p class="ck-links"><a class="button secondary" href="/plan">Floor plan</a><a class="button secondary" href="/buy#buy-todo">To-dos</a><a class="button secondary" href="/schedule">Calendar</a></p></section>
</section>`;
}
