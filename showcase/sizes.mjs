import {pageHead} from './ui.mjs';
import {PLAN, ROOM_SIZES, ROOM_SIZES_TOTAL} from './plan-data.mjs';
// /sizes: the real sizes of what the family bought, ordered or already owns, in one place (K, 5 Dec:
// "where can i find the measurements of the things we bought? i want a page just for it").
// cm = width × depth × height unless the line says otherwise. "Check" = not on the order or receipt yet.
const h = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));

export const SIZES = [
 {g: 'Arriving soon (check the route and the spot)', items: [
  {t: 'TV: LG 75QNED86 (75")', room: 'Living', size: '167.7 W × 96.5 H × 3.1 D cm (without stand)', n: 'Audio House delivery Mon 21 Dec 11am–4pm. Wall mount VESA 400 × 300; bracket and install by LG.'},
  {t: 'Fridge: Panasonic NR-BX471HWKS (416 L)', room: 'Kitchen', size: '68.6 W × 69.5 D × 179 H cm', n: 'Audio House delivery Mon 21 Dec 11am–4pm. Space is 75 × 75 × 183 cm: about 4 cm above the fridge.'},
  {t: 'Washer: Panasonic NA-24VDW1 (12 kg)', room: 'Yard', size: '59.6 W × 58.5 D × 84.5 H cm', n: 'Audio House delivery Mon 21 Dec 11am–4pm. Add room behind for the hoses and in front for the door.'},
  {t: 'Sofa: V Haus 2233A, RU002 Almond + extra armrest', room: 'Living', size: '270 L × 130 D × 107 H cm (order sheet); drawn 268 × 135 on the plan', n: 'Delivery Tue 22 Dec (with the KX wardrobe). Report any defect to V Haus by Fri 25 Dec.'},
  {t: 'Beds: 3 × Dunlopillo queen mattress + storage frame', room: 'KY, KX, KS', size: 'Mattress 152 × 190 cm. Frame about 160 × 200 cm, 41 cm high (check with ANZ)', n: 'Delivery Tue 22 Dec. Mattress thickness: KY Carlton 30 cm, KX + KS Richmond 38 cm. Bed top about 71 cm (KY) / 79 cm (KX, KS).'},
  {t: 'Robot vacuum dock: Dreame X50 Ultra', room: 'Yard', size: '34 W × 45.7 D × 59 H cm', n: 'Installed (K, 24 Dec). Keep about 5 cm each side and a clear path in front.'},
  {t: 'Wardrobe: V Haus ALTO L-shape (KX)', room: 'KX', size: '6 ft + 6 ft long (about 183 + 183 cm), 9 ft high (about 274 cm)', n: 'Delivery + install Tue 22 Dec (with the sofa). KX left wall about 163 cm.'},
  {t: 'Drying rack: Steigen Halo Mini', room: 'Yard ceiling', size: 'About 120 × 40 cm (estimate)', n: 'Install Thu 31 Dec 9am (confirmed). Holds 35 kg. Check the real size at the install.'},
  {t: 'Dining table: V Haus LINO T160', room: 'Dining', size: '160 × 90 cm', n: '6 chairs C9060. Delivery Tue 22 Dec (rushed). Pendant hangs 75–85 cm above the table.'},
 ]},
 {g: 'Fitted or installed', items: [
  {t: 'Toilets: 2 × RIGEL R-WO9030F rimless one-piece, F-trap (floor outlet)', room: 'Both bathrooms', size: 'about 65 × 37 × 75 cm; outlet 3–10 inch from the wall', n: 'Fitted Tue 15 Dec. Setting-out: common about 100 mm, master about 240 mm.'},
  {t: 'Common bathroom vanity: RIGEL R-BC1260 + LV2613 basin', room: 'Common bath', size: 'about 60 W × 45 D cm', n: 'Fitted Tue 15 Dec. Basin rim about 88 cm.'},
  {t: 'Master bathroom vanity: RIGEL R-BC7437 + LV7035 basin', room: 'Master bath', size: '70 W × 50 D cm', n: 'Fitted Tue 15 Dec. Basin rim about 82 cm.'},
  {t: 'Shower sets: RIGEL TSME2031 × 2 (1050 mm bar)', room: 'Both bathrooms', size: 'Rain head about 195 cm (master) to 210 cm (common)', n: 'Fitted Tue 15 Dec. Master set: plumber 2nd visit to fix it.'},
  {t: 'Living ceiling fan: KDK K12UC 48" with LED', room: 'Living', size: '48" = about 122 cm across', n: 'Electrician fits it (final fix Thu 17 Dec).'},
  {t: 'Kitchen fan: Mino 3B 16" (SG bracket)', room: 'Kitchen', size: '16" = about 41 cm across', n: 'Electrician fits it.'},
  {t: 'Dining pendant: YH009 48W linear, 100 cm', room: 'Dining', size: '100 cm long', n: 'Hang 75–85 cm above the table.'},
  {t: 'Common bathroom fan + light: Youkain YJ-1016', room: 'Common bath', size: 'Check the box', n: 'Fits between the shower and the door.'},
  {t: 'Water dispenser: LG PuriCare WD518AN (rental)', room: 'Kitchen counter', size: 'about 17 W × 49 D cm', n: 'Needs a socket on the counter and a water point under the sink.'},
 ]},
 {g: 'Still to choose or buy', items: [
  {t: 'Master bathroom mirror cabinet: IKEA ENHET (KX to buy)', room: 'Master bath', size: '60 W × 17 D × 75 H cm', n: 'Mirror centre about 145 cm. Fit after buying (John or ourselves).'},
  {t: 'Common bathroom mirror cabinet: IKEA ENHET', room: 'Common bath', size: '60 W × 17 D × 75 H cm', n: 'Mirror bottom 115–120 cm.'},
  {t: 'KY wardrobe: IKEA KLEPPSTAD sliding (decide after the beds, 22 Dec)', room: 'KY', size: '117 W × 55 D × 176 H cm', n: 'Overlaps the desk by about 35 cm: 80 cm or narrower if it does not fit.'},
  {t: 'KX fan + purifier: Dyson TP10 (KX to decide)', room: 'KX', size: 'about 22 × 22 cm base, about 105 cm high (check)', n: 'Floor tower, nothing above the bed.'},
 ]},
 {g: 'Already owned, moving in', items: [
  {t: 'KY desk', room: 'KY', size: '177 × 80 cm', n: 'Check if the legs come off for the delivery route.'},
  {t: 'KY chair: SIHOO M57', room: 'KY', size: 'Wheel base about 60 cm', n: 'Leave 75–90 cm behind the desk.'},
  {t: 'Ceiling fan: KDK F40GP (from the old home)', room: 'KY', size: '100 cm across', n: ''},
 ]},
];

