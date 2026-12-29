import {pageHead} from './ui.mjs';
// /progress: where the move stands, for the whole family.
// Steps tick from the shared to-do list (t:<id> keys, same as /buy) or are fixed as done.
// Family updates are a short feed in visit_notes key "prog:log" (POST /api/progress/update, /api/progress/remove).
import {BUY} from './buy-plan.mjs';
import {sgToday, dayLabel} from './buy.mjs';

const h = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
export const PROG_KEY = 'prog:log';
export const PROG_WHO = ['KY', 'KX', 'KS', 'Mum'];
export const MOVE_IN_LABEL = 'Wed 30 Dec 2026';

// done: true = already finished. todo = ticks with that /buy to-do. date without todo = finished once the date passes.
export const STAGES = [
 {id: 'flat', n: 'Buying the flat', steps: [
  {t: 'Offer, loan and option to purchase', done: true},
  {t: 'Bank and lawyer visit (25 Nov)', done: true},
  {t: 'Collect the keys', date: '2026-12-03', todo: 'keys'}]},
 {id: 'reno', n: 'Renovation (I-Niche)', steps: [
  {t: 'Amendment list sent to John (before signing)', date: '2026-11-27', todo: 'quote2'},
  {t: 'Reno form + S$1,000 deposit at management (paid 25 Nov, receipt 9071)', date: '2026-11-26', todo: 'reno-form'},
  {t: 'Sign the final quote, pay 10% (3 Dec evening)', date: '2026-12-03', todo: 'sign'},
  {t: 'Site check on 3 Dec, results to I-Niche', date: '2026-12-04', todo: 'tell-iniche'},
  {t: 'Hacking (4, 7, 8 Dec)', date: '2026-12-08', auto: true},
  {t: 'Review John’s extra charges before paying the balance', date: '2026-12-22', todo: 'iniche-extras'},
  {t: 'Bathroom fittings fitted (Tue 15 Dec)', date: '2026-12-15', todo: 'h-fit'},
  {t: 'Window rubber seals done + paid (Mr Yap, 15 Dec)', date: '2026-12-15', done: true},
  {t: 'Plumber 2nd visit: master shower set + common bidet seat', todo: 'plumber-2nd'},
  {t: 'Vinyl + painting (Wed 16 Dec)', date: '2026-12-16', auto: true},
  {t: 'Kitchen glass door', date: '2026-12-17', todo: 'h-kdoor'},
  {t: 'Shower screen + common bathroom glass panel', todo: 'h-glass'},
  {t: 'New bedroom door(s), veneer varnish', todo: 'h-doors'},
  {t: 'Common bathroom ventilation fan + grill', date: '2026-12-17', todo: 'h-vent'},
  {t: 'Cleaning + acid wash before handover', date: '2026-12-19', todo: 'h-clean'},
  {t: 'Electrician final visit (Thu 17 Dec)', date: '2026-12-17', auto: true},
  {t: 'John’s door frames + whole-house clean Sat 19 Dec; grout touch-ups Mon 21 Dec; final handover + payment Tue 22 Dec, defects checked', date: '2026-12-22'}]},
 {id: 'choose', n: 'Choices for John (by 4 Dec)', steps: [
  {t: 'Kitchen glass sliding door', date: '2026-12-04', todo: 'kitchen-door'},
  {t: 'Common bathroom half-wall tiles + grout colour', date: '2026-12-04', todo: 'pick-tiles'},
  {t: 'Common bathroom door design', date: '2026-12-04', todo: 'pick-bath-door'},
  {t: 'Shower glass + frosted film', date: '2026-12-04', todo: 'pick-glass'},
  {t: 'Paint colours', date: '2026-12-04', todo: 'pick-paint'},
  {t: 'Bedroom vinyl colour, skirting, thresholds', date: '2026-12-04', todo: 'pick-vinyl'},
  {t: 'TV feature wall: none (decided 2 Dec)', date: '2026-12-04', todo: 'pick-tvwall'},
  {t: 'Living room lights + bathroom fan model', date: '2026-12-04', todo: 'pick-lights'}]},
 {id: 'bath', n: 'Bathrooms', steps: [
  {t: 'See and price fittings at RIGEL, COURTS and Heritage (25 Nov; gunmetal chosen)', done: true},
  {t: 'Heritage written quote: showers, basin mixers, bidet sprays', date: '2026-12-04', todo: 'bath-quote'},
  {t: 'Sanitary fittings bought at Heritage (6 Dec, S$4,340, pay on delivery)', date: '2026-12-06', todo: 'sanitary'},
  {t: 'Correct toilets delivered 14 Dec: 2 × RIGEL WO9030F (wrong model swapped)', date: '2026-12-14', done: true},
  {t: 'Check both toilets for cracks, then John fits them (Tue 15 Dec)', date: '2026-12-15', todo: 'heritage-check'},
  {t: 'Buy switches and sockets', date: '2026-12-05', todo: 'switches'},
  {t: 'Master bathroom mirror: KX to buy, then John or we fit it', todo: 'master-mirror-kx'}]},
 {id: 'furniture', n: 'Furniture', steps: [
  {t: 'Dunlopillo beds ordered (deposit paid)', done: true},
  {t: 'V Haus sofa, dining set, KX wardrobe ordered', done: true},
  {t: 'Curtains (living + KY) + 3 queen bedsheets: paid by Mum 13 Dec, RM1,680', date: '2026-12-13', done: true},
  {t: 'V Haus sofa paid in full 14 Dec, RM3,200 (wardrobe + dining set balance RM7,188.62 left)', date: '2026-12-14', done: true},
  {t: 'V Haus order 03460 fully paid 17 Dec (RM7,188.62, Mum); all 3 pieces delivered Tue 22 Dec', date: '2026-12-17', done: true},
  {t: 'IKEA small items bought 22 Dec (rack, toilet brushes, ladle, towels, plate holders): S$43.10, paid by Mum', date: '2026-12-22', done: true},
  {t: 'AEON (KL) home supplies bought 23 Dec (ironing board, cleaners, toilet paper): RM323.05, paid by Mum', date: '2026-12-23', done: true},
  {t: 'Philips DST6120/20 iron bought at AEON, RM299: RM500 voucher used, the rest paid by Mum (amount to confirm)', date: '2026-12-23', todo: 'iron-receipt'},
  {t: 'Sofa model and delivery date from V Haus', todo: 'vhaus-visit'},
  {t: 'KS keeps the old wardrobe (decided)', date: '2026-12-05', todo: 'ks-wardrobe-pick'},
  {t: 'KS wardrobe handles bought 14 Dec: 6 matt black AVIO A362, RM30 cash (Ginmit, JB)', date: '2026-12-14', done: true},
  {t: 'V Haus measures the KX wardrobe', date: '2026-12-08', todo: 'vhaus-wardrobe'},
  {t: 'Pay the Dunlopillo balance', date: '2026-12-19', todo: 'dunlopillo-pay'},
  {t: 'Beds delivered', date: '2026-12-22', todo: 'beds'}]},
 {id: 'appliances', n: 'Appliances', steps: [
  {t: 'Robot (Dreame X50 Ultra) + drying rack (Steigen Halo Mini): bought 2 Dec', date: '2026-12-02', todo: 'black-friday'},
  {t: 'TV LG 75" QNED86, washer Panasonic 12 kg, fridge Panasonic 416 L: bought 2 Dec at Audio House', date: '2026-12-02', todo: 'tv-decide'},
  {t: 'Dreame R10 stick vacuum (COURTS, S$239) and Dreame N20 fabric spot cleaner (Shopee, S$344) delivered (K, 27 Dec); serials to add', date: '2026-12-27', todo: 'r10-arrive'},
  {t: 'Dreame X50 Ultra dock installed in the yard, robot running (K, 24 Dec)', date: '2026-12-23', done: true},
  {t: 'Apple TV 4K bought 22 Dec (Apple online), S$399, paid by KY; arrives 15–22 Jan', date: '2026-12-22', done: true},
  {t: 'UGREEN chargers ordered on TikTok Shop for KY, KS + living, with a free gift: S$171.40 (KS S$80, KY S$91.40); first 3 arrive 30 Dec', date: '2026-12-29', todo: 'ugreen-arrive'},
  {t: 'Apple TV 4K arrives', date: '2027-01-15', todo: 'apple-tv-arrive'},
  {t: 'Aircon installed 11–14 Dec: Daikin System 3, all 3 cold (serials on Documents)', date: '2026-12-14', done: true},
  {t: 'Aircon paid 15 Dec: S$4,600 by bank transfer', date: '2026-12-15', done: true},
  {t: 'Gas water heater installed 15 Dec (Rinnai, by CRC): hot water + no gas leak OK, S$654 paid', date: '2026-12-15', done: true},
  {t: 'Daikin warranty registered 28 Dec (general to 13 Dec 2027, compressor to 2031)', date: '2026-12-28', todo: 'aircon-warranty'},
  {t: 'Pair the aircons in the Daikin app (after Wi-Fi)', date: '2026-12-16', todo: 'aircon-app'}]},
 {id: 'movein', n: 'Moving in', steps: [
  {t: 'Electricity and water on', date: '2026-12-05', todo: 'sp'},
  {t: 'Fibre broadband: sign up at COURTS (free eGift card), install before move-in', todo: 'fibre'},
  {t: 'Move in', date: '2026-12-30'}]},
];

