import {pageHead} from './ui.mjs';
// /pay: every payment, deposit and balance in one list the family edits themselves.
// Saved as one JSON list under the visit_notes key "pay:log" (PUT /api/pay/log). Editing happens in public/pay.js.
import {BUY} from './buy-plan.mjs';
import {sgToday, dayLabel} from './buy.mjs';

const h = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
export const PAY_KEY = 'pay:log';
export const PAY_WHO = ['KY', 'KX', 'KS', 'Mum', 'Family'];
export const PAY_HOW = ['Cash', 'Card', 'Bank transfer', 'PayNow', 'GIRO', 'GrabPayLater', 'SPayLater', 'Other'];

// Starting list (24 Nov), used until the family saves their own list.
export const PAY_SEED = [
 {id: 's1', date: '2026-11-22', status: 'paid', to: 'Dunlopillo (ANZ Home Furniture, JB)', what: 'Deposit: 3 beds + 3 mattresses (total RM19,999)', amt: 7999, cur: 'MYR', by: '', how: 'Bank transfer', back: false, note: 'Sales order 155571.'},
 {id: 's2', date: '2026-12-19', status: 'paid', to: 'Dunlopillo (ANZ Home Furniture, JB)', what: 'Full balance (order 155571 now fully paid)', amt: 12000, cur: 'MYR', by: 'KX', how: 'Bank transfer', back: false, note: 'Paid 19 Dec, transfer ref RMT-2616401. Delivery Tue 22 Dec 2–5pm.'},
 {id: 's3', date: '2026-11-22', status: 'paid', to: 'V Haus Living (JB), order 03460', what: '30% deposit: dining set, KX wardrobe, sofa (order then RM14,516.62)', amt: 4355, cur: 'MYR', by: '', how: '', back: false, note: ''},
 {id: 's4', date: '2026-12-17', status: 'paid', to: 'V Haus Living (JB), order 03460', what: 'Balance: KX wardrobe + dining set (order fully paid)', amt: 7188.62, cur: 'MYR', by: 'Mum', how: 'Card', back: false, note: 'Acknowledgement 2625: balance paid 17 Dec by card, order now RM0. Order RM14,843.62; sofa paid 14 Dec. All 3 pieces delivered Tue 22 Dec.'},
 {id: 'vh3', date: '2026-12-14', status: 'paid', to: 'V Haus Living (JB), order 03460', what: 'Sofa paid in full (sofa + extra armrest balance)', amt: 3200, cur: 'MYR', by: 'KY', how: 'Bank transfer', back: false, note: 'Public Bank transfer 14 Dec 10:22am, ref 919937. Receipt on the Documents page.'},
 {id: 's7', date: '2026-11-27', status: 'paid', to: 'V Haus Living (JB), order 03460', what: 'Deposit for the extra free-standing armrest (RM300 + GST added; order now RM14,843.62)', amt: 100, cur: 'MYR', by: '', how: 'Bank transfer', back: false, note: 'Public Bank transfer 27 Nov 11:17am, ref 335558. Receipt in Drive (3 Furniture orders).'},
 {id: 's5', date: '2026-11-25', status: 'paid', to: 'La Casa management (MCST)', what: 'Renovation deposit, cash at the office', amt: 1000, cur: 'SGD', by: '', how: 'Cash', back: true, note: 'Official receipt S/N 9071. Covers works 3 to 31 Dec 2026. Refunded after the works pass inspection.'},
 {id: 's6', date: '2026-12-06', status: 'paid', to: 'I-Niche Design', what: 'Payment to John towards the final price S$20,000 (quote S$20,487 less S$487)', amt: 10000, cur: 'SGD', by: 'Mum', how: 'Bank transfer', back: false, note: 'Paid 6 Dec by bank transfer. Balance S$10,000.'},
 {id: 'd1', date: '2026-12-02', status: 'paid', to: 'Dreame Singapore (X50 Ultra robot)', what: 'Dreame X50 Ultra + water kit with installation, paid in full', amt: 1224, cur: 'SGD', by: '', how: '', back: false, note: 'S$1,289 less Black Friday code S$65. Dock installed in the yard after the final clean.'},
 {id: 'st1', date: '2026-12-02', status: 'paid', part: '1/4', to: 'Steigen (Halo Mini drying rack)', what: 'Instalment 1 of 4', amt: 271, cur: 'SGD', by: '', how: 'GrabPayLater', back: false, note: 'Total S$1,084 in 4 monthly payments. Install after painting.'},
 {id: 'hp1', date: '2026-12-17', status: 'paid', part: '1/4', to: 'iStudio Causeway Point (HomePod mini 2)', what: 'Instalment 1 of 4', amt: 46, cur: 'SGD', by: 'KY', how: 'GrabPayLater', back: false, note: 'S$184 in 4 monthly payments at 0% (S$199 less S$15). Dates after the first: check the Grab app.'},
 {id: 'hp2', date: '2027-01-17', status: 'due', part: '2/4', to: 'iStudio Causeway Point (HomePod mini 2)', what: 'Instalment 2 of 4', amt: 46, cur: 'SGD', by: 'KY', how: 'GrabPayLater', back: false, note: 'Date to check in the Grab app.'},
 {id: 'hp3', date: '2027-02-17', status: 'due', part: '3/4', to: 'iStudio Causeway Point (HomePod mini 2)', what: 'Instalment 3 of 4', amt: 46, cur: 'SGD', by: 'KY', how: 'GrabPayLater', back: false, note: 'Date to check in the Grab app.'},
 {id: 'hp4', date: '2027-03-17', status: 'due', part: '4/4', to: 'iStudio Causeway Point (HomePod mini 2)', what: 'Instalment 4 of 4', amt: 46, cur: 'SGD', by: 'KY', how: 'GrabPayLater', back: false, note: 'Date to check in the Grab app.'},
 {id: 'st2', date: '2027-01-02', status: 'due', part: '2/4', to: 'Steigen (Halo Mini drying rack)', what: 'Instalment 2 of 4', amt: 271, cur: 'SGD', by: '', how: 'GrabPayLater', back: false, note: 'Date to check in the Grab app.'},
 {id: 'st3', date: '2027-02-02', status: 'due', part: '3/4', to: 'Steigen (Halo Mini drying rack)', what: 'Instalment 3 of 4', amt: 271, cur: 'SGD', by: '', how: 'GrabPayLater', back: false, note: ''},
 {id: 'st4', date: '2027-03-02', status: 'due', part: '4/4', to: 'Steigen (Halo Mini drying rack)', what: 'Instalment 4 of 4', amt: 271, cur: 'SGD', by: '', how: 'GrabPayLater', back: false, note: ''},
 {id: "ah1", date: "2026-12-02", status: "paid", part: "1/12", to: "Friend's OCBC card (Audio House TV, washer, fridge)", what: "Repayment 1 of 12", amt: 412.49, cur: "SGD", by: "", how: "", back: false, note: "Audio House 2 Dec: LG 75QNED86BSA S$2,939 + Panasonic washer NA-24VDW1BSG and fridge NR-BX471HWKS S$2,010 = S$4,949, paid in full by a friend's OCBC Visa on 12 months 0%. Monthly = S$244.99/244.91 (TV) + S$167.50 (washer + fridge)."},
 {id: "ah2", date: "2027-01-02", status: "due", part: "2/12", to: "Friend's OCBC card (Audio House TV, washer, fridge)", what: "Repayment 2 of 12", amt: 412.41, cur: "SGD", by: "", how: "", back: false, note: "Pay the friend when the OCBC bill comes (date to check)."},
 {id: "ah3", date: "2027-02-02", status: "due", part: "3/12", to: "Friend's OCBC card (Audio House TV, washer, fridge)", what: "Repayment 3 of 12", amt: 412.41, cur: "SGD", by: "", how: "", back: false, note: ""},
 {id: "ah4", date: "2027-03-02", status: "due", part: "4/12", to: "Friend's OCBC card (Audio House TV, washer, fridge)", what: "Repayment 4 of 12", amt: 412.41, cur: "SGD", by: "", how: "", back: false, note: ""},
 {id: "ah5", date: "2027-04-02", status: "due", part: "5/12", to: "Friend's OCBC card (Audio House TV, washer, fridge)", what: "Repayment 5 of 12", amt: 412.41, cur: "SGD", by: "", how: "", back: false, note: ""},
 {id: "ah6", date: "2027-05-02", status: "due", part: "6/12", to: "Friend's OCBC card (Audio House TV, washer, fridge)", what: "Repayment 6 of 12", amt: 412.41, cur: "SGD", by: "", how: "", back: false, note: ""},
 {id: "ah7", date: "2027-06-02", status: "due", part: "7/12", to: "Friend's OCBC card (Audio House TV, washer, fridge)", what: "Repayment 7 of 12", amt: 412.41, cur: "SGD", by: "", how: "", back: false, note: ""},
 {id: "ah8", date: "2027-07-02", status: "due", part: "8/12", to: "Friend's OCBC card (Audio House TV, washer, fridge)", what: "Repayment 8 of 12", amt: 412.41, cur: "SGD", by: "", how: "", back: false, note: ""},
 {id: "ah9", date: "2027-08-02", status: "due", part: "9/12", to: "Friend's OCBC card (Audio House TV, washer, fridge)", what: "Repayment 9 of 12", amt: 412.41, cur: "SGD", by: "", how: "", back: false, note: ""},
 {id: "ah10", date: "2027-09-02", status: "due", part: "10/12", to: "Friend's OCBC card (Audio House TV, washer, fridge)", what: "Repayment 10 of 12", amt: 412.41, cur: "SGD", by: "", how: "", back: false, note: ""},
 {id: "ah11", date: "2027-10-02", status: "due", part: "11/12", to: "Friend's OCBC card (Audio House TV, washer, fridge)", what: "Repayment 11 of 12", amt: 412.41, cur: "SGD", by: "", how: "", back: false, note: ""},
 {id: "ah12", date: "2027-11-02", status: "due", part: "12/12", to: "Friend's OCBC card (Audio House TV, washer, fridge)", what: "Repayment 12 of 12", amt: 412.41, cur: "SGD", by: "", how: "", back: false, note: ""},
 {id: 'ik1', date: '2026-12-22', status: 'paid', to: 'IKEA Tampines', what: 'Clothes rack, 2 toilet brushes, soup ladle, 2 bath towels, washcloth, 2 plate holders', amt: 43.1, cur: 'SGD', by: 'Mum', how: 'Card', back: false, note: 'Paid by Mum, 22 Dec 8:41, Visa/Mastercard. Slip 00000TSC23000050713, 9 items, incl. S$3.56 GST. Receipt on the Documents page.'},
 {id: 'atv1', date: '2026-12-22', status: 'paid', to: 'Apple online store', what: 'Apple TV 4K (4th gen, 128 GB)', amt: 399, cur: 'SGD', by: 'KY', how: '', back: false, note: 'Paid in full 22 Dec (order ending 2355), arrives 15–22 Jan. S$399 = Apple list price; match it with the invoice.'},
 {id: 'ct1', date: '2026-12-23', status: 'paid', to: 'COURTS online', what: 'Dreame R10 (2025) stick vacuum, DM-R102025-GL', amt: 239, cur: 'SGD', by: '', how: '', back: false, note: 'S$239 incl. S$19.73 GST, free delivery (checkout 23 Dec, 9:59pm). To confirm: order number, who paid, how, delivery date.'},
 {id: 'dn1', date: '', status: 'due', to: 'Shopee: Dreame Official Store', what: 'Dreame N20 Steam spot cleaner, black (bought 25 Dec with SPayLater)', amt: 344, cur: 'SGD', by: 'KY', how: 'SPayLater', back: false, note: 'Receipt: S$799 less S$430 shop voucher and S$25 Shopee voucher. Ordered 25 Dec, 4:05am, and charged to SPayLater, so KY repays SPayLater. To confirm in the Shopee app: how many instalments and the dates. Mark paid once cleared.'},
 {id: 'ae1', date: '2026-12-23', status: 'paid', to: 'AEON Taman Maluri (KL)', what: 'Ironing board, cleaning supplies, toilet paper, tissues, body wash, chopsticks', amt: 323.05, cur: 'MYR', by: 'Mum', how: '', back: false, note: 'Paid by Mum, 23 Dec. 15 lines on the receipt (Documents page). The payment method is not on the photo. Golden Dog Chicken RM65.95 was cancelled at the till, so it is not counted.'},
 {id: 'ae2', date: '', status: 'paid', to: 'AEON Taman Maluri (KL)', what: 'Philips DST6120/20 steam iron (RM500 voucher used, Mum paid the rest)', amt: 299, cur: 'MYR', by: '', how: '', back: false, note: 'RM299 = the price of the iron (AEON member price), not what Mum paid. Our RM500 AEON voucher was used and Mum paid the rest: her amount is to confirm, and so is whether the voucher also covered part of the RM323.05 bill. Date, branch and receipt to add.'},
 {id: 'ug1', date: '2026-12-29', status: 'paid', to: 'TikTok Shop (UGREEN)', what: '3 chargers: 160W wall, 65W wall, 65W desktop (shared: KY, KS, living)', amt: 121.58, cur: 'SGD', by: 'KY', how: '', back: false, note: 'Arrives 30 Dec. Seen in the TikTok order list 29 Dec. KS gave KY S$80 towards the S$171.40 for all 3 orders, so KY paid S$91.40. To confirm: order number, order date, how.'},
 {id: 'ug2', date: '2026-12-29', status: 'paid', to: 'TikTok Shop (UGREEN)', what: '100W 6-port desktop charger (shared: KY, KS, living)', amt: 49.42, cur: 'SGD', by: 'KY', how: '', back: false, note: 'Arrives 3–10 Jan. Seen in the TikTok order list 29 Dec. KS gave KY S$80 towards the S$171.40 for all 3 orders, so KY paid S$91.40. To confirm: order number, order date, how.'},
 {id: 'ug3', date: '2026-12-29', status: 'paid', to: 'TikTok Shop (UGREEN)', what: 'Free gift: Socket & Docking Station 65182', amt: 0.4, cur: 'SGD', by: 'KY', how: '', back: false, note: 'Gift for spending over S$150; only S$0.40 charged. Arrives 30 Dec – 2 Jan. Seen in the TikTok order list 29 Dec. KS gave KY S$80 towards the S$171.40 for all 3 orders, so KY paid S$91.40. To confirm: order number, order date, how.'},
 {id: 'shb1', date: '2026-12-29', status: 'paid', to: 'StarHub (home broadband)', what: 'First bill, Dec 2026: 16 Dec – 23 Jan', amt: 45.03, cur: 'SGD', by: 'KY', how: '', back: false, note: 'Bill dated 26 Dec, paid in full (K, 29 Dec; exact pay date and method not said). S$9.48 for 16–23 Dec + S$35.55 for 24 Dec – 23 Jan, incl. GST. Delivery, install and activation fees waived.'},
 {id: 'shb2', date: '2027-02-09', status: 'due', to: 'StarHub (home broadband)', what: 'Jan 2027 bill, by GIRO (S$35.55 a month from now on)', amt: 35.55, cur: 'SGD', by: 'KY', how: 'GIRO', back: false, note: 'Expected date, about 2 weeks after the bill of about 26 Jan. GIRO: bank approved 29 Dec, StarHub activation to confirm. If the bill does not show GIRO, pay this one by hand.'},
];
// Known order totals, where the list only holds part of the money (e.g. the contractor's 10% before signing).
export const ORDER_TOTALS = [{to: 'I-Niche Design', total: 20000, cur: 'SGD', note: 'Final S$20,000 (quote S$20,487, S$487 discount); S$10,000 paid 6 Dec'}];