const cm = mm => { const v = mm / 10; return Number.isInteger(v) ? String(v) : v.toFixed(1); };
// Every piece on the floor plan with all its size choices (the plan is the source; K, 5 Dec: "more measurements
// all like KY wardrobe and the choices of the KY table").
export function planSizeGroups() {
 return PLAN.rooms.map(r => ({room: r, items: PLAN.items.filter(i => i.room === r.id && i.kind !== 'wifi' && (i.sizes ?? []).length)})).filter(g => g.items.length);
}

const esc = x => String(x).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'})[c]);
// Room sizes in sq ft and m², shared by /sizes, /plan and /check.
export function roomSizesTable(id = 'room-sizes') {
 const order = ['kx', 'ks', 'ky', 'living', 'dining', 'kitchen', 'master-bath', 'common-bath', 'hall', 'entrance', 'hs', 'yard'];
 const rows = order.map(k => ROOM_SIZES.find(r => r.id === k)).filter(Boolean);
 return `<section class="room-sizes" id="${esc(id)}"><h2>Room sizes</h2><table class="rs-table"><thead><tr><th scope="col">Room</th><th scope="col">sq ft</th><th scope="col">m²</th></tr></thead><tbody>${rows.map(r => `<tr><th scope="row">${esc(r.name)}<small>${esc(r.shape)}</small></th><td><b>${r.sqft}</b></td><td>${r.m2}</td></tr>`).join('')}</tbody><tfoot><tr><th scope="row">All rooms</th><td><b>${ROOM_SIZES_TOTAL.sqft}</b></td><td>${ROOM_SIZES_TOTAL.m2}</td></tr></tfoot></table><p class="rs-note">Floor space inside the walls, from the floor plan (about ±3%). The flat is 980 sq ft on paper because that counts the walls too.</p></section>`;
}

export function sizesPage() {
 const n = SIZES.reduce((a, g) => a + g.items.length, 0);
 const row = d => `<li class="sz-row"><div class="sz-top"><b>${h(d.t)}</b><span class="sz-room">${h(d.room)}</span></div><p class="sz-size">${h(d.size)}</p>${d.n ? `<p class="sz-note">${h(d.n)}</p>` : ''}</li>`;
 return `<section class="sz-page">
${pageHead('sizes', {title: 'Sizes', sub: `Room sizes, then the real sizes of ${n} things: what arrives next first, then what is fitted, still to buy, and already owned.`, help: ['cm = width × depth × height unless the line says otherwise.', '"Check" means the size is not on the order or receipt yet.']})}
${roomSizesTable()}
${SIZES.map(g => `<section class="sz-group"><h2>${h(g.g)}</h2><ol class="sz-list">${g.items.map(row).join('')}</ol></section>`).join('')}
<section class="sz-group" id="plan"><h2>Every piece on the floor plan, with size choices</h2><p class="sz-note">Floor space (width × depth). The same list is on the <a href="/plan">Floor plan</a>: tap a piece to switch its size.</p>
${planSizeGroups().map(g => `<details class="sz-room-box"><summary>${h(g.room.name)} <small>${g.items.length}</small></summary><ol class="sz-list">${g.items.map(it => `<li class="sz-row"><div class="sz-top"><b>${h(it.name)}</b></div><ul class="sz-opts">${it.sizes.map(z => `<li><span>${h(z.n)}</span><b>${cm(z.w)} × ${cm(z.d)} cm</b>${z.price ? `<small>${h(z.price)}</small>` : ''}${z.note ? `<small>${h(z.note)}</small>` : ''}${z.href ? `<a href="${h(z.href)}" target="_blank" rel="noopener">Shop ↗</a>` : ''}</li>`).join('')}</ul></li>`).join('')}</ol></details>`).join('')}
</section>
</section>`;
}
