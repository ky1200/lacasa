// Home page (24 Nov): days to keys, today's plan, four page cards, next to-dos, shortcuts. The older room-by-room voting pages live at /earlier.
import {DOCS} from './docs.mjs';
import {BUY, buyTotals, CHECK} from './buy-plan.mjs';
import {section, ico, iconOf} from './ui.mjs';
import {progressSummary} from './progress.mjs';
import {RESEARCH} from './research.mjs';
import {dayLabel, sgToday} from './buy.mjs';
import {PLAN} from './plan-data.mjs';
import {palette} from './look.mjs';
import {payList, payOrders, payLeft} from './pay.mjs';
import {schList, entriesOn, daysOf, PARTIES} from './schedule.mjs';
const h = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const sgd = n => 'S$' + Math.round(n).toLocaleString('en-SG');
const money = e => (e.cur === 'MYR' ? 'RM' : 'S$') + Number(e.amt).toLocaleString('en-SG', Number.isInteger(Number(e.amt)) ? {} : {minimumFractionDigits: 2, maximumFractionDigits: 2});
const KEYS = '2026-12-03', MOVE_IN = 'January 2027';
const daysBetween = (a, b) => Math.round((Date.parse(b + 'T00:00:00Z') - Date.parse(a + 'T00:00:00Z')) / 864e5);

const addDays = (d, n) => new Date(Date.parse(d + 'T00:00:00Z') + n * 864e5).toISOString().slice(0, 10);

// Where the whole move stands, as five steps. The first step not finished is the current one.
export const MILESTONES = [
 {t: 'Bought', d: 'Done', to: '2026-11-30'},
 {t: 'Keys', d: 'Thu 3 Dec', to: '2026-12-03'},
 {t: 'Reno', d: '4–31 Dec', to: '2026-12-31'},
 {t: 'Furniture', d: 'Dec–Jan', to: '2027-01-20'},
 {t: 'Move in', d: 'January', to: '2027-01-31'},
];
// Short names for the "Choose with John" to-dos, so the grouped step lists only what is really left.
const CHOICE_NAMES = {'kitchen-door': 'kitchen door', 'pick-tiles': 'tiles + grout', 'pick-bath-door': 'bathroom door', 'pick-glass': 'shower glass', 'pick-paint': 'paint', 'pick-vinyl': 'vinyl', 'pick-lights': 'lights'};

