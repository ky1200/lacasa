import {pageHead} from './ui.mjs';
// /docs: one list of every La Casa document. The originals (receipts, sales orders, emails) live in K's private
// Google Drive folder "LACASA DOCUMENTS (family)"; links only open for people the folder is shared with.
// Summaries here never carry IC numbers, the unit address, phone numbers or bank account numbers.
import {dayLabel} from './buy.mjs';

const h = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
export const DOCS_FOLDER = 'https://drive.google.com/drive/folders/1Z1XUukT2HPH9mqsTGoTI08HW0BpaPQOG';
// Drive layout (26 Nov): 00 START HERE index doc + 1 Management (MCST), 2 Contractor (I-Niche), 3 Furniture orders, 4 The flat (photos).
export const DOCS_INDEX = 'https://docs.google.com/document/d/1ZSXglr_SOP7K8WQiiwlCDDhOpWJCIQjaBwlpMpIi9Yo/edit';
const D = id => `https://drive.google.com/file/d/${id}/view`;

export const DOCS = [
 {g: 'Purchase (lawyer)', items: [
  {date: '2026-12-03', t: 'Completion letter + notice of transfer (Pertinent Law)', s: 'Purchase completed 3 Dec 2026 (Ka Xuann, sole owner); management and IRAS told of the transfer. Next: property tax due 1 Jan 2027; owner-occupier tax rate to apply in myTax Portal once IRAS sends its letter; CPF for the mortgage on cpf.gov.sg by the 19th of the month before the first instalment; title is kept digitally by SLA. 99-year lease from 13 Sep 2004. Has ID numbers: Drive only.', href: D('1JkcLW-_6xUK1TteLtOYpewqRz2cUNLSA'), kind: 'PDF'},
 ]},
 {g: 'Management (MCST)', items: [
  {date: '2026-11-25', t: 'Renovation deposit receipt', s: 'S$1,000 cash, official receipt S/N 9071, in Ka Xuann\'s name. Covers works 3 to 31 Dec 2026. Keep it to get the deposit back.', href: D('1C6hg2UMVV-I16hJqJ1yFfUSXWzgU5C_c'), kind: 'Photo'},
  {date: '2026-11-25', t: 'Owner\'s email to management', s: 'The seller confirms the buyer and sends the renovation form on our behalf; we take over the application after completion on 3 Dec.', href: D('1RyeM4PO13AZGalR6CNyU5BOw1Xc7Xqhb'), kind: 'Screenshot'},
  {date: '2026-11-25', t: 'Management office hours and contacts', s: 'Mon–Fri 9am–6pm, Sat 9am–1pm, closed Sun and public holidays, lunch 1–2pm. Tel 6469 7405, info@la-casa.com.sg.', href: D('1BqRr_IzMIJk7R8emMz93qTcOtJLeLula'), kind: 'Photo'},
 ]},
 {g: 'Contractor (I-Niche)', items: [
  {date: '2026-12-04', t: 'Newest quotation (going ahead)', s: 'S$20,487; John took S$487 off, final S$20,000. S$10,000 paid 6 Dec. Address and IC hidden.', href: '/files/iniche-quotation-2026-12-04.pdf', kind: 'PDF'},
  {date: '2026-11-23', t: 'Revised quotation (old)', s: 'S$19,035. Address and IC hidden.', href: '/files/iniche-quotation-2026-11-23.pdf', kind: 'PDF'},
  {date: '2026-11-13', t: 'Floor plan (proposed layout)', s: 'The plan used on the Floor plan page.', href: '/files/iniche-floor-plan-2026-11-13.pdf', kind: 'PDF'},
  {date: '2026-11-13', t: 'First quotation (old)', s: 'S$24,100. Replaced by the 23 Nov quote.', href: '/files/iniche-quotation-2026-11-13.pdf', kind: 'PDF'},
 ]},
 {g: 'Furniture, curtains, bedding', items: [
  {date: '2026-12-14', t: 'Ginmit Trading invoice: KS wardrobe handles', s: 'RM30 cash, 14 Dec: 6 AVIO A362 matt black handles (160 mm holes, 220 mm long) at RM5 each. Customer details hidden.', href: '/files/ginmit-handles-invoice-2026-12-14.webp', kind: 'Photo'},
  {date: '2026-12-14', t: 'V Haus sofa full payment receipt', s: 'RM3,200 by Public Bank transfer to V Haus Living, 14 Dec 10:22am, ref 919937: sofa + extra armrest paid in full. Order balance now RM7,188.62 (wardrobe + dining set). Account numbers hidden.', href: '/files/vhaus-sofa-receipt-2026-12-14.webp', kind: 'Photo'},
  {date: '2026-12-13', t: 'Plus Beauty Curtain card slip (invoice 000051)', s: 'RM1,680 by Visa, paid by Mum: 2 curtains (living + KY) + 3 queen bedsheets, one bill. Address, card and bank refs hidden.', href: '/files/plus-beauty-receipt-2026-12-13.webp', kind: 'Photo'},
  {date: '2026-11-22', t: 'Dunlopillo (ANZ Home Furniture) sales order 155571', s: '3 queen mattresses + 3 storage frames, RM19,999. Deposit RM7,999 by bank transfer 22 Nov; balance RM12,000 before delivery (22 Dec). Free: 3 Sleepwell pillows, 3 iCool pillows, 3 protectors. Not cancellable.', href: D('1iNeUFjTV0CBeTosfoG6v0LAizBTBGGa8'), kind: 'Photo'},
  {date: '2026-11-27', t: 'V Haus armrest deposit receipt', s: 'RM100 by Public Bank transfer to V Haus Living, 27 Nov 11:17am, ref 335558.', href: D('1hjGrFARRhGWz0EnUdfuPcjT7SXtgUpo-'), kind: 'Photo'},
  {date: '2026-11-27', t: 'V Haus sales order 03460, updated 27 Nov', s: 'Adds a free-standing 2233 armrest in RU002 (RM300 before GST). Total RM14,843.62 incl. GST. V Haus confirms deposit paid RM4,455 (RM4,355 on 22 Nov + RM100 on 27 Nov); balance RM10,388.62 before delivery.', href: D('11oxqtYo3mBF7hYgi5v3Yyy0pxsIJrnzG'), kind: 'PDF'},
  {date: '2026-11-21', t: 'V Haus sales order 03460, page 1', s: 'LINO table + 6 chairs, ALTO L-shape wardrobe (KX), sofa 2233A in RU002, 2 small pillows. RM14,516.62 incl. GST. Delivery date TBC. Replaced by the 27 Nov update below.', href: D('1TwTh-verNuY1WcE2dIhsoCmk7rCvp_KI'), kind: 'Photo'},
  {date: '2026-11-21', t: 'V Haus sales order 03460, page 2 (terms)', s: 'Deposit non-refundable; full payment before delivery; defects within 3 days of delivery; storage charges after 14 days.', href: D('1PTjicya4RgQih0LloDY0TGhRSNB8XVt3'), kind: 'Photo'},
 ]},
 {g: 'Bathrooms (Heritage / RIGEL)', items: [
  {date: '2026-12-15', t: 'Common toilet: bidet seat water inlet on the wrong side', s: 'Photos sent to Heritage 15 Dec: the angle valve is on the left, the Rigel bidet seat takes water on its right, and the bowl is flush to the wall, so no hose route. Plumber 2nd visit to fix (to-do plumber-2nd).', href: '/files/common-toilet-bidet-inlet-2026-12-15.webp', kind: 'Photo'},
  {date: '2026-12-15', t: 'Bathroom door: Sorento gunmetal hook bar fitted', s: 'Fitted 15 Dec by the plumber. Small holes are visible beside the bar: ask John to fill and touch up.', href: '/files/bathroom-door-hook-bar-2026-12-15.webp', kind: 'Photo'},
  {date: '2026-12-14', t: 'Rigel delivery order DO213337049: toilet exchange', s: '2 × R-WO9030F one-piece WC suite, F-trap, delivered 14 Dec (replaces the wrong WO9030FA). Damage claims to Rigel within 7 working days: by Wed 23 Dec. Address, names and phones hidden.', href: '/files/rigel-toilet-do-2026-12-14.webp', kind: 'Photo'},
  {date: '2026-12-14', t: 'Rigel goods collection request RQ218305117: wrong toilets going back', s: '2 × R-WO9030FA (the wrong model) collected as an exchange, reason non-product defect, not mounted. Between Rigel and Heritage; nothing for us to pay. Address, names and phones hidden.', href: '/files/rigel-return-rq218305117-2026-12-14.webp', kind: 'Photo'},
  {date: '2026-12-11', t: 'Heritage Bathroom delivery order DO55280 (SO58096)', s: 'Fully paid. 2 R-WO9030F toilets (common with SCBD0104RPS bidet seat + L collar), 2 TSME2031 showers, 2 MXB8614 mixers, BC1260 + LV2613, BC7437 + LV7035 (+ chrome stopper), 2 PUW-GM.1006 stoppers, 2 FT-0103 bottle traps, free Tefal 4-pc cookware set. Address, names and phones hidden.', href: '/files/heritage-do55280-2026-12-11.webp', kind: 'Photo'},
  {date: '2026-12-11', t: 'Heritage Lighting delivery order DO29663 (SO31673)', s: 'Fully paid: 1 Youkain YJ-1016 bathroom fan + light (common bathroom). Address, names and phones hidden.', href: '/files/heritage-lighting-do29663-2026-12-11.webp', kind: 'Photo'},
 ]},
 {g: 'Windows (Mr Yap)', items: [
  {date: '2026-12-15', t: 'Window seals balance: S$1,900 PayNow (work done)', s: 'Paid 15 Dec 2:21pm to Mr Yap, ref 2612153015919325. S$100 less than the S$2,000 balance (discount from Mr Yap); with the S$500 deposit, S$2,400 in all. Paid by Mum. Phone and account numbers hidden.', href: '/files/windows-balance-paynow-2026-12-15.webp', kind: 'Screenshot'},
 ]},
 {g: 'Aircon (Daikin, Uncle William)', items: [
  {date: '2026-12-15', t: 'Aircon payment: S$4,600 bank transfer (paid in full)', s: 'Paid 15 Dec 9:39am by bank transfer (UEN) to Extralect Electrical n Plumbing System Pte Ltd (UEN 200307443E), ref 2612153011674253. Matches invoice 2026-1073 (S$4,600). Account number hidden.', href: '/files/aircon-payment-2026-12-15.webp', kind: 'Screenshot'},
  {date: '2026-12-14', t: 'Aircon invoice 2026-1073 (Extralect, Lim Cheng Chuan): S$4,600, job completed', s: '1) Daikin System 3 MKM75ZVMG + 3 × CTKM25ZVMG to 3 rooms, joined to the existing pipes at the new spots: S$3,600. 2) Dismantle 2 Daikin 9,000 BTU wall fan coils, chemical wash (tray + blower), gas top-up, test: S$400. 3) New insulated piping for bedroom 2 to the outdoor unit: S$600. Needed for the Daikin warranty. Address and bank account hidden.', href: '/files/aircon-invoice-2026-1073.webp', kind: 'Photo'},
  {date: '2026-12-14', t: 'Daikin box labels: model + serial numbers (for the warranty)', s: 'Outdoor MKM75ZVMG serial E010340; indoor CTKM25ZVMG × 3, serials E027248, E027259, E027426. iSmile Eco+ System 3, installed 11–14 Dec. Register at ewarranty.daikin.com.sg within 14 days of install.', href: '/files/daikin-labels-2026-12-14.webp', kind: 'Photo'},
  {date: '2026-12-14', t: 'New aircon piping above the ceiling', s: 'Armaflex Class insulated copper pipes + drain hose, seen through the ceiling hole (suggested: access panel there instead of patching).', href: '/files/daikin-piping-2026-12-14.webp', kind: 'Photo'},
 ]},
 {g: 'Gas water heater (Rinnai, CRC)', items: [
  {date: '2026-12-15', t: 'CRC tax invoice + service report C263041: gas heater installed, safe to use', s: 'Customers’ Right Choice Pte Ltd (City Energy’s installer), 15 Dec 10:45am–12:44pm. Rinnai REU2008, serial 26.03-100129. Old Paloma removed; hot water output OK; no gas leak. Statement of Safe to Use under the Gas (Supply) Regulations, gas licence GR/0346/2020. S$600 + 9% GST = S$654, paid by PayNow. Name, contact, address, bank and signature hidden.', href: '/files/crc-gas-heater-install-c263041.webp', kind: 'Photo'},
 ]},
 {g: 'Lighting: LED strips (bought by the electrician, not our money)', items: [
  {date: '2026-12-13', t: 'Starworld invoice CS2612-353: COB LED strip + drivers (for future replacements)', s: 'Bought by John (I-Niche) himself, already in his price: not in our totals. Starworld Lighting (Ros Merah), Taman Johor Jaya, JB, 13 Dec, RM326 cash. Strip: BPCOB-10M-24V-320D-82, COB strip IP20, 24 V, 320 LEDs/m, CRI 80, 8 mm wide, 10 m per pack × 4 (40 m). Drivers (24 V, for COB strip): 3 × 100 W, 3 × 200 W, 1 × 60 W. Colour temperature not on the invoice. Warranty: new LED and/or driver, 1-to-1 exchange. Address hidden.', href: '/files/starworld-led-strip-cs2612-353.webp', kind: 'Photo'},
  {date: '2026-12-13', t: 'Starworld invoice CS2612-354: aluminium strip profiles', s: 'Bought by John himself, not our money. RM468 cash: 13 × 3 m aluminium LED strip casing profile, surface mount, code 0.5-S-1616-SV+WH (16 × 16 mm, silver body, white cover), 39 m in all. Address hidden.', href: '/files/starworld-led-profile-cs2612-354.webp', kind: 'Photo'},
 ]},
 {g: 'The flat', items: [
  {date: '2026-11-25', t: 'Main door (same design as ours)', s: 'Timber door, long pull bar, euro key cylinder: a mortise lock. Used to choose the smart lock.', href: D('14EMdu74yY0HqPhph5pkL0-E49tjeMIir'), kind: 'Photo'},
  {date: '2026-11-25', t: 'Main door lock close-up', s: 'Euro-profile cylinder in a round plate.', href: D('1twaQde1BNY_66dQNXB4bOWEdZbL2OonW'), kind: 'Photo'},
 ]},
];