export function stepState(s, v = {}, today = sgToday()) {
 if (s.done) return 'done';
 if (s.todo) {if (v[`t:${s.todo}`] === '1') return 'done';}
 else if (s.auto && s.date && s.date < today) return 'done';
 if (!s.date) return 'tbc';
 if (s.date < today) return 'late';
 if (s.date === today) return 'now';
 return 'next';
}
export function progressSummary(v = {}, today = sgToday()) {
 const all = STAGES.flatMap(g => g.steps.map(s => ({...s, stage: g.n, st: stepState(s, v, today)})));
 const done = all.filter(s => s.st === 'done').length;
 const open = all.filter(s => s.st !== 'done' && s.date).sort((a, b) => a.date < b.date ? -1 : 1);
 const seen = new Set(), upcoming = open.filter(s => {const k = s.todo ?? s.t; if (seen.has(k)) return false; seen.add(k); return true;});
 return {all, done, total: all.length, pct: Math.round(done / all.length * 100), upcoming};
}

export function validUpdate(o) {
 return !!o && typeof o === 'object' && PROG_WHO.includes(o.w) && typeof o.t === 'string' && o.t.trim().length >= 2 && o.t.length <= 280;
}
export function progLog(v = {}) {
 try {const a = JSON.parse(v[PROG_KEY] || '[]'); return Array.isArray(a) ? a.filter(x => x && typeof x.id === 'string' && validUpdate(x) && typeof x.at === 'string') : [];}
 catch {return [];}
}
export function addUpdate(list, o, now = new Date()) {
 const at = new Date(now.getTime() + 8 * 3600e3).toISOString().slice(0, 16).replace('T', ' ');
 const id = now.getTime().toString(36) + Math.random().toString(36).slice(2, 6);
 return [{id, at, w: o.w, t: o.t.trim().replace(/\s+/g, ' ')}, ...list].slice(0, 200);
}
const when = at => {const [d, t] = at.split(' '); const [hh, mm] = t.split(':').map(Number); return `${dayLabel(d)}, ${hh % 12 || 12}:${String(mm).padStart(2, '0')}${hh < 12 ? 'am' : 'pm'}`;};

