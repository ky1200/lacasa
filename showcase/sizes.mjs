import {pageHead} from './ui.mjs';
import {PLAN, ROOM_SIZES, ROOM_SIZES_TOTAL} from './plan-data.mjs';
// /sizes: the real sizes of what the family bought, ordered or already owns, in one place (K, 5 Dec:
// "where can i find the measurements of the things we bought? i want a page just for it").
// cm = width × depth × height unless the line says otherwise. "Check" = not on the order or receipt yet.
const h = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));

export const SIZES = [
 {g: 'Bought or ordered', items: [
  {t: 'TV: LG 75QNED86 (75")', room: 'Living', size: '167.7 W × 96.5 H × 3.1 D cm (without stand)', n: 'Wall mount VESA 400 × 300. Bracket and install by LG.'},
  {t: 'Fridge: Panasonic NR-BX471HWK', room: 'Kitchen', size: '68.6 W × 69.5 D × 179 H cm', n: 'Space is 75 × 75 × 183 cm: about 4 cm above the fridge, check the top gap Panasonic asks for.'},
  {t: 'Washer: Panasonic NA-24VDW1 (12 kg)', room: 'Yard', size: '59.6 W × 58.5 D × 84.5 H cm', n: 'Add room behind for the hoses and in front for the door.'},
  {t: 'Robot vacuum dock: Dreame X50 Ultra', room: 'Yard', size: '34 W × 45.7 D × 59 H cm', n: 'Leave about 5 cm each side and a clear path in front.'},
  {t: 'Drying rack: Steigen Halo Mini', room: 'Yard ceiling', size: 'About 120 × 40 cm (estimate)', n: 'Holds 35 kg. Check the real size at the install (31 Dec).'},
  {t: 'Sofa: V Haus 2233A, RU002 Almond + extra armrest', room: 'Living', size: '270 L × 130 D × 107 H cm (order sheet); drawn 268 × 135 on the plan', n: 'Delivery requested Mon 21 Dec.'},
  {t: 'Dining table: V Haus LINO T160', room: 'Dining', size: '160 × 90 cm', n: '6 chairs C9060. January stock.'},
  {t: 'Wardrobe: V Haus ALTO L-shape (KX)', room: 'KX', size: '6 ft + 6 ft long (about 183 + 183 cm), 9 ft high (about 274 cm)', n: 'Measured on site 5 Dec. KX left wall about 163 cm.'},
  {t: 'Beds: 3 × Dunlopillo queen mattress + storage frame', room: 'KY, KX, KS', size: 'Mattress 152 × 190 cm. Frame about 160 × 200 cm, 41 cm high (check with ANZ)', n: 'Mattress thickness: KY Carlton 30 cm, KX + KS Richmond 38 cm. Bed top about 71 cm (KY) / 79 cm (KX, KS). Delivery Tue 22 Dec.'},
  {t: 'Toilets: 2 × RIGEL R-WO9030F rimless one-piece, S-trap (Heritage, ordered 6 Dec; common with bidet seat)', room: 'Both bathrooms', size: 'about 65 × 37 × 75 cm; S-trap 3–10 inch', n: 'Setting-out: common about 100 mm, master about 240 mm.'},
  {t: 'Water dispenser: LG PuriCare WD518AN', room: 'Kitchen counter', size: 'Check the size in the manual', n: 'Needs a socket on the counter and a water point under the sink.'},
 ]},
 {g: 'Chosen, not bought yet', items: [
  {t: 'Common bathroom vanity: RIGEL R-BC1260 + LV2613 basin (Heritage, ordered 6 Dec)', room: 'Common bath', size: 'about 60 W × 45 D cm', n: 'Wall needs about 63 cm.'},
  {t: 'Master bathroom vanity: RIGEL R-BC7437 + LV7035 basin (Heritage, ordered 6 Dec)', room: 'Master bath', size: '70 W × 50 D cm', n: 'Check walking space in front and the door swing.'},
  {t: 'Shower sets: RIGEL TSME2031 × 2 (Heritage, ordered 6 Dec)', room: 'Both bathrooms', size: 'Check the RIGEL spec sheet (rain head height 195–210 cm)', n: ''},
  {t: 'Bathroom fan: Youkain YJ-668H 36"', room: 'Common bath', size: '91 cm across, 26 cm drop', n: 'Room about 1.5 m wide needed.'},
  {t: 'Floor fan: Dyson AM07', room: 'KX', size: '19 cm base, 100 cm high', n: ''},
  {t: 'Corner fan: Fanco 16" (kitchen only)', room: 'Kitchen', size: '16" = 41 cm across', n: ''},
 ]},
 {g: 'Already owned, moving in', items: [
  {t: 'KY desk', room: 'KY', size: '177 × 80 cm', n: 'Check if the legs come off for the delivery route.'},
  {t: 'KY chair: SIHOO M57', room: 'KY', size: 'Wheel base about 60 cm', n: 'Leave 75–90 cm behind the desk.'},
  {t: 'Ceiling fan: KDK F40GP (from the living room)', room: 'KY', size: '100 cm across', n: ''},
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
${pageHead('sizes', {title: 'Sizes', sub: `Real sizes of ${n} things we bought, chose or own. Measurements of the flat are on the <a href="/check">To-do list</a>.`, help: ['cm = width × depth × height unless the line says otherwise.', '"Check" means the size is not on the order or receipt yet.']})}
${roomSizesTable()}
${SIZES.map(g => `<section class="sz-group"><h2>${h(g.g)}</h2><ol class="sz-list">${g.items.map(row).join('')}</ol></section>`).join('')}
<section class="sz-group" id="plan"><h2>Every piece on the floor plan, with size choices</h2><p class="sz-note">Floor space (width × depth). The same list is on the <a href="/plan">Floor plan</a>: tap a piece to switch its size.</p>
${planSizeGroups().map(g => `<details class="sz-room-box"><summary>${h(g.room.name)} <small>${g.items.length}</small></summary><ol class="sz-list">${g.items.map(it => `<li class="sz-row"><div class="sz-top"><b>${h(it.name)}</b></div><ul class="sz-opts">${it.sizes.map(z => `<li><span>${h(z.n)}</span><b>${cm(z.w)} × ${cm(z.d)} cm</b>${z.price ? `<small>${h(z.price)}</small>` : ''}${z.note ? `<small>${h(z.note)}</small>` : ''}${z.href ? `<a href="${h(z.href)}" target="_blank" rel="noopener">Shop ↗</a>` : ''}</li>`).join('')}</ul></li>`).join('')}</ol></details>`).join('')}
</section>
</section>`;
}