const DATE = /^\d{4}-\d{2}-\d{2}$/;
const str = (x, n) => typeof x === 'string' && x.length <= n;
export function validPayLog(value) {
 if (value === '') return true;
 if (typeof value !== 'string' || value.length > 60000) return false;
 let list;
 try {list = JSON.parse(value);} catch {return false;}
 if (!Array.isArray(list) || list.length > 300) return false;
 const ids = new Set();
 for (const e of list) {
  if (!e || typeof e !== 'object' || Array.isArray(e)) return false;
  if (!str(e.id, 24) || !/^[\w-]+$/.test(e.id) || ids.has(e.id)) return false;
  ids.add(e.id);
  if (!(e.date === '' || (str(e.date, 10) && DATE.test(e.date)))) return false;
  if (!['paid', 'due'].includes(e.status)) return false;
  if (!str(e.to, 120) || !e.to.trim() || !str(e.what, 200) || !str(e.note ?? '', 400)) return false;
  if (typeof e.amt !== 'number' || !Number.isFinite(e.amt) || e.amt < 0 || e.amt > 10000000) return false;
  if (!['SGD', 'MYR'].includes(e.cur) || !['', ...PAY_WHO].includes(e.by ?? '') || !['', ...PAY_HOW].includes(e.how ?? '')) return false;
  if (typeof (e.back ?? false) !== 'boolean') return false;
  if (!((e.part ?? '') === '' || (str(e.part, 8) && /^\d{1,2}\/\d{1,2}$/.test(e.part)))) return false;
 }
 return true;
}
export function payList(v = {}) {
 const raw = v[PAY_KEY];
 if (raw && validPayLog(raw)) return JSON.parse(raw);
 return PAY_SEED;
}
export const toSGDp = (e, rate = BUY.rate) => e.cur === 'MYR' ? e.amt / rate : e.amt;
const money = (n, cur) => `${cur === 'MYR' ? 'RM' : 'S$'}${n.toLocaleString('en-SG', {minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2})}`;
export function payTotals(list, rate = BUY.rate) {
 const sum = f => list.filter(f).reduce((a, e) => a + toSGDp(e, rate), 0);
 return {paid: sum(e => e.status === 'paid'), due: sum(e => e.status === 'due'), back: sum(e => e.back && e.status === 'paid')};
}

