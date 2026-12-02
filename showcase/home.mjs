// Home page (24 Nov): days to keys, today's plan, four page cards, next to-dos, shortcuts. The older room-by-room voting pages live at /earlier.
import {cmpTarget} from './compare.mjs';
import {DOCS} from './docs.mjs';
import {BUY, buyTotals} from './buy-plan.mjs';
import {dayLabel, sgToday} from './buy.mjs';
import {PLAN} from './plan-data.mjs';
import {palette} from './look.mjs';
import {payList, payTotals, payOrders, payLeft} from './pay.mjs';
import {schList, entriesOn, daysOf, PARTIES} from './schedule.mjs';
const h = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const sgd = n => 'S$' + Math.round(n).toLocaleString('en-SG');
const KEYS = '2026-12-03', MOVE_IN = 'January 2027';
const daysBetween = (a, b) => Math.round((Date.parse(b + 'T00:00:00Z') - Date.parse(a + 'T00:00:00Z')) / 864e5);

const addDays = (d, n) => new Date(Date.parse(d + 'T00:00:00Z') + n * 864e5).toISOString().slice(0, 10);

export function homePage(v = {}, today = sgToday(), {isOwner = false, audit = false} = {}) {
 const t = buyTotals(BUY, v), items = BUY.rooms.reduce((n, r) => n + r.items.length, 0);
 const todo = BUY.todo ?? [], open = todo.filter(x => v[`t:${x.id}`] !== '1');
 const days = daysBetween(today, KEYS);
 const W = Math.round(PLAN.imgW * PLAN.mmPerPx), H = Math.round(PLAN.imgH * PLAN.mmPerPx);
 // Small to-scale preview: room boxes tinted by whose room it is, over the contractor's plan.
 const tint = {ky: '#b37509', ks: '#c2405a', kx: '#9b3c7d', living: '#b4532a', dining: '#6f7d1e', kitchen: '#13817a', yard: '#13817a', 'common-bath': '#1b8fb0', 'master-bath': '#6a4fb3'};
 const preview = `<svg class="hq-plan-svg" viewBox="300 700 ${W - 600} ${H - 1100}" aria-hidden="true" focusable="false"><image href="${h(PLAN.img)}" width="${W}" height="${H}" class="hq-plan-img"/>${PLAN.rooms.flatMap(r => tint[r.id] ? r.boxes.map(b => `<rect x="${b[0]}" y="${b[1]}" width="${b[2]}" height="${b[3]}" fill="${tint[r.id]}" fill-opacity=".16"/>`) : []).join('')}${PLAN.items.filter(i => i.kind === 'bed').map(i => {const s = i.sizes[0], w = i.r % 180 ? s.d : s.w, d = i.r % 180 ? s.w : s.d; return `<rect x="${i.x - w / 2}" y="${i.y - d / 2}" width="${w}" height="${d}" rx="60" fill="#fff" stroke="${tint[i.room]}" stroke-width="60"/>`;}).join('')}</svg>`;
 const pays = payList(v), pt = payTotals(pays), nextPay = pays.filter(e => e.status === 'due' && e.date).sort((a, b) => a.date < b.date ? -1 : 1)[0];
 // Today + the next busy day, with times, from the calendar.
 const sch = schList(v), party = Object.fromEntries(PARTIES.map(p => [p.id, p]));
 const busy = [...new Set(sch.flatMap(daysOf))].filter(d => d > today).sort();
 const label = d => d === today ? 'Today' : d === addDays(today, 1) ? 'Tomorrow' : 'Next';
 const dayBox = d => {const ev = entriesOn(sch, d); return `<div class="hq-dayb"><h2><span>${label(d)}</span> ${h(dayLabel(d))}</h2>${ev.length ? `<ol>${ev.map(({e, i, n}) => `<li style="--pc:${party[e.who].c}"><span class="hq-t">${e.time ? h(e.time) : n > 1 ? `Day ${i + 1}/${n}` : 'All day'}</span><span>${h(e.t)}</span></li>`).join('')}</ol>` : '<p class="hq-free">Nothing on the calendar.</p>'}</div>`;};
 const dayDays = [today, busy[0]].filter(Boolean);
 // Next steps: to-dos from today on (the ones not ticked), soonest first.
 const choose = open.filter(x => /^(pick-|kitchen-door$)/.test(x.id) && x.date && x.date >= today);
 const fam = sch.filter(e => e.who === 'family' && !/^All choices/.test(e.t) && e.date && (e.end || e.date) >= today).map(e => ({id: 'sch-' + e.id, date: e.date < today ? today : e.date, t: e.t, href: '/schedule'}));
 const steps = [...open.filter(x => x.date && x.date >= today && !choose.includes(x)), ...fam,
  ...(choose.length ? [{id: 'choose', date: choose.map(x => x.date).sort()[0], t: `Give John all choices (${choose.length} left): tiles, doors, glass, paint, vinyl, TV wall, lights`, href: '/buy#buy-todo'}] : [])]
  .sort((a, b) => a.date.localeCompare(b.date)).slice(0, 5);
 const older = open.filter(x => !x.date || x.date < today).length;
 const go = x => x.href ? (x.href.startsWith('#') ? '/buy' + x.href : x.href) : `/buy#buy-todo`;
 return `<article class="hq">
<header class="hq-hero hq-hero-s">
 <p class="hq-kicker">Move-in by ${MOVE_IN} · ${days > 0 ? `<b>${days}</b> ${days === 1 ? 'day' : 'days'} to the keys` : days === 0 ? '<b>Keys today</b>' : 'Keys collected'}</p>
</header>
<section class="hq-days" aria-label="Today and next">${dayDays.map(dayBox).join('')}<a class="hq-daylink" href="/schedule">Open the calendar ›</a></section>
<section class="hq-next" aria-labelledby="hq-next-title"><div class="hq-next-head"><h2 id="hq-next-title">Next steps</h2></div>
 ${steps.length ? `<ol class="hq-steps">${steps.map(x => `<li><a href="${h(go(x))}"><span class="buy-chip">${h(dayLabel(x.date))}</span><b>${h(x.t)}</b><span class="hq-arrow" aria-hidden="true">›</span></a></li>`).join('')}</ol>` : '<p class="muted">No dated steps.</p>'}
 ${older ? `<a class="text-link" href="/buy#buy-todo">${older} older ${older === 1 ? 'to-do' : 'to-dos'} not ticked yet: tick what is done</a>` : ''}</section>
<nav class="hq-grid hq-grid-main" aria-label="Main pages">
 <a class="hq-card hq-plan hq-wide" href="/plan"><small>Floor plan + 3D</small>${preview}<span>Furniture, lights, sockets, Wi-Fi, 3D walk-through</span></a>
 <a class="hq-card hq-cal" href="/schedule"><small>Calendar</small><strong>${busy.length + (sch.some(e => daysOf(e).includes(today)) ? 1 : 0)}</strong><span>busy days ahead · who comes when</span></a>
 <a class="hq-card hq-pay" href="/pay"><small>Payments</small><strong>${sgd(payLeft(payOrders(pays)))}</strong><span>to pay${nextPay ? ` · next ${h(dayLabel(nextPay.date))}` : ''}</span></a>
 <a class="hq-card hq-buy" href="/buy"><small>To-buy list</small><strong class="hq-big">${sgd(t.before)}</strong><span>before move-in · ${items} items</span></a>
 <a class="hq-card hq-look" href="/look"><small>Mood board</small>${palette(v)}</a>
</nav>
<nav class="hq-quick" aria-label="More pages"><a class="hq-progress" href="/progress">Progress</a><a href="/bathrooms">Bathrooms ${sgd(cmpTarget())}</a><a href="/docs">Documents (${DOCS.reduce((n, g) => n + g.items.length, 0)})</a><a href="/buy#buy-measure">3 Dec checklist</a><a href="/docs#rules">Reno rules</a><a href="/research">Research</a></nav>
<p class="hq-foot"><a class="text-link" href="/earlier">Archive</a>${isOwner || audit ? '' : ' · <a class="text-link" href="/owner">Owner sign-in</a>'}</p>
</article>`;
}