const MARK = {done: '✓', late: '!', now: '●', next: '', tbc: ''};
const LABEL = {done: 'Done', late: 'Overdue', now: 'Today', next: '', tbc: ''};

export function progressPage(v = {}, ro = false, today = sgToday()) {
 const sum = progressSummary(v, today), log = progLog(v);
 const late = sum.upcoming.filter(s => s.st === 'late'), soon = sum.upcoming.filter(s => s.st !== 'late').slice(0, 4);
 const stepRow = s => {
  const st = stepState(s, v, today), can = !ro && s.todo;
  const meta = [s.date ? dayLabel(s.date) : s.tbc ? s.tbc : '', LABEL[st]].filter(Boolean).join(' · ');
  const body = `<span class="pg-dot" aria-hidden="true">${MARK[st]}</span><span class="pg-step-text"><b>${h(s.t)}</b>${meta ? `<small>${h(meta)}</small>` : ''}</span>`;
  return `<li class="pg-step is-${st}" data-step${s.todo ? ` data-todo-id="${h(s.todo)}"` : ''}>${can ? `<button type="button" class="pg-tick" aria-pressed="${st === 'done'}" aria-label="${st === 'done' ? 'Mark not done' : 'Mark done'}: ${h(s.t)}">${body}</button>` : `<div class="pg-tick is-static">${body}</div>`}</li>`;
 };
 const stage = g => {
  const d = g.steps.filter(s => stepState(s, v, today) === 'done').length, all = d === g.steps.length;
  const first = !all && STAGES.find(x => x.steps.some(st => stepState(st, v, today) !== 'done')) === g;
  return `<details class="pg-stage${all ? ' is-complete' : ''}"${first ? ' open' : ''}><summary><span><b>${h(g.n)}</b><small>${d} of ${g.steps.length} done</small></span><span class="pg-mini" aria-hidden="true"><i style="width:${Math.round(d / g.steps.length * 100)}%"></i></span></summary><ol class="pg-steps">${g.steps.map(stepRow).join('')}</ol></details>`;
 };
 const item = s => `<li><span class="buy-chip${s.st === 'late' ? ' is-late' : ''}">${h(dayLabel(s.date))}</span><span>${h(s.t)}</span></li>`;
 return `<section class="pg-page" data-progress-page${ro ? ' data-ro' : ''}>
${pageHead('progress',{title:'Progress',sub:`Every step from the keys to moving in (${h(MOVE_IN_LABEL)}).`})}<header class="pg-head">
<div class="pg-bar" role="img" aria-label="${sum.done} of ${sum.total} steps done"><i style="width:${sum.pct}%"></i></div>
<p class="pg-count"><b data-pg-done>${sum.done}</b> of ${sum.total} steps done · <span data-pg-pct>${sum.pct}</span>%</p></header>
<section class="pg-next" aria-labelledby="pg-next-h"><h2 id="pg-next-h">What's next</h2>
${late.length ? `<p class="pg-late-h">Past their date, not ticked: done already? Tick them under All steps</p><ol class="pg-list">${late.map(item).join('')}</ol>` : ''}
<ol class="pg-list">${soon.map(item).join('') || '<li>Nothing dated is left.</li>'}</ol></section>
<section class="pg-stages" aria-labelledby="pg-stages-h"><h2 id="pg-stages-h">All steps</h2><p class="muted">Tap a step to tick it; ticks are shared with the to-dos on To-buy.</p>${STAGES.map(stage).join('')}</section>
<section class="pg-feed" aria-labelledby="pg-feed-h"><h2 id="pg-feed-h">Latest updates</h2>
${ro ? '' : `<details class="pg-post"><summary>Post an update for the family</summary><form class="pg-form" data-pg-form><fieldset class="pg-who"><legend>From</legend>${PROG_WHO.map((w, i) => `<label><input type="radio" name="w" value="${w}"${i ? '' : ' checked'}><span>${w}</span></label>`).join('')}</fieldset>
<label class="pg-text">Update <textarea name="t" rows="2" maxlength="280" placeholder="e.g. Deposit paid at management, receipt in the photo album"></textarea></label>
<p class="pg-err" data-pg-err hidden></p><button type="submit" class="button primary">Post update</button></form></details>`}
<ol class="pg-updates" data-pg-updates>${log.length ? log.slice(0, 30).map(u => `<li data-id="${h(u.id)}"><span class="pg-who-chip">${h(u.w)}</span><div><p>${h(u.t)}</p><small>${h(when(u.at))}</small></div>${ro ? '' : `<button type="button" class="pg-del" data-del aria-label="Delete this update">Delete</button>`}</li>`).join('') : '<li class="pg-empty">No updates yet.</li>'}</ol></section>
</section>`;
}

// Home card
export function progressCard(v = {}, today = sgToday()) {
 const sum = progressSummary(v, today), nx = sum.upcoming[0], last = progLog(v)[0];
 return `<a class="hq-progress" href="/progress"><span class="hq-progress-top"><b>Progress</b><span>${sum.done} of ${sum.total} done</span></span><span class="pg-bar" aria-hidden="true"><i style="width:${sum.pct}%"></i></span>${nx ? `<span class="hq-progress-next">Next: ${h(nx.t)} · ${h(dayLabel(nx.date))}</span>` : ''}${last ? `<span class="hq-progress-last">${h(last.w)}: ${h(last.t.length > 70 ? last.t.slice(0, 68) + '…' : last.t)}</span>` : ''}<span class="hq-progress-go">See progress and post an update ›</span></a>`;
}