// One card per shop or contractor: total, paid, left, next payment.
export function payOrders(list, rate = BUY.rate) {
 const g = new Map();
 for (const e of list) {if (!g.has(e.to)) g.set(e.to, []); g.get(e.to).push(e);}
 return [...g].map(([to, rows]) => {
  const cur = rows[0].cur, inCur = e => e.cur === cur ? e.amt : cur === 'MYR' ? e.amt * rate : e.amt / rate;
  const paid = rows.filter(e => e.status === 'paid').reduce((a, e) => a + inCur(e), 0), due = rows.filter(e => e.status === 'due').reduce((a, e) => a + inCur(e), 0);
  const known = ORDER_TOTALS.find(o => o.to === to), total = known ? known.total : paid + due;
  const next = rows.filter(e => e.status === 'due').sort((a, b) => (a.date || '9') < (b.date || '9') ? -1 : 1)[0];
  const parts = rows.filter(e => e.part), inst = parts.length ? {n: Number(parts[0].part.split('/')[1]), paid: parts.filter(e => e.status === 'paid').length, each: parts[0].amt} : null;
  return {to, cur, rows, paid, due, total, left: Math.max(0, total - paid), note: known?.note ?? '', next, inst, back: rows.some(e => e.back)};
 }).sort((a, b) => (a.left > 0 ? 0 : 1) - (b.left > 0 ? 0 : 1) || (a.next?.date || '9') .localeCompare(b.next?.date || '9'));
}