// 15 Dec (K): who did each job, kept as a record for any future move or repair. Names only, no phone numbers.
export const VENDORS = [
 {g: 'Did work at the flat', items: [
  ['I-Niche Design (John)', 'Main renovation contractor, Dec 2026: tiling + grout, vinyl, painting, glass, doors, bathroom fittings. Final S$20,000 (quote 4 Dec).'],
  ['LCL (plumber, through John)', 'Bathroom fittings + yard robot water point angle valve, Tue 15 Dec.'],
  ['CRC (City Energy installer)', 'Customers’ Right Choice Pte Ltd: Rinnai REU-2008W-RS gas water heater install, Tue 15 Dec, S$654 by PayNow (invoice C263041; old Paloma removed, all checks OK). Kitchen + hot water specialists.'],
  ['Extralect Electrical & Plumbing (Uncle William, Lim Cheng Chuan)', 'Daikin iSmile Eco+ System 3 aircon, 11–14 Dec, S$4,600 (invoice 2026-1073). Also does electrical + plumbing.'],
  ['Mr Yap', 'Window rubber seals, about 15 casement panels, 14–16 Dec, S$2,500. Care tip (K): clean any melted gasket residue with IPA (isopropyl alcohol).'],
  ['Electrician (through John)', 'Lights, sockets, LED strips (Starworld strip + drivers, see Lighting below), Thu 17 Dec.'],
  ['StarHub', '5Gbps fibre + Mesh Wi-Fi (2 × TP-Link HB615), installed Wed 16 Dec.'],
  ['Be Mitey Clean', 'Post-renovation cleaning, whole flat, Tue 22 Dec, S$416.93.'],
  ['Dreame Singapore', 'X50 Ultra robot + water kit install in the yard, Wed 23 Dec.'],
  ['Steigen', 'Halo Mini ceiling drying rack, installed after painting.'],
 ]},
 {g: 'Shops we bought from', items: [
  ['Heritage Bathroom / Rigel', 'Toilets (R-WO9030F), basins, cabinets, showers, mixers; Heritage Lighting: bathroom fan.'],
  ['City Energy (Plaza Singapura)', 'Rinnai gas water heater, 8 Dec.'],
  ['V Haus Living (JB)', 'Sofa, dining set, KX L-shape wardrobe (order 03460).'],
  ['ANZ Home Furniture (JB)', '3 Dunlopillo queen beds + storage frames (order 155571).'],
  ['Audio House', 'LG 75" TV, Panasonic washer + fridge.'],
  ['Plus Beauty Curtain (JB)', 'Curtains (living + KY) + queen bedsheets.'],
  ['Yako Lighting Centre (JB)', 'Legrand Mallia Senses switches, sockets, doorbell switch.'],
  ['Tampoi lighting shop (JB, T0447139)', 'Philips downlights, KDK + Mino fans, pendant.'],
  ['Zhin Heng / Sorento Fullshun (JB)', 'Sorento floor traps, bidet sprays, bathroom accessories, door levers + locks.'],
  ['Starworld Lighting (Ros Merah, JB)', 'LED COB strip, 24 V drivers, aluminium profiles (bought by the electrician).'],
  ['Pertinent Law', 'Purchase lawyer (completed 3 Dec 2026).'],
 ]},
];