export function homePage(v = {}, today = sgToday(), {isOwner = false, audit = false, ro = false} = {}) {
 const t = buyTotals(BUY, v);
 const todo = BUY.todo ?? [], open = todo.filter(x => v[`t:${x.id}`] !== '1');
 const days = daysBetween(today, KEYS);
 const W = Math.round(PLAN.imgW * PLAN.mmPerPx), H = Math.round(PLAN.imgH * PLAN.mmPerPx);
 // Small to-scale preview: room boxes tinted by whose room it is, over the contractor's plan.
 const tint = {ky: '#b37509', ks: '#c2405a', kx: '#9b3c7d', living: '#b4532a', dining: '#6f7d1e', kitchen: '#13817a', yard: '#13817a', 'common-bath': '#1b8fb0', 'master-bath': '#6a4fb3'};
 const preview = `<svg class="hq-plan-svg" viewBox="300 1100 ${W - 600} ${H - 1500}" aria-hidden="true" focusable="false"><image href="${h(PLAN.img)}" width="${W}" height="${H}" class="hq-plan-img"/>${PLAN.rooms.flatMap(r => tint[r.id] ? r.boxes.map(b => `<rect x="${b[0]}" y="${b[1]}" width="${b[2]}" height="${b[3]}" fill="${tint[r.id]}" fill-opacity=".16"/>`) : []).join('')}${PLAN.items.filter(i => i.kind === 'bed').map(i => {const s = i.sizes[0], w = i.r % 180 ? s.d : s.w, d = i.r % 180 ? s.w : s.d; return `<rect x="${i.x - w / 2}" y="${i.y - d / 2}" width="${w}" height="${d}" rx="60" fill="#fff" stroke="${tint[i.room]}" stroke-width="60"/>`;}).join('')}</svg>`;
 const pays = payList(v), nextPay = pays.filter(e => e.status === 'due' && e.date && e.date >= today).sort((a, b) => a.date < b.date ? -1 : 1)[0];
 // Today + the next busy day, with times, from the calendar.
 const sch = schList(v), party = Object.fromEntries(PARTIES.map(p => [p.id, p]));
 const busy = [...new Set(sch.flatMap(daysOf))].filter(d => d > today).sort();
 const label = d => d === today ? 'Today' : d === addDays(today, 1) ? 'Tomorrow' : 'Next';
 const dayBox = d => {const ev = entriesOn(sch, d); return `<div class="hq-dayb"><h2><span>${label(d)}</span> ${h(dayLabel(d))}</h2>${ev.length ? `<ol>${ev.map(({e, i, n}) => `<li style="--pc:${party[e.who].c}"><span class="hq-t">${e.time ? h(e.time) : n > 1 ? `Day ${i + 1}/${n}` : 'All day'}</span><span>${h(e.t)}</span></li>`).join('')}</ol>` : '<p class="hq-free">Nothing on the calendar.</p>'}</div>`;};
 // An empty today is left out when something is coming up, so the next busy day leads.
 const dayDays = [entriesOn(sch, today).length || !busy[0] ? today : null, busy[0]].filter(Boolean);
 // Keys day: the checklist is the main button until the end of 3 Dec.
 const ckAll = CHECK.flatMap(g => g.items), ckDone = ckAll.filter(x => v[`t:${x.id}`] === '1').length, keysDay = today <= KEYS;
 const dayBtns = `${keysDay ? `<a class="hq-btn hq-btn-check" href="/check">${ico('check')}<span>Open the 3 Dec checklist <small>${ckDone} of ${ckAll.length} done</small></span></a>` : ''}<a class="hq-btn${keysDay ? ' hq-btn-quiet' : ''}" href="/schedule">${ico('schedule')}<span>Open the calendar</span></a>`;
 // Next steps: to-dos from today on (not ticked), soonest first. John's choices are one grouped line.
 const choose = open.filter(x => CHOICE_NAMES[x.id] && x.date && x.date >= today);
 const fam = sch.filter(e => e.who === 'family' && !/^All choices/.test(e.t) && e.date && (e.end || e.date) >= today).map(e => ({id: 'sch-' + e.id, date: e.date < today ? today : e.date, t: e.t, href: '/schedule'}));
 const steps = [...open.filter(x => x.date && x.date >= today && !choose.includes(x) && x.id !== 'pick-tvwall'), ...fam,
  ...(choose.length ? [{id: 'choose', date: choose.map(x => x.date).sort()[0], t: `Give John the last ${choose.length === 1 ? 'choice' : `${choose.length} choices`}: ${choose.map(x => CHOICE_NAMES[x.id]).join(', ')}`, href: '/buy#buy-todo'}] : [])]
  .sort((a, b) => a.date.localeCompare(b.date)).slice(0, 6);
 const older = open.filter(x => (!x.date || x.date < today) && x.id !== 'pick-tvwall');
 const go = x => x.href ? (x.href.startsWith('#') ? '/buy' + x.href : x.href) : `/buy#buy-todo`;
 // Where the move stands.
 const cur = MILESTONES.findIndex(m => today <= m.to);
 const hero = days > 1 ? `Keys in ${days} days` : days === 1 ? 'Keys tomorrow' : days === 0 ? 'Keys today' : today <= '2026-12-31' ? 'Renovation month' : 'Move-in month';
 const track = `<ol class="hq-track" aria-label="Where the move stands">${MILESTONES.map((m, i) => `<li class="${i < cur ? 'is-done' : i === cur ? 'is-now' : ''}"${i === cur ? ' aria-current="step"' : ''}><i aria-hidden="true"></i><b>${h(m.t)}</b><small>${i < cur ? 'Done' : h(m.d)}</small></li>`).join('')}</ol>`;
 // Page tiles: one colour per page (ui.mjs), a live figure and what the page is for.
 const prog = progressSummary(v, today), nextBusy = busy[0] ? entriesOn(sch, busy[0])[0] : null;
 const tile = (key, figure, line, extra = '') => {const x = section(key); return `<a class="hq-tile sec-${key}" href="${x.href}"><span class="hq-tile-top">${ico(iconOf(key))}<b>${h(x.name)}</b></span>${extra}${figure ? `<strong>${figure}</strong>` : ''}<span class="hq-tile-line">${line}</span></a>`;};
 const left = payLeft(payOrders(pays));
 return `<article class="hq">
<header class="hq-hero">
 <h1>${h(hero)}</h1>
 <p class="hq-kicker">La Casa · move in by ${MOVE_IN}</p>
 ${track}
</header>
<section class="hq-days" aria-label="Today and next">${dayDays.map(dayBox).join('')}<div class="hq-day-btns">${dayBtns}</div></section>
<section class="hq-next" aria-labelledby="hq-next-title"><h2 id="hq-next-title">Next steps</h2>
 ${steps.length ? `<ol class="hq-steps">${steps.map(x => `<li><a href="${h(go(x))}"><span class="hq-when">${h(dayLabel(x.date))}</span><b>${h(x.t)}</b><span class="hq-arrow" aria-hidden="true">›</span></a></li>`).join('')}</ol>` : '<p class="muted">No dated steps.</p>'}
 ${older.length ? `<details class="hq-older"><summary><b>${older.length} older ${older.length === 1 ? 'to-do' : 'to-dos'}</b> Done already? Tick to clear <span class="hq-older-status" data-tick-status role="status"></span></summary><ul>${older.map(x => `<li><label><input type="checkbox" data-tick="t:${h(x.id)}"${ro ? ' disabled' : ''}><span><b>${h(x.t)}</b>${x.date ? `<small>Was due ${h(dayLabel(x.date))}</small>` : '<small>No date</small>'}</span></label></li>`).join('')}</ul></details>` : ''}
</section>
<nav class="hq-pages" aria-label="Pages">
 <a class="hq-tile hq-tile-plan sec-plan" href="/plan"><span class="hq-tile-top">${ico('plan')}<b>Floor plan + 3D</b></span>${preview}<span class="hq-tile-line">The layout to scale, with everything bought so far. Tap <b>3D view</b> to walk through.</span></a>
 ${tile('schedule', nextBusy ? h(dayLabel(busy[0])) : 'Nothing booked', nextBusy ? h(nextBusy.e.t) : 'Add a visit or delivery')}
 ${tile('pay', sgd(left), `left to pay${nextPay ? ` · next ${h(money(nextPay))} ${h(dayLabel(nextPay.date))}` : ''}`)}
 ${tile('buy', sgd(t.left), `left to buy (${t.leftN} items) · ${t.boughtN} bought`)}
 ${tile('progress', `${prog.done} of ${prog.total}`, 'steps done', `<span class="hq-bar" aria-hidden="true"><i style="width:${prog.pct}%"></i></span>`)}
 ${tile('bath', 'Gunmetal', 'RIGEL toilets after measuring; showers + taps from Heritage')}
 ${tile('docs', `${DOCS.reduce((n, g) => n + g.items.length, 0)} files`, 'Receipts, orders, quotes, renovation rules')}
 ${tile('research', `${RESEARCH.length} topics`, 'Options compared, picks first')}
 ${tile('look', '', 'Colours, floor, sofa, curtains', palette(v))}
</nav>
<p class="hq-foot"><a class="text-link" href="/earlier">Archive</a>${isOwner || audit ? '' : ' · <a class="text-link" href="/owner">Owner sign-in</a>'}</p>
</article>`;
}