// 9 Dec (K): breakdown table: every order in S$ (RM converted), grouped, with group subtotals and a grand total.
export const PAY_GROUPS = [
 ['Renovation work', /I-Niche|Aircon|Window|Be Mitey/i],
 ['Furniture, curtains, bedding', /Dunlopillo|V Haus|Plus Beauty|IKEA|AEON/i],
 ['Appliances', /Audio House|OCBC|Dreame|Steigen|City Energy|HomeSmart|\bLG\b|iStudio|Apple|COURTS|UGREEN/i],
 ['Bathroom, lights, switches', /Heritage|Tampoi|Yako|Zhin Heng|Sorento|Lighting|Hardware|Shopee|Ginmit/i],
 ['Management (MCST)', /MCST|management/i],
 ['Monthly bills', /StarHub/i],
];
export function payBreakdown(orders, rate = BUY.rate) {
 const S = (x, c) => c === 'MYR' ? x / rate : x;
 const groups = PAY_GROUPS.map(([name]) => ({name, rows: []})), other = {name: 'Other', rows: []};
 for (const o of orders) {
  const k = PAY_GROUPS.findIndex(([, re]) => re.test(o.to));
  (k < 0 ? other : groups[k]).rows.push({to: o.to, cur: o.cur, total: o.total, t: S(o.total, o.cur), p: S(o.paid, o.cur), l: S(o.left, o.cur), back: o.back});
 }
 const out = [...groups, other].filter(g => g.rows.length).map(g => {g.rows.sort((a, b) => b.t - a.t); for (const f of ['t', 'p', 'l']) g[f] = g.rows.reduce((a, r) => a + r[f], 0); return g;});
 const sum = f => out.reduce((a, g) => a + g[f], 0);
 return {groups: out, t: sum('t'), p: sum('p'), l: sum('l'), back: out.flatMap(g => g.rows).filter(r => r.back).reduce((a, r) => a + r.p, 0)};
}