// La Casa renovation rules (from the management form + receipt + office notice). Unknowns are marked "ask".
export const RULES = [
 ['Permit', 'Renovation approved 3 Dec to 31 Dec 2026 (deposit receipt). Works past 31 Dec need an extension from management before then.'],
 ['Work hours', 'Mon–Fri 9am–6pm. Sat 9am–1pm. No work on Sundays or public holidays.'],
 ['Hacking (noisy work)', '4, 7 and 8 Dec (moved from 3, 4, 7 Dec on 26 Nov).'],
 ['Works list', 'All works listed on the form with drawings. New works not on the form: tell management first.'],
 ['Deposit', 'S$1,000 cash, paid 25 Nov (receipt S/N 9071). Refunded after the works pass the management check: keep the receipt.'],
 ['After the works', 'Submit the moving-in form to management after completion.'],
 ['Main door', 'Ask before drilling or changing the main door (it may be fire-rated).'],
 ['Office', 'Mon–Fri 9am–6pm, Sat 9am–1pm, lunch 1–2pm, closed Sun and public holidays. Tel 6469 7405, info@la-casa.com.sg.'],
 ['Ask management', 'Lift padding and booking for deliveries, debris disposal, contractor passes and parking, corridor protection.'],
];

export function docsPage() {
 const n = DOCS.reduce((a, g) => a + g.items.length, 0);
 const row = d => `<li><a class="doc-row" href="${h(d.href)}" target="_blank" rel="noopener"><span class="doc-kind">${h(d.kind)}</span><span class="doc-text"><b>${h(d.t)}</b><small>${h(dayLabel(d.date))} · ${h(d.s)}</small></span><span class="doc-open" aria-hidden="true">↗</span></a></li>`;
 return `<section class="doc-page">
${pageHead('docs',{title:'Documents',sub:`${n} receipts, orders, quotes and photos, plus the renovation rules.`,help:['Photos and receipts open from the family Google Drive folder (only for people it is shared with); quotes and plans open here.','To add one: name it "date + who + what + amount", put it in the matching Drive folder (1 Management, 2 Contractor, 3 Furniture orders, 4 The flat), then post it on Progress.']})}<header class="doc-head">
<div class="doc-btns"><a class="button primary doc-folder" href="${DOCS_FOLDER}" target="_blank" rel="noopener">Open the Drive folder ↗</a><a class="button secondary doc-folder" href="${DOCS_INDEX}" target="_blank" rel="noopener">Start-here index ↗</a></div>
</header>
<section class="doc-rules" id="rules" aria-labelledby="rules-h"><h2 id="rules-h">Renovation rules</h2><dl>${RULES.slice(0, 3).map(([k, v]) => `<div><dt>${h(k)}</dt><dd>${h(v)}</dd></div>`).join('')}</dl><details class="doc-rules-more"><summary>${RULES.length - 3} more rules: deposit, main door, office hours</summary><dl>${RULES.slice(3).map(([k, v]) => `<div><dt>${h(k)}</dt><dd>${h(v)}</dd></div>`).join('')}</dl></details></section>
<details class="doc-rules doc-vendors" id="vendors"><summary><b>Who did what</b>: contractors and shops to use again</summary>${VENDORS.map(g => `<h3>${h(g.g)}</h3><dl>${g.items.map(([k, v]) => `<div><dt>${h(k)}</dt><dd>${h(v)}</dd></div>`).join('')}</dl>`).join('')}</details>
${DOCS.map(g => `<section class="doc-group"><h2>${h(g.g)}</h2><ol class="doc-list">${g.items.map(row).join('')}</ol></section>`).join('')}
</section>`;
}
