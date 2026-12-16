// 2 Dec night: UX audit fixes — page colours and headers, keys-day checklist, bought items, 3D items.
import test from 'node:test';
import assert from 'node:assert/strict';
import content from '../../lacasa.json' with {type: 'json'};
import samples from '../../lacasa.sample.json' with {type: 'json'};
import {renderPage} from '../../showcase/render.mjs';
import {visitorState} from '../../showcase/server.mjs';
import {BUY, CHECK, buyKeys, validBuyValue, choiceOf, buyTotals, nowUntil, autoPay} from '../../showcase/buy-plan.mjs';
import {PLAN, planState} from '../../showcase/plan-data.mjs';
import {homePage} from '../../showcase/home.mjs';
import {SECTIONS} from '../../showcase/ui.mjs';

const items = BUY.rooms.flatMap(r => r.items), item = id => items.find(i => i.id === id);
const page = (path, visit = {}) => renderPage({...visitorState(content, samples, {code: 'KY', name: 'KY'}, [], [], false), visit}, 'https://lacasa.test' + path).html;

test('bought items keep the bought option even when an older pick is saved', () => {
 // Live 2 Dec: the family had saved LG washer (2) and Toshiba fridge (2) before the Panasonic ones were bought.
 assert.equal(choiceOf(item('washer'), {'b:washer:pick': '2'}).pick, item('washer').pick0);
 assert.equal(choiceOf(item('fridge'), {'b:fridge:pick': '2'}).opt.model, 'NR-BX471HWKS');
 const html = page('/buy', {'b:fridge:pick': '2', 'b:washer:pick': '2'});
 assert.match(html, /id="it-fridge"[^>]*data-pick="4"/);
 assert.match(html, /id="it-washer"[^>]*data-pick="1"/);
 // Audio House bill S$2,010 for both is split between the two cards.
 const w = choiceOf(item('washer')).opt.price, f = choiceOf(item('fridge')).opt.price;
 assert.ok(Math.abs(w + f - 2010) < 0.01);
 const t = buyTotals();
 assert.ok(t.left > 0 && t.bought > 0 && t.boughtN === items.filter(i => (i.ordered || i.paid) && !i.merged).length);
});

test('to-do list (/check): shared ticks, K\'s lists first, info rows without boxes, keys day folded', () => {
 const ids = CHECK.flatMap(g => g.items.map(x => x.id));
 assert.equal(new Set(ids).size, ids.length, 'ids are unique');
 const keys = buyKeys();
 for (const id of ids) {assert.ok(keys.has('t:' + id), id); assert.ok(validBuyValue(keys.get('t:' + id), '1'));}
 const html = page('/check', {'t:c-f-paint': '1', 't:c-tiles': '1', 't:h-fit': '1'});
 assert.match(html, /<h1>To-do list<\/h1>/);
 assert.match(html, /data-tick="t:c-f-paint" checked/);
 assert.match(html, /data-tick="t:c-tiles" checked/);
 assert.ok(html.indexOf('id="ck-next"') < html.indexOf('id="ck-handover"') && html.indexOf('id="ck-handover"') < html.indexOf('id="ck-keys-day"'), 'next two weeks, then the punch list, then the old lists');
 assert.doesNotMatch(html.match(/id="ck-measured"[\s\S]*?<\/section>/)[0], /data-tick=/, 'measurements have no tick box');
 assert.match(html, /<details class="ck-group ck-fold ck-past" id="ck-keys-day">/);
 assert.match(html, /<b data-tick-count>1 of \d+<\/b>/);
 assert.match(html, /src="\/ticks\.js\?v=/);
 for (const g of CHECK) assert.match(html, new RegExp(`id="ck-${g.id}"`));
 assert.doesNotMatch(html.replace(/<[^>]+>/g, ' '), /\byou\b|\byour\b/i);
 // No toilet socket (K, 2 Dec): the checklist never asks for one.
 assert.doesNotMatch(JSON.stringify(CHECK), /socket behind each toilet|washlet/i);
});

test('every page has its colour header, and the nav reaches every page', () => {
 for (const [path, key] of [['/buy', 'buy'], ['/plan', 'plan'], ['/pay', 'pay'], ['/schedule', 'schedule'], ['/progress', 'progress'], ['/bathrooms', 'bath'], ['/docs', 'docs'], ['/research', 'research'], ['/look', 'look'], ['/check', 'check']]) {
  const html = page(path);
  assert.match(html, new RegExp(`<body class="sec-${key}">`), path);
  assert.match(html, new RegExp(`<header class="ph sec-${key}">`), path);
 }
 const home = page('/');
 for (const s of SECTIONS) assert.ok(home.includes(`href="${s.href}"`), s.href);
 assert.match(home, /class="tab sec-home is-on" aria-current="page"/);
});

test('home: where the move stands, to-do list button, older to-dos tick in place', () => {
 const html = homePage({}, '2026-12-02');
 assert.match(html, /<h1>Keys tomorrow<\/h1>/);
 assert.match(html, /class="is-now" aria-current="step"><i aria-hidden="true"><\/i><b>Keys<\/b>/);
 assert.match(html, /href="\/check">[\s\S]*?Open the to-do list/);
 assert.match(html, /<details class="hq-older">[\s\S]*?data-tick="t:quote2"/);
 assert.doesNotMatch(html, /TV wall/, 'the TV feature wall was dropped on 2 Dec');
 const after = homePage({}, '2026-12-10');
 assert.match(after, /<h1>Move in in 20 days<\/h1>/);
 assert.match(after, /Open the to-do list/);
});

test('money plan: "now" means overdue or due within a week, never a past deadline', () => {
 assert.equal(nowUntil('2026-12-02'), '2026-12-08');
 assert.equal(autoPay({date: '2026-11-30'}, 'before'), 'now');
 const html = page('/buy');
 assert.doesNotMatch(html, /Pay by 30 Nov|By 30 Nov/);
 assert.match(html, /Due this week/);
});

test('floor plan + 3D: bought items have one real size; storeroom racks and the Steigen rack are drawn', () => {
 const it = id => PLAN.items.find(i => i.id === id);
 assert.deepEqual(it('living-tv').sizes.map(s => [s.w, s.h]), [[1677, 965]]);
 assert.deepEqual(it('kitchen-fridge').sizes.map(s => [s.w, s.d, s.h]), [[686, 695, 1790]]);
 assert.deepEqual(it('yard-washer').sizes.map(s => [s.w, s.d, s.h]), [[596, 585, 845]]);
 assert.deepEqual(it('robot-dock').sizes.map(s => [s.w, s.d, s.h]), [[340, 457, 590]]);
 assert.equal(it('hs-racks').room, 'hs');
 assert.equal(it('yard-steigen').kind, 'dryrack');
 // An old saved size (the 77" C6 the family had on the plan) can't show any more.
 const tv = planState({'p:i:living-tv': '12360,3400,90,2'}).items.find(i => i.id === 'living-tv');
 assert.equal(tv.sizes[tv.s].w, 1677);
});