// 10 Dec (K): itemised lines from receipts/quotes for orders that are not on the to-buy list. Amounts in the order currency;
// amt null = included in the price above (no separate price on the receipt). extra: true = added after the to-buy items.
export const PAY_MANUAL = [
 [/StarHub/i, false, [['Dec bill: 16–23 Dec, part month', 'S$8.70 + GST', 9.48], ['Dec bill: 24 Dec – 23 Jan', 'S$32.61 + GST', 35.55], ['Jan bill: UltraSpeed 5Gbps, 1 month', 'Expected; by GIRO', 35.55]]],
 [/UGREEN/i, false, [['160W 5-port wall charger', 'S$121.58 order; its total less the other two', 57.7], ['65W 4-port wall charger', 'S$121.58 order; 28 Dec basket price', 34.53], ['65W 5-port desktop charger', 'S$121.58 order; 28 Dec basket price', 29.35], ['100W 6-port desktop charger', 'Separate order', 49.42], ['Socket & Docking Station 65182', 'Free gift for spending over S$150', 0.4]]],
 [/IKEA/i, false, [['MULIG clothes rack, white', '801.794.33', 9.9], ['BOLMEN toilet brush + holder, white', '2 × S$1.90 (205.744.36)', 3.8], ['FINMAT soup ladle, 31 cm', '605.551.91', 12.9], ['LUDDVIAL bath towel, grey', '2 × S$2.90 (905.798.69)', 5.8], ['VÅGSJÖN washcloth, 30 × 30 cm', '606.091.70', 2.9], ['OSTBIT plate holder, bamboo', '2 × S$3.90 (003.133.22)', 7.8]]],
 [/AEON/i, false, [['Philips DST6120/20 steam iron', 'AEON member price; RM500 voucher used, Mum’s part to confirm', 299], ['Sojo accessories 8113 (small item, as printed on the receipt)', '2311629004903', 4.9], ['TLC Green floor cleaner, 2 L', '9555428408347', 16.5], ['The Pink Stuff toilet gel, 750 ml', '5060033820681', 17.5], ['Lonkey dish soap, aloe', '6901121302629', 8.9], ['Mr Muscle Kiwi Kleen glass cleaner', '8888153206201', 9.45], ['Vinda Deluxe soft pack tissues, 3-ply, pack of 4', '6901236331538', 12.9], ['Diane body wash', '4580632126508', 20.9], ['Clorox TruBlu drops for the toilet, value pack', '9556376010163', 16.5], ['Magiclean toilet foam, citrus', '4901301424952', 13.9], ['HC plastic chopsticks, 24.5 cm', '9551016895667', 7.9], ['Vinda Deluxe toilet paper', '3 × RM28.90 (6901236385906)', 86.7], ['HC mesh top ironing board', '2000136198556', 89], ['Magiclean Stain & Mold spray + refill (mould spray)', '4901301506771 + 4901301506788', 18]]],
 [/Shopee: Dreame/i, false, [['Dreame N20 Steam spot cleaner, black', 'Shop price, 25 Dec', 799], ['Shop voucher', '', -430], ['Shopee voucher', '', -25]]],
 [/COURTS/i, false, [['Dreame R10 (2025) cordless stick vacuum', 'DM-R102025-GL, 23 Dec, incl. S$19.73 GST, free delivery; delivered by 27 Dec', 239]]],
 [/Apple online/i, false, [['Apple TV 4K (4th gen), 128 GB, Wi-Fi + Ethernet', 'MLFF4ZP/A, 22 Dec', 399]]],
 [/iStudio/i, false, [['HomePod mini 2, white (MGHK4ZP/A, S/N G2RXW0W2GL)', 'S$199 less S$15 offer, 17 Dec', 184]]],
 [/Heritage Bathroom/i, true, [['PUW-GM.1006 mushroom stopper, gunmetal, no overflow', '2 × S$28 (invoice SO58096)', 56], ['FT-0103 1¼" PVC bottle trap (basin)', '2 pcs, no charge', 0]]],
 [/Audio House|OCBC/i, false, [['LG 75" QNED TV 75QNED86BSA', 'Audio House, 2 Dec', 2939], ['Panasonic washer NA-24VDW1BSG + fridge NR-BX471HWKS', 'One price for both', 2010]]],
 [/^City Energy \(Rinnai/i, false, [['Rinnai REU-2008W-RS gas water heater', 'City Energy, receipt #7-8693', 1487]]],
 [/City Energy installer/i, false, [['Installation by CRC (City Energy agent), labour + transport', 'Invoice C263041, 15 Dec: old Paloma removed', 600], ['GST 9%', 'Paid by PayNow', 54]]],
 [/Steigen/i, false, [['Steigen Halo Mini drying rack, installed', '4 × S$271 by GrabPayLater', 1084]]],
 [/Be Mitey/i, false, [['Post-renovation cleaning, whole flat (980 sq ft)', 'Mon 21 Dec 3pm', 425], ['10% discount', '', -42.5], ['GST 9%', '', 34.43]]],
 [/Aircon/i, false, [['Daikin iSmile Eco+ System 3 (MKM75ZVMG + 3 × CTKM25ZVMG), supply + install to 3 rooms', 'Joined to the existing pipes (invoice 2026-1073)', 3600], ['Dismantle 2 Daikin 9,000 BTU wall fan coils, chemical wash, gas top-up, test', '', 400], ['New insulated piping, bedroom 2 to the outdoor unit', '', 600]]],
 [/Window/i, false, [['Replace rubber seals, about 15 casement window panels', 'Quoted S$150 per panel; agreed S$2,500 total', 2500], ['Discount from Mr Yap on the balance', 'Discount from Mr Yap (K, 15 Dec)', -100]]],
 [/MCST 3424/i, false, [['Dec 2026 – Feb 2027: maintenance', 'Invoice IN261200344', 774], ['Dec – Feb: sinking fund', '', 108], ['Dec – Feb: GST 9%', '', 79.38], ['Mar – May 2027: maintenance', 'Due 1 Mar', 774], ['Mar – May: sinking fund', '', 108], ['Mar – May: GST 9%', '', 79.38]]],
 [/La Casa management \(MCST\)/i, false, [['Renovation deposit (refunded after inspection)', 'Receipt S/N 9071, covers works 3–31 Dec', 1000]]],
 [/Sorento/i, false, [['Sorento hook bar, gunmetal', 'SRT3342-5-GM', 61], ['Sorento stainless steel paper holder, gunmetal', '2 × RM111 (SRT320-GM)', 222], ['Sorento double towel bar, gunmetal', 'SRT756-32-GM', 213], ['Cabana 2-way hose bib tap, gunmetal', '2 × RM87 (CB-89-GM)', 174]]],
 [/Zhin Heng/i, false, [['7 Dec: Sorento floor traps SRT6534, 6536, 6538, 6531', 'RM38 + 63 + 63 + 66', 230], ['7 Dec: Sorento SRT92 bidet spray, gunmetal', '2 × RM175', 350], ['7 Dec: Armor ATL-8200 entrance lever handle set', '3 × RM60', 180], ['7 Dec: ST Guchi SGCD-3610 privacy lock', '2 × RM32', 64], ['9 Dec: ITTO IT-VK-G833 foot-pedal floor waste', 'Master sunken area', 98], ['9 Dec: Sorento SRTWT2225 hose bib tap', 'Washer point', 69], ['9 Dec: Sinor 1/4" RO connector WFA-13', 'Tee for the LG dispenser', 9.5], ['9 Dec: Sinor 1/4" filter valve WFA-6H6T', 'LG dispenser shut-off', 11]]],
 [/Tampoi/i, false, [['Philips Meson 59464 13W 3-colour downlight', '9 × RM35', 315], ['Meson trimless surface light RD150 16W, 6000K cool white', '2 × RM55', 110], ['KDK K12UC 48" ceiling fan, LED + Wi-Fi (living)', 'No return, refund or exchange', 865], ['Mino 3B 16" fan, walnut / matte black, SG bracket (kitchen)', '', 368], ['YH009 48W 3-colour linear pendant, 100 cm (dining)', '', 275], ['GU10 recessed frame SHY-RC-R1, white', '3 × RM16', 48], ['Osram GU10 4.5W bulb, 3000K', '3 × RM15', 45], ['Fan hook', '', 3], ['10 Dec (Senai): white surface GU10 cylinder SF 3324-1, lobby before KY and KX', 'Bill S0116074', 35], ['10 Dec: Megaman GU10 8W 3000K bulb, 36°', '', 12]]],
 [/Plus Beauty/i, false, [['2 curtains, living room + KY room', 'Custom made, blackout', null], ['3 bedsheets, queen size', '', null], ['One bill, paid by Mum (invoice 000051)', 'Visa, 13 Dec', 1680]]],
 [/Ginmit/i, false, [['7 Dec: round mirror, black wooden frame, 68.5 cm (MR-GX403-6060-BL)', 'RM375 less RM56.25 member discount, card', 318.75], ['7 Dec: Ginmit Smart Club member card', '', 30], ['14 Dec: KS wardrobe handles: AVIO A362 160 mm, matt black, 220 mm long', '6 × RM5 (HDL-A362-160-BL), cash 14 Dec', 30]]],
 [/Yako/i, false, [['Legrand Mallia Senses switches', '1G1W × 4, 2G1W × 2, 3G1W × 2, 4G1W × 1, 3G2W × 2', null], ['Legrand Mallia Senses sockets', '13A double × 19, 13A single × 7, 20A DP × 1', null], ['Legrand Mallia Senses Cat6 data points', '× 2', null], ['Whole set (one price on receipt CS-46642)', 'Champagne living areas, dark silver bedrooms, 2 white', 1670]]],
];

// 10 Dec (K): tap a breakdown row to see what makes up the price. Items come from the to-buy list (shop match),
// the I-Niche quote sections, and every payment line with its receipt note.
export const PAY_ITEM_SHOPS = [[/Dunlopillo|ANZ/i, /ANZ|Dunlopillo/i], [/V Haus/i, /V Haus/i], [/Heritage Bathroom/i, /Heritage Bathroom/i], [/Heritage Lighting/i, /Heritage Lighting/i], [/HomeSmart/i, /HomeSmart/i], [/Dreame Singapore/i, /Dreame Singapore/i]];
export function payItems(to, cur, rate = BUY.rate) {
 const conv = (x, c) => c === cur ? x : c === 'MYR' ? x / rate : x * rate;
 if (/I-Niche/i.test(to)) {
  const q = BUY.rooms.flatMap(r => r.items ?? []).find(i => i.id === 'contractor-i-niche-renovation-quote');
  const lines = (q?.parts ?? []).map(([code, t, amt, why]) => ({name: `${code}. ${t}`, sub: why ?? '', amt: conv(amt, q.cur)}));
  if (lines.length && q) {const sum = lines.reduce((a, l) => a + l.amt, 0); if (Math.abs(q.price - sum) >= 1) lines.push({name: sum > q.price ? 'Discount' : 'Other', sub: q.model ?? '', amt: conv(q.price - sum, q.cur)});}
  return lines;
 }
 const man = PAY_MANUAL.find(([re]) => re.test(to)), manLines = (man?.[2] ?? []).map(([name, sub, amt]) => ({name, sub, amt}));
 if (man && !man[1]) return manLines;
 const m = PAY_ITEM_SHOPS.find(([re]) => re.test(to));
 if (!m) return manLines;
 return [...BUY.rooms.flatMap(r => (r.items ?? []).map(i => ({...i, room: r.name ?? r.id}))).filter(i => m[1].test(i.shop ?? '') && i.ordered !== false && i.price)
  .map(i => ({name: i.name, sub: `${i.room}${(i.qty ?? 1) > 1 ? ` · ${i.qty} × ${money(i.price, i.cur)}` : ''}`, amt: conv(i.price * (i.qty ?? 1), i.cur)})), ...manLines];
}

// Everything still to pay in S$, using known order totals (e.g. the full contractor quote).
export function payLeft(orders, rate = BUY.rate) {return orders.reduce((a, o) => a + (o.cur === 'MYR' ? o.left / rate : o.left), 0);}

export function payPage(v = {}, ro = false, today = sgToday()) {
 const list = payList(v), t = payTotals(list), saved = !!v[PAY_KEY], orders = payOrders(list);
 const due = list.filter(e => e.status === 'due').sort((a, b) => (a.date || '9') < (b.date || '9') ? -1 : 1);
 const paid = list.filter(e => e.status === 'paid').sort((a, b) => (a.date || '') > (b.date || '') ? -1 : 1);
 const nx = due.find(e => e.date);
 const firstDue = due.filter((e, k) => !e.part || due.findIndex(x => x.to === e.to && x.part) === k), later = due.length - firstDue.length;
 const left = payLeft(orders);
 // Calendar-style date chip (K, 4 Dec): month band in its own colour (Dec, Jan, Feb… differ), big day number.
 const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
 const dateChip = e => e.date ? `<div class="pay-when dchip m${+e.date.slice(5, 7)}"><small>${MON[+e.date.slice(5, 7) - 1]}${e.date.slice(0, 4) !== '2026' ? ` ${e.date.slice(2, 4)}` : ''}</small><b>${+e.date.slice(8)}</b></div>` : '<div class="pay-when dchip m0"><small>Date</small><b>?</b></div>';
 const row = (e, withTo = true) => {
  const late = e.status === 'due' && e.date && e.date < today;
  return `<li class="pay-row${late ? ' is-late' : ''}${e.status === 'paid' ? ' is-paid' : ''}" data-id="${h(e.id)}">${dateChip(e)}<div class="pay-main">${withTo ? `<b>${h(e.to)}</b><span>${h(e.what)}</span>` : `<b>${h(e.what || e.to)}</b>`}<small>${e.date ? h(dayLabel(e.date)) : 'Date to confirm'}${late ? ' · overdue' : ''}${e.how ? ` · ${h(e.how)}` : ''}${e.by ? ` · ${h(e.by)}` : ''}${e.back ? ' · refundable' : ''}</small>${e.note ? `<small class="pay-note">${h(e.note)}</small>` : ''}</div><div class="pay-amt"><b>${h(money(e.amt, e.cur))}</b>${e.cur === 'MYR' ? `<small>≈ ${h(money(Math.round(toSGDp(e)), 'SGD'))}</small>` : ''}${ro ? '' : `<span class="pay-acts">${e.status === 'due' ? `<button type="button" data-act="paid">Mark paid</button>` : ''}<button type="button" data-act="edit">Edit</button></span>`}</div></li>`;
 };
 const r0 = n => Math.round(n * 100) / 100;
 // 4 Dec (K): orders first, each card says plainly what the next payment is (instalment n of N, deposit or the full balance) and when, coloured by how soon.
 const daysTo = d => Math.round((Date.parse(d + 'T00:00:00Z') - Date.parse(today + 'T00:00:00Z')) / 864e5);
 const urg = e => !e?.date ? 'tbc' : e.date < today ? 'late' : daysTo(e.date) <= 7 ? 'soon' : 'later';
 const when = e => !e.date ? 'Date to confirm' : e.date < today ? `Overdue since ${dayLabel(e.date)}` : daysTo(e.date) === 0 ? 'Due today' : daysTo(e.date) === 1 ? 'Due tomorrow' : daysTo(e.date) <= 7 ? `Due in ${daysTo(e.date)} days · ${dayLabel(e.date)}` : `Due ${dayLabel(e.date)}`;
 const kindOf = (o, e) => e.part ? `Instalment ${e.part.split('/')[0]} of ${e.part.split('/')[1]}` : Math.abs(e.amt - o.left) < 1 ? 'Full balance (last payment)' : /deposit|10%/i.test(e.what) ? 'Deposit' : 'Part payment';
 const nextBox = o => {const e = o.next, u = urg(e);
  return `<div class="po2-next is-${u} pay-row" data-id="${h(e.id)}"><div class="po2-next-top">${dateChip(e)}<span class="po2-tag">Next payment</span><span class="po2-when">${h(when(e))}</span></div><div class="po2-next-main"><b class="po2-amt">${h(money(e.amt, e.cur))}</b>${e.cur === 'MYR' ? `<small>≈ ${h(money(Math.round(toSGDp(e)), 'SGD'))}</small>` : ''}<span class="po2-kind">${h(kindOf(o, e))}${e.part ? ` · ${h(money(r0(o.total), o.cur))} in all` : ''}</span></div>${e.what && !e.part ? `<small class="po2-what">${h(e.what)}</small>` : ''}${e.how ? `<small class="po2-what">Pay by ${h(e.how)}</small>` : ''}${ro ? '' : `<span class="pay-acts"><button type="button" data-act="paid">Mark paid</button><button type="button" data-act="edit">Edit</button></span>`}</div>`;};
 const dots = o => o.inst ? `<span class="pi-dots" aria-label="${o.inst.paid} of ${o.inst.n} paid">${Array.from({length: o.inst.n}, (_, k) => `<i class="${k < o.inst.paid ? 'is-paid' : ''}"></i>`).join('')}</span>` : '';
 const card = o => {const pct = o.total ? Math.min(100, Math.round(o.paid / o.total * 100)) : 0, done = o.left < 0.5 || !o.next;
  return `<li class="po2 is-${done ? 'done' : urg(o.next)}"><div class="po2-head"><b>${h(o.to)}</b><span class="po-left">${done ? 'Fully paid' : `${h(money(r0(o.left), o.cur))} left`}</span></div><span class="po-bar" aria-hidden="true"><i style="width:${pct}%"></i></span><span class="po-sub">${h(money(r0(o.paid), o.cur))} paid of ${h(money(r0(o.total), o.cur))}${o.inst ? ` · ${o.inst.paid} of ${o.inst.n} instalments paid` : ''}</span>${dots(o)}${o.note ? `<span class="po-sub">${h(o.note)}</span>` : ''}${done ? '' : nextBox(o)}<details class="po2-all"><summary>All payments (${o.rows.length})</summary><ul class="pay-list">${o.rows.slice().sort((a, b) => (a.date || '9') < (b.date || '9') ? -1 : 1).map(e => row(e, false)).join('')}</ul></details></li>`;};
 const bd = payBreakdown(orders), sg = n => money(Math.round(n), 'SGD').replace('S$', '');
 const bdDetail = (r, k) => {const o = orders.find(x => x.to === r.to), items = payItems(r.to, r.cur), isum = items.reduce((a, l) => a + (l.amt ?? 0), 0);
  if (items.length && Math.abs(r.total - isum) >= 1) items.push({name: 'Not itemised (difference to the order total)', sub: '', amt: r.total - isum});
  const pays = (o?.rows ?? []).slice().sort((a, b) => (a.date || '9') < (b.date || '9') ? -1 : 1);
  return `<tr class="pay-bd-x" id="bd-${k}" hidden><td colspan="4">${items.length ? `<h4>What makes up ${h(money(r0(r.total), r.cur))}</h4><ul class="pay-bd-items">${items.map(l => `<li><span><b>${h(l.name)}</b>${l.sub ? `<small>${h(l.sub)}</small>` : ''}</span><em>${l.amt == null ? 'incl.' : h(money(r0(l.amt), r.cur))}</em></li>`).join('')}<li class="pay-bd-sum"><span><b>Total</b></span><em>${h(money(r0(r.total), r.cur))}</em></li></ul>` : ''}<h4>Payments</h4><ul class="pay-bd-items">${pays.map(e => `<li><span><b>${h(e.what || e.to)}</b><small>${e.date ? h(dayLabel(e.date)) : 'Date to confirm'} · ${e.status === 'paid' ? 'Paid' : 'To pay'}${e.how ? ` · ${h(e.how)}` : ''}</small>${e.note ? `<small class="pay-bd-n">${h(e.note)}</small>` : ''}</span><em class="${e.status === 'paid' ? 'is-paid' : 'is-due'}">${h(money(e.amt, e.cur))}</em></li>`).join('')}</ul></td></tr>`;};
 let bdK = 0;
 const bdRow = r => {const k = bdK++; return `<tr class="pay-bd-r" data-bd="bd-${k}" tabindex="0" role="button" aria-expanded="false" aria-controls="bd-${k}"><th scope="row"><span class="pay-bd-chev" aria-hidden="true">›</span>${h(r.to.replace(/ \(.*\)$/, ''))}${r.cur === 'MYR' ? `<small>${h(money(r0(r.total), 'MYR'))}</small>` : ''}${r.back ? '<small>refundable</small>' : ''}</th><td>${h(sg(r.t))}</td><td>${h(sg(r.p))}</td><td class="${r.l >= 0.5 ? 'is-left' : 'is-zero'}">${r.l >= 0.5 ? h(sg(r.l)) : '–'}</td></tr>${bdDetail(r, k)}`;};
 const breakdown = `<section class="pay-block pay-bd"><h2>Breakdown <small>all orders in S$ · tap a row for details</small></h2><div class="pay-bd-wrap"><table class="pay-bd-t"><thead><tr><th scope="col">Item</th><th scope="col">Total</th><th scope="col">Paid</th><th scope="col">Left</th></tr></thead>${bd.groups.map(g => `<tbody><tr class="pay-bd-g"><th scope="rowgroup">${h(g.name)}</th><td>${h(sg(g.t))}</td><td>${h(sg(g.p))}</td><td>${h(sg(g.l))}</td></tr>${g.rows.map(bdRow).join('')}</tbody>`).join('')}<tfoot><tr><th scope="row">All orders</th><td>${h(sg(bd.t))}</td><td>${h(sg(bd.p))}</td><td>${h(sg(bd.l))}</td></tr></tfoot></table></div><p class="pay-bd-note">RM converted at ${BUY.rate} RM per S$. ${bd.back ? `Includes the S$${h(sg(bd.back))} renovation deposit, refunded after inspection, so the real cost is about S$${h(sg(bd.t - bd.back))}. ` : ''}MCST charges are maintenance + sinking fund, paid every 3 months (S$961.38 each); only Dec–Feb (paid) and Mar–May are listed. Monthly plans not in the totals: StarHub S$35.55 × 24 months (from 16 Dec); LG PuriCare RM35 a month for year 1, then RM70 a month for 6 years (RM5,460 over 7 years).</p></section>`;
 // 9 Dec (K): fully paid orders show as open cards with a full green bar (not folded).
 const open = orders.filter(o => o.left >= 0.5 && o.next), closed = orders.filter(o => !(o.left >= 0.5 && o.next));
 return `<section class="pay-page" data-pay-page${ro ? ' data-ro' : ''}>
${pageHead('pay',{title:'Money',sub:'What is due next, every order, every balance.',help:['Each order shows its <b>next payment</b>: which instalment it is (or the full balance) and when. Red = the date has passed, amber = within 7 days.','Tap <b>Mark paid</b> when it is paid: it saves for everyone.',`S$ totals convert RM at ${BUY.rate} RM per S$.`]})}
<div class="pay-sum"><div><small>Paid so far</small><b data-sum="paid">${h(money(Math.round(t.paid), 'SGD'))}</b></div><div><small>Still to pay</small><b data-sum="due">${h(money(Math.round(left), 'SGD'))}</b></div><div class="pay-sum-next"><small>Next payment</small>${nx ? `<b>${h(money(nx.amt, nx.cur))}</b><span>${h(dayLabel(nx.date))} · ${h(nx.to.split(' (')[0])}</span>` : '<b>None dated</b>'}</div></div>
<section class="pay-block"><h2>Orders <small>${open.length} still to pay</small></h2><ul class="pay-orders po2-list">${open.map(card).join('')}</ul>
${closed.length ? `<h3 class="po2-paid-h">Fully paid <small>${closed.length}</small></h3><ul class="pay-orders po2-list po2-paid-list">${closed.map(card).join('')}</ul>` : ''}</section>
${breakdown}
<details class="pay-block sec-fold"><summary><h2>Payment history <small>${paid.length}</small></h2></summary>${paid.length ? `<ul class="pay-list" data-list="paid">${paid.map(e => row(e)).join('')}</ul>` : '<p class="muted">No payments yet.</p>'}</details>
${ro ? '' : `<div class="pay-tools"><button type="button" class="pay-add" data-add>+ Add a payment</button><span class="pay-status" data-pay-status>${saved ? 'Saved for everyone' : 'Edits save for everyone'}</span></div>`}
${ro ? '' : `<form class="pay-form" data-pay-form hidden>
 <h2 data-form-title>Add a payment</h2>
 <fieldset class="pay-status-pick"><legend>Status</legend><label><input type="radio" name="status" value="paid" checked><span>Paid</span></label><label><input type="radio" name="status" value="due"><span>To pay</span></label></fieldset>
 <label>Paid to (shop or contractor) <input name="to" required maxlength="120" autocomplete="off" list="pay-to"></label>
 <datalist id="pay-to">${[...new Set(list.map(e => e.to))].map(x => `<option value="${h(x)}">`).join('')}</datalist>
 <label>What for <input name="what" maxlength="200" autocomplete="off"></label>
 <div class="pay-2"><label>Amount <input name="amt" required inputmode="decimal" pattern="\\d{1,7}(\\.\\d{1,2})?"></label><label>Currency <select name="cur"><option>SGD</option><option>MYR</option></select></label></div>
 <div class="pay-2"><label>Date <input type="date" name="date"></label><label>Instalment <input name="part" maxlength="5" placeholder="e.g. 2/4" autocomplete="off"></label></div>
 <div class="pay-2"><label>How <select name="how"><option value="">Not set</option>${PAY_HOW.map(w => `<option>${w}</option>`).join('')}</select></label><label>Paid by <select name="by"><option value="">Not set</option>${PAY_WHO.map(w => `<option>${w}</option>`).join('')}</select></label></div>
 <label class="pay-check"><input type="checkbox" name="back"><span>Refundable deposit</span></label>
 <label>Note <textarea name="note" maxlength="400" rows="2"></textarea></label>
 <p class="pay-err" data-pay-err hidden></p>
 <div class="pay-form-acts"><button type="submit" class="button primary">Save</button><button type="button" class="button secondary" data-cancel>Cancel</button><button type="button" class="pay-del" data-del hidden>Delete</button></div>
</form>`}
<script id="pay-data" type="application/json">${JSON.stringify({list, rate: BUY.rate, seeded: !saved}).replace(/</g, '\\u003c')}</script>
</section>`;
}
