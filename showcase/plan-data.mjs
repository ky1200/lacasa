// LaCasa floor plan (/plan). All positions and sizes are in millimetres (mm).
// Origin (0,0) = top-left corner of the plan image. x goes right, y goes down.
// The image is John's UPDATED I-Niche proposed layout plan (sent by K on 26 Nov 2026; the title block still says
// 13 Nov), registered onto the 13 Nov drawing (same walls; 4.58 × upscale, cleaned) and cropped to the drawing
// only (no title block, no address). Change from 13 Nov: KY's door moved from the top of the 745 mm passage
// (beside KS's wall) to its bottom, so the passage is now part of KY; the main bedroom gets a study desk.
// Scale: measured from the plan's own dimension lines at 300 dpi:
//   1650 mm = 303 px, 3150 = 581, 2825 = 522, 3680 = 678, 9150 = 1691, 1450 = 269, 2800 = 515, 1275 = 234
//   => 5.42 mm per pixel (all within ±0.5%). The contractor notes "actual dimension to be verified on site".
//
// To move or add things: change `items` or `points` below (defaults), or drag them on /plan
// (saved in D1 visit_notes as p:i:<item id> = "x,y,rotation,size" and p:pts:<type> = "x,y;x,y").
// Do not rename item ids once live (saved positions use them).
import {BUY} from './buy-plan.mjs';

export const PLAN = {
 img: '/images/plan/iniche-plan-updated-2026-11-26.webp',
 imgW: 2480, imgH: 2280, mmPerPx: 5.42, // => 13,442 × 12,358 mm
 source: 'John’s updated I-Niche layout plan (received 26 Nov 2026, scale 1:100): KY’s door is now at the end of the short passage by KS’s wall. The scale is set from the plan’s own dimension lines, so sizes are good to about ±5 cm. The contractor’s note: actual sizes to be checked on site (3 Dec).',
 // Room boxes (x, y, width, height). A room can have more than one box (L-shaped rooms).
 // Room owners confirmed by K on 21 Nov: KY = bedroom 3, KS = bedroom 2, KX = main bedroom.
 rooms: [
  {id: 'ky', name: 'KY room (bedroom 3)', short: 'KY', boxes: [[2300,1490,3260,2590],[4790,4100,730,980]]},
  {id: 'ks', name: 'KS room (bedroom 2)', short: 'KS', boxes: [[5600,1520,3000,3530]]},
  {id: 'kx', name: 'KX room (main bedroom)', short: 'KX', boxes: [[540,4120,4210,1630],[2510,5750,2240,2300]]},
  {id: 'living', name: 'Living room', short: 'Living', boxes: [[8640,2010,3800,4060]]},
  {id: 'dining', name: 'Dining', short: 'Dining', boxes: [[8860,6070,3580,2180]]},
  {id: 'kitchen', name: 'Kitchen', short: 'Kitchen', boxes: [[7480,9020,3520,1800],[8860,8270,2140,750]]},
  {id: 'yard', name: 'Yard', short: 'Yard', boxes: [[5930,9020,1550,1800]]},
  {id: 'common-bath', name: 'Common bathroom', short: 'Common bath', boxes: [[4790,6250,2020,1750]]},
  {id: 'master-bath', name: 'Master bathroom', short: 'Master bath', boxes: [[380,1360,1840,2650]]},
  {id: 'hall', name: 'Hallway', short: 'Hall', boxes: [[4790,5090,3850,1140]]},
  {id: 'hs', name: 'Household shelter', short: 'Shelter', boxes: [[6960,6250,1850,2730]]},
  {id: 'entrance', name: 'Entrance', short: 'Entrance', boxes: [[11040,8270,1400,3040]]},
 ],
 // Walls for the Wi-Fi estimate and the gap-to-wall lines: [x1, y1, x2, y2, type].
 // c = concrete or brick wall, p = new partition (board + rockwool), h = household shelter (thick concrete), g = glass (the new kitchen sliding door).
 // Kitchen (checked 26 Nov against the plan): galley kitchen, sink counter backs onto the dining wall; the only way in is the ~0.9 m gap
 // beside the entrance, where the new glass sliding door (E2) goes. The main door sits at y 11285 (the recess below it is outside the flat).
 walls: [
  [380,1360,380,5750,'c'],[380,1360,2220,1360,'c'],[2280,1360,2280,4120,'c'],[2280,1460,5580,1460,'c'],
  [5580,870,5580,5310,'c'],[5580,1500,8620,1500,'c'],[8620,1980,8620,5070,'c'],[6610,5070,8620,5070,'c'],[5850,4170,5850,5090,'c'],
  [8620,1980,12470,1980,'c'],[12470,1980,12470,11285,'c'],
  [2280,4100,4820,4100,'p'],[4770,4100,4770,5250,'p'],
  [380,5750,2490,5750,'c'],[2490,5040,2490,8080,'c'],[2490,8080,4770,8080,'c'],[4770,6180,4770,8080,'c'],
  [4770,6230,5960,6230,'c'],[6830,6230,6830,8020,'c'],[4770,8020,6830,8020,'c'],[5910,8020,5910,10840,'c'],
  [6940,6230,8830,6230,'h'],[8830,6230,8830,9000,'h'],[6940,9000,8830,9000,'h'],[6940,6230,6940,9000,'h'],
  [8830,8250,11020,8250,'c'],[5910,10840,11020,10840,'c'],[11020,8250,11020,9047,'c'],[5910,9000,6940,9000,'c'],
  [11020,9940,11020,11285,'c'],[11020,11285,12470,11285,'c'],[380,4060,1190,4060,'c'],
  [11020,9047,11020,9940,'g'],
 ],
 // Furniture and devices. w = width (x), d = depth (y) before rotation. r = rotation in degrees (0, 90, 180, 270).
 // sizes: choices the family can switch between on /plan. buy: to-buy items (prices and picks come from /buy).
 // research: topic id in showcase/research.mjs. est: true = size not confirmed (shown as "about").
 // Size choices can carry: note, price (text), href (product page), img (photo on the panel).
 // Prices seen 21 Nov 2026. A family member can also type a custom size on /plan.
 items: [
  // ---------- KY room (bedroom 3) ----------
  {id: 'ky-bed', name: 'KY bed', room: 'ky', mattress: 300, kind: 'bed', x: 4800, y: 2420, r: 0, sizes: [{n: 'Queen mattress 152 × 190.5', w: 1520, d: 1905}, {n: 'Queen storage frame, about 160 × 200 (estimate)', w: 1600, d: 2000}], buy: ['ky-bed', 'ky-mattress'], research: 'beds', note: 'Dunlopillo Carlton 30 cm on a Dunlopillo storage frame with KHJ60 headboard (delivery 22 Dec). Frame outside size not confirmed yet: pick the frame size to check space. Tip: with the head against the top wall, the desk chair gets about 95 cm of space.'},
  {id: 'ky-desk', name: 'KY desk (Secretlab MAGNUS Pro)', room: 'ky', kind: 'desk', x: 2690, y: 3110, r: 270, sizes: [
   {n: 'XL 177 × 80 (current desk size)', w: 1770, d: 800, price: 'From S$999 (was S$1,118)', href: 'https://secretlab.sg/products/magnus-pro', img: '/images/research/secretlab-magnus-pro.webp'},
   {n: 'XXL 196.8 × 80', w: 1968, d: 800, price: 'From S$1,249', href: 'https://secretlab.sg/products/magnus-pro', img: '/images/research/secretlab-magnus-pro.webp'},
   {n: 'Regular 150 × 70', w: 1500, d: 700, price: 'From S$899 (was S$998)', href: 'https://secretlab.sg/products/magnus-pro', img: '/images/research/secretlab-magnus-pro.webp'},
   {n: 'Compact 120 × 70', w: 1200, d: 700, price: 'From S$899', href: 'https://secretlab.sg/products/magnus-pro', img: '/images/research/secretlab-magnus-pro.webp'},
  ], research: 'rooms', note: 'Left wall, wardrobe to the KS wall: about 214 cm.'},
  {id: 'ky-chair', name: 'KY chair (SIHOO M57)', room: 'ky', kind: 'chair', x: 3520, y: 3110, r: 90, sizes: [{n: 'SIHOO M57 (owned)', w: 600, d: 600, note: 'Base 60 cm across; seat 53 × 50 cm; 124 cm tall (HipVan listing)', img: '/images/research/sihoo-m57.webp', href: 'https://www.hipvan.com/products/sihoo-m57-ergonomic-chair-black'}], note: 'Owned. Leave 75–90 cm behind the desk.'},
  {id: 'ky-wardrobe', name: 'KY wardrobe', room: 'ky', kind: 'wardrobe', x: 2555, y: 1710, r: 270, sizes: [
   {n: 'IKEA GURSKEN 49 × 55', w: 494, d: 550, price: 'S$89.90', href: 'https://www.ikea.com/sg/en/p/gursken-wardrobe-light-beige-50503292/', img: '/images/research/ikea-gursken-wardrobe.webp', note: '185.7 cm tall. Used before; fits all KY clothes.'},
   {n: 'IKEA SMÅSTAD/PLATSA 60 × 42', w: 600, d: 420, price: 'S$230', href: 'https://www.ikea.com/sg/en/p/smastad-platsa-wardrobe-white-light-green-with-2-clothes-rails-s09555415/', img: '/images/research/ikea-smastad-platsa-wardrobe.webp', note: '181 cm tall, only 42 cm deep, 2 clothes rails.'},
   {n: 'IKEA BRIMNES 2-door 78 × 50', w: 780, d: 500, price: 'S$199', href: 'https://www.ikea.com/sg/en/p/brimnes-wardrobe-with-2-doors-white-20400479', img: '/images/research/ikea-brimnes-wardrobe-2-door.webp', note: '190 cm tall.'},
   {n: 'IKEA KLEPPSTAD 2-door 79 × 55', w: 790, d: 550, price: 'S$149', href: 'https://www.ikea.com/sg/en/p/kleppstad-wardrobe-with-2-doors-white-10437237/', img: '/images/research/ikea-kleppstad-2-door.webp', note: '176 cm tall. Some owners say it feels cheap; fix it to the wall.'},
   {n: 'IKEA KLEPPSTAD sliding doors 117 × 55 (K, 9 Dec)', w: 1170, d: 550, h: 1760, price: 'S$239', href: 'https://www.ikea.com/sg/en/p/kleppstad-wardrobe-with-sliding-doors-white-30437241/', img: '/images/research/ikea-kleppstad-sliding-117.webp', note: '176 cm tall, sliding doors (no space needed in front). On the left wall it runs about 35 cm into the 177 cm desk: move the desk to the bottom wall, or choose 80 cm or less.'},
  ], research: 'rooms', note: 'K picked the KLEPPSTAD sliding (117 cm) on 9 Dec. Left wall is about 259 cm: 117 + the 177 cm desk is 294 cm, so both do not fit on that wall. Hinged doors need about 50 cm in front; sliding doors need none.', buy: ['ky-wardrobe']},
  // ---------- KS room (bedroom 2) ----------
  {id: 'ks-bed', name: 'KS bed', room: 'ks', mattress: 380, kind: 'bed', x: 7620, y: 2500, r: 90, sizes: [{n: 'Queen mattress 152 × 190.5', w: 1520, d: 1905}, {n: 'Queen storage frame, about 160 × 200 (estimate)', w: 1600, d: 2000}], buy: ['ks-bed', 'ks-mattress'], research: 'beds', note: 'Dunlopillo Richmond 38 cm on a Dunlopillo storage frame with KHJ44 headboard (delivery 22 Dec). Frame outside size not confirmed yet.'},
  {id: 'ks-desk', name: 'KS study desk', room: 'ks', kind: 'desk', x: 8320, y: 3800, r: 90, s: 1, sizes: [
   {n: 'IKEA ALEX 100 × 48', w: 1000, d: 480, price: 'S$179', href: 'https://www.ikea.com/sg/en/p/alex-desk-white-30473559/', img: '/images/research/ikea-alex-desk-100.webp'},
   {n: 'IKEA LAGKAPTEN/ALEX 120 × 60', w: 1200, d: 600, price: 'S$178.90', href: 'https://www.ikea.com/sg/en/p/lagkapten-alex-desk-white-stained-oak-effect-white-s89416963/', img: '/images/research/ikea-lagkapten-alex-120.webp'},
   {n: 'IKEA ALEX 132 × 58', w: 1320, d: 580, price: 'S$239', href: 'https://www.ikea.com/sg/en/p/alex-desk-white-60483439/'},
   {n: 'IKEA LAGKAPTEN/ALEX 140 × 60', w: 1400, d: 600, price: 'S$278.80', href: 'https://www.ikea.com/sg/en/p/lagkapten-alex-desk-white-s79521605/', img: '/images/research/ikea-lagkapten-alex-140.webp'},
  ], research: 'rooms', note: 'Typical study desks are 100 to 140 cm wide and 48 to 60 cm deep. Pick a size or type a custom one.', buy: ['ks-desk']},
  {id: 'ks-chair', name: 'KS chair', room: 'ks', kind: 'chair', x: 7620, y: 3800, r: 270, sizes: [
   {n: 'IKEA MARKUS 62 × 60', w: 620, d: 600, price: 'S$199', href: 'https://www.ikea.com/sg/en/p/markus-office-chair-vissle-dark-grey-50261151/', img: '/images/research/ikea-markus-chair.webp', note: 'Popular office chair; seat 53 × 47 cm.'},
   {n: 'SIHOO M57 60 × 60', w: 600, d: 600, price: 'From S$339 (HipVan)', href: 'https://www.hipvan.com/products/sihoo-m57-ergonomic-chair-black', img: '/images/research/sihoo-m57.webp', note: 'Same as KY’s chair.'},
   {n: 'IKEA FLINTAN 71 × 71', w: 710, d: 710, price: 'S$69.90', href: 'https://www.ikea.com/sg/en/p/flintan-office-chair-beige-50492203/', img: '/images/research/ikea-flintan-chair.webp', note: 'Budget chair with a wide base.'},
  ], research: 'rooms', buy: ['ks-chair']},
  {id: 'ks-wardrobe', name: 'KS: old built-in wardrobe (kept)', room: 'ks', kind: 'wardrobe', add: true, x: 8200, y: 4770, r: 180, sizes: [
   {n: 'IKEA PAX / FORSAND 150 × 60 × 201 cm', w: 1500, d: 600, price: 'S$610', href: 'https://www.ikea.com/sg/en/p/pax-forsand-wardrobe-white-white-s19500696/', img: '/images/buy/ikea-pax-forsand-150-white.webp', note: '10-year guarantee; also 236 cm tall.'},
   {n: 'IKEA BRIMNES 3-door 117 × 50', w: 1170, d: 500, price: 'S$299', href: 'https://www.ikea.com/sg/en/p/brimnes-wardrobe-with-3-doors-white-10407928/', img: '/images/buy/ikea-brimnes-3-door.webp', note: '190 cm tall, one mirror door.'},
   {n: 'IKEA KLEPPSTAD 3-door 117 × 55', w: 1170, d: 550, price: 'S$199', href: 'https://www.ikea.com/sg/en/p/kleppstad-wardrobe-with-3-doors-white-80441759/', img: '/images/research/ikea-kleppstad-3-door.webp', note: '176 cm tall.'},
   {n: 'IKEA KLEPPSTAD 2-door 79 × 55', w: 790, d: 550, price: 'S$149', href: 'https://www.ikea.com/sg/en/p/kleppstad-wardrobe-with-2-doors-white-10437237/', img: '/images/research/ikea-kleppstad-2-door.webp', note: '176 cm tall.'},
  ], research: 'rooms', note: 'K, 5 Dec: the old built-in wardrobe stays (not hacked).'},
  // ---------- KX room (main bedroom) ----------
  {id: 'kx-bed', name: 'KX bed', room: 'kx', mattress: 380, headboard: false, kind: 'bed', x: 3760, y: 7150, r: 90, sizes: [{n: 'Queen mattress 152 × 190.5', w: 1520, d: 1905}, {n: 'Queen storage frame, about 160 × 200 (estimate)', w: 1600, d: 2000}], buy: ['kx-bed', 'kx-mattress'], research: 'beds', note: 'Dunlopillo Richmond 38 cm on a Dunlopillo storage frame, no headboard (delivery 22 Dec). Frame outside size not confirmed yet (the ANZ order only says queen, 41 cm high, no headboard, colour Picco PC 151-14): ask ANZ. Mattress 152 × 190 cm, 38 cm thick; bed top about 79 cm.'},
  {id: 'common-toilet', name: 'Common bathroom toilet', room: 'common-bath', kind: 'toilet', x: 5560, y: 6800, r: 270, est: true, sizes: [
   {n: 'RIGEL Gallant one-piece R-WO9030FA-HKM (pick, S$525): about 70 × 38 cm', w: 380, d: 700},
   {n: 'RIGEL slim-tank one-piece R-WO8056F (S$525): about 66 × 37 cm', w: 370, d: 660},
   {n: 'RIGEL two-piece rimless R-WC9030F (S$380): about 70 × 38 cm', w: 380, d: 700},
   {n: 'Short one-piece (compact models): about 62 × 36 cm', w: 360, d: 620},
   {n: 'Wall-hung bowl + concealed cistern R-WH9030BP (S$885): bowl about 52 × 36 cm, frame needs a boxed-out wall', w: 360, d: 520},
  ], buy: ['common-bath-rigel-gallant-one-piece'], research: 'bathroom', note: 'Same spot as now (floor outlet stays). Keep at least 60 cm clear in front (dashed) and about 20 cm from the bowl to each side wall. Setting-out (wall to outlet centre): about 100 mm (John, 4 Dec). Bowl size is an estimate.'},
  {id: 'common-vanity', name: 'Common bathroom vanity', room: 'common-bath', rim: 890, kind: 'basin', x: 6450, y: 7745, r: 180, sizes: [
   {n: 'RIGEL R-BC1260 dark brown + LV2613 basin, 60 cm (bought 6 Dec, Heritage S$488): 60 × 45 cm', w: 600, d: 450},
   {n: 'RIGEL R-BC0201, 70 cm, 2 drawers (S$620): 70 × 45 cm', w: 700, d: 450},
   {n: 'RIGEL R-BC1260, 60 cm, 1 drawer (S$500): 60 × 45 cm', w: 600, d: 450},
   {n: 'RIGEL R-BC1407, 60 cm (S$560): 60 × 45 cm', w: 600, d: 450},
   {n: 'Heritage 60 cm PVC cabinet + mirror bundle (S$599): about 60 × 46 cm', w: 600, d: 460},
  ], buy: ['common-bath-basin-cabinet-304-stainless'], research: 'bathroom', note: 'Against the bottom wall in the old basin spot, between the half-height shower wall and the side wall. Sizes from RIGEL’s product data (width × depth). 70 cm fits if that wall is 70 cm or more: measure on 3 Dec. Wall-hung: leave the floor clear for mopping.'},
  {id: 'master-toilet', name: 'Master bathroom toilet', room: 'master-bath', kind: 'toilet', x: 940, y: 2780, r: 270, est: true, sizes: [
   {n: 'RIGEL Gallant one-piece R-WO9030FA-HKM (pick, S$525): about 70 × 38 cm', w: 380, d: 700},
   {n: 'RIGEL slim-tank one-piece R-WO8056F (S$525): about 66 × 37 cm', w: 370, d: 660},
   {n: 'RIGEL two-piece rimless R-WC9030F (S$380): about 70 × 38 cm', w: 380, d: 700},
   {n: 'Short one-piece (compact models): about 62 × 36 cm', w: 360, d: 620},
   {n: 'Wall-hung bowl + concealed cistern R-WH9030BP (S$885): bowl about 52 × 36 cm, frame needs a boxed-out wall', w: 360, d: 520},
  ], buy: ['master-bath-rigel-gallant-one-piece'], research: 'bathroom', note: 'Same spot as now. The door swings in near the basin, so a shorter toilet leaves more room. Keep 60 cm clear in front (dashed). Setting-out: about 240 mm (John, 4 Dec). Bowl size is an estimate.'},
  {id: 'master-basin', name: 'Master bathroom vanity', room: 'master-bath', rim: 800, kind: 'basin', x: 806, y: 3574, r: 270, sizes: [
   {n: 'RIGEL R-BC7437 dark brown + LV7035 basin, 70 cm (bought 6 Dec, Heritage S$718): 70 × 50 cm, check the door swing', w: 700, d: 500},
   {n: 'RIGEL R-BC1407, 60 cm (S$560): 59 × 44.5 cm', w: 590, d: 445},
   {n: 'RIGEL R-BC0201, 60 cm, 2 drawers (S$620): 59 × 44.5 cm', w: 590, d: 445},
   {n: 'RIGEL R-BC7437, 70 cm (S$760): 70 × 50 cm, check the door swing', w: 700, d: 500},
  ], buy: ['master-bath-vanity'], research: 'bathroom', note: 'New vanity (K, 24 Nov), against the left wall below the toilet. The door swings close by: 45 to 50 cm deep is the most this spot takes. Sizes from RIGEL product data.'},

  {id: 'kx-vhaus-wardrobe', name: 'KX V Haus L-shape wardrobe (ordered)', room: 'kx', kind: 'lwardrobe', x: 1500, y: 5180, r: 270, sizes: [
   {n: 'Earlier plan: 188 cm along the bottom wall + 112.5 cm on the left wall, 60 cm deep', w: 1125, d: 1880, t: 600},
   {n: 'Order sheet: 6 ft + 6 ft (183 + 183 cm), 60 cm deep', w: 1830, d: 1830, t: 600},
  ], buy: ['kx-v-haus-l-wardrobe'], research: 'vhaus', note: 'V Haus ALTO L-shape, 9 ft tall, ordered 22 Nov. Goes in the old wardrobe corner. V Haus measures on Tue 8 Dec; the left wall here is only about 163 cm, so the 6 ft + 6 ft on the order sheet needs checking. Needs a power point inside for the LED strips.'},
  {id: 'kx-vanity', name: 'KX study / vanity desk', room: 'kx', kind: 'desk', x: 3700, y: 4330, r: 0, sizes: [
   {n: 'IKEA MALM 120 × 41', w: 1200, d: 410, price: 'S$99', href: 'https://www.ikea.com/sg/en/p/malm-dressing-table-white-40355409/', img: '/images/research/ikea-malm-dressing-table.webp', note: 'Dressing table that also works as a desk; long drawer.'},
   {n: 'IKEA SYVDE 100 × 48', w: 1000, d: 480, price: 'S$249', href: 'https://www.ikea.com/sg/en/p/syvde-dressing-table-white-00439562/', img: '/images/research/ikea-syvde-dressing-table.webp'},
   {n: 'IKEA HEMNES 100 × 50', w: 1000, d: 500, price: 'S$539', href: 'https://www.ikea.com/sg/en/p/hemnes-dressing-table-white-10355670/', img: '/images/research/ikea-hemnes-dressing-table.webp', note: 'Solid wood.'},
   {n: 'IKEA BRIMNES 70 × 42', w: 700, d: 420, price: 'S$99.90', href: 'https://www.ikea.com/sg/en/p/brimnes-dressing-table-white-90355421/', img: '/images/research/ikea-brimnes-dressing-table.webp', note: 'Smallest.'},
  ], research: 'rooms', buy: ['kx-vanity']},
  {id: 'kx-stool', name: 'KX stool', room: 'kx', kind: 'stool', x: 3700, y: 4800, r: 0, sizes: [
   {n: 'IKEA KYRRE 42 × 48', w: 420, d: 480, price: 'S$25', href: 'https://www.ikea.com/sg/en/p/kyrre-stool-birch-80420040/', img: '/images/research/ikea-kyrre-stool.webp', note: 'Birch, 45 cm high.'},
   {n: 'IKEA MARIUS 40 × 40', w: 400, d: 400, price: 'S$5.90', href: 'https://www.ikea.com/sg/en/p/marius-stool-black-00162380/', img: '/images/research/ikea-marius-stool.webp', note: '45 cm high; slides under the table.'},
  ], research: 'rooms', buy: ['kx-stool']},
  // ---------- Living, dining ----------
  // New id (21 Nov evening) so the new default applies: back on the bedroom 2 wall, facing the TV, open end by the window.
  {id: 'living-sofa-l', name: 'V Haus sofa (one armrest, open end)', room: 'living', h: 1070, kind: 'sofa', x: 9420, y: 3320, r: 270, sizes: [{n: 'Open end by the window (268 × 135)', w: 2680, d: 1350, flip: true}, {n: 'Open end to the dining side (268 × 135)', w: 2680, d: 1350}], buy: ['living-l-shape-4-seat'], research: 'vhaus', note: 'V Haus 2233A, ordered 22 Nov: a straight sofa with the armrest on one end only; the other end has no armrest and an extra seat cushion instead, so it is open to sit or lie on from the side. Real size from V Haus (23 Nov): 268 × 135 cm.'},
  {id: 'living-coffee-table', name: 'Coffee table (undecided)', room: 'living', kind: 'ctable', add: true, x: 10340, y: 3700, r: 90, s: 3, sizes: [
   {n: 'IKEA LACK 90 × 55', w: 900, d: 550, price: 'S$39.90', href: 'https://www.ikea.com/sg/en/p/lack-coffee-table-black-brown-20352987/', img: '/images/research/ikea-lack-coffee-90.webp'},
   {n: 'IKEA HOLMERUD 90 × 55', w: 900, d: 550, price: 'S$79.90', href: 'https://www.ikea.com/sg/en/p/holmerud-coffee-table-dark-brown-80541419/', img: '/images/research/ikea-holmerud-coffee.webp', note: 'Shelf underneath.'},
   {n: 'IKEA ÄMMARYD 98 × 59', w: 980, d: 590, price: 'S$99.90', href: 'https://www.ikea.com/sg/en/p/aemmaryd-coffee-table-white-10609120/', img: '/images/research/ikea-ammaryd-coffee.webp'},
   {n: 'IKEA ÖRTRÄSK 110 × 68', w: 1100, d: 680, price: 'S$219', href: 'https://www.ikea.com/sg/en/p/oertraesk-coffee-table-brown-ash-veneer-90635846/', img: '/images/research/ikea-ortrask-coffee.webp', note: 'Ash veneer; a common middle size.'},
   {n: 'IKEA LACK 118 × 78', w: 1180, d: 780, price: 'S$69.90', href: 'https://www.ikea.com/sg/en/p/lack-coffee-table-black-brown-80352951/', img: '/images/research/ikea-lack-coffee-118.webp'},
   {n: 'IKEA UGGLERUM 130 × 65', w: 1300, d: 650, price: 'S$199', href: 'https://www.ikea.com/sg/en/p/ugglerum-coffee-table-walnut-veneer-80627979/', img: '/images/research/ikea-ugglerum-coffee.webp', note: 'Walnut veneer.'},
   {n: 'IKEA VITTSJÖ round Ø75', w: 750, d: 750, round: true, price: 'S$69.90', href: 'https://www.ikea.com/sg/en/p/vittsjoe-coffee-table-light-beige-glass-50604347/', img: '/images/research/ikea-vittsjo-coffee.webp', note: 'Round glass top.'},
  ], note: 'Not decided yet. Keep about 40 to 45 cm between the sofa and the table, and a clear walkway past it. A common guide is a table about two thirds as long as the sofa.'},
  // Extra pieces the family can add or remove on /plan (add: true, on: false = hidden until added).
  {id: 'living-recliner', name: 'Single recliner (La-Z-Boy type)', room: 'living', kind: 'recliner', free: true, add: true, on: false, x: 10700, y: 5450, r: 270, sizes: [
   {n: 'La-Z-Boy Cody 10T, fabric 100 × 101', w: 1000, d: 1010, price: 'S$899 (was S$1,799), Harvey Norman', href: 'https://www.harveynorman.com.sg/furniture-en/living-room/recliner-chairs/la-z-boy-cody-10t-iclean-pet-friendly-fabric-rocker-recliner-charcoal.html', img: '/images/research/la-z-boy-cody-10t.webp', note: 'iClean pet-friendly fabric (wipes clean). Leather version S$1,399.'},
   {n: 'La-Z-Boy Wayland 10T, fabric 102 × 101', w: 1020, d: 1010, price: 'S$1,259 (was S$1,799), Harvey Norman', href: 'https://www.harveynorman.com.sg/furniture-en/living-room/recliner-chairs/la-z-boy-wayland-10t-iclean-pet-friendly-fabric-rocker-recliner-platinum.html', img: '/images/research/la-z-boy-wayland-10t.webp', note: 'Plush pillow-top back and one-piece chaise seat.'},
   {n: 'La-Z-Boy Rowan 10T, 86 × 97', w: 860, d: 970, price: 'S$2,169 (was S$3,099), Harvey Norman', href: 'https://www.harveynorman.com.sg/furniture-en/living-room/recliner-chairs/la-z-boy-rowan-10t-rocker-recliner-black.html', img: '/images/research/la-z-boy-rowan-10t.webp', note: 'Slimmest of the three.'},
  ], note: 'Prices and sizes from Harvey Norman on 23 Nov (Black Friday Comes Early, to 26 Nov). Sizes are with the chair upright. The dashed part shows the footrest out (about 60 cm, estimate); rocker recliners also need about 15 cm behind to rock and recline. Turn it to face the TV.'},
  {id: 'living-mahjong', name: 'Mahjong table + 4 chairs', room: 'living', kind: 'mjtable', add: true, on: false, x: 11300, y: 3700, r: 0, sizes: [
   {n: 'Folding table 80 × 80, with 4 chairs (about 180 × 180)', w: 1800, d: 1800, t: 800},
   {n: 'Automatic table 90 × 90, with 4 chairs (about 200 × 200)', w: 2000, d: 2000, t: 900},
   {n: 'Table only 80 × 80 (folded chairs stored)', w: 800, d: 800, t: 800},
  ], note: 'Sizes include the chairs pulled in a little; players need about 50 cm behind each chair to sit down. Square 80 to 90 cm is the usual mahjong size; automatic tables are heavier and need a power point. Use it in the living room or move it to the dining area.'},
  // Bought 2 Dec (Audio House): LG 75QNED86BSA. One size only, so an older saved size can't show a TV that was not bought.
  {id: 'living-tv', name: 'TV: LG 75" QNED86 (bought)', room: 'living', kind: 'tv', x: 12360, y: 3400, r: 90, sizes: [
   {n: 'LG 75" QNED86 Mini LED (bought 2 Dec)', w: 1677, d: 31, h: 965, img: '/images/buy/lg-75qned86b.webp', note: '167.7 × 96.5 cm, 3.1 cm deep without stand (LG). LG mounts it on the bare wall with its bracket: no TV feature wall.'},
  ], buy: ['living-lg-oled-evo-c6'], research: 'tv-kitchen', note: 'Bought 2 Dec at Audio House. Wall-mounted by LG above the built-in TV console; the wall stays bare (no feature wall).'},
  // Speakers (28 Nov): Apple TV 4K (4th gen) + tvOS 27.2 drives 4 HomePods as surround: a matched pair in front, a matched pair behind.
  // Fronts on the TV console ends, either side of the screen (Apple: within 25 cm of the wall, either side of the TV).
  // Rears behind the sofa near its two ends, on small wall shelves about 110 cm up (or on the sofa back table if it is added).
  {id: 'living-homepod-l', name: 'HomePod front left', tag: 'L', room: 'living', kind: 'speaker', model: 'homepod', elev: 550, x: 12200, y: 2450, r: 0, sizes: [{n: 'HomePod (2nd gen) 14.2 × 16.8 cm', w: 142, d: 142, h: 168}], buy: ['living-homepod-2nd-gen-front'], note: 'On the left end of the TV console, beside the screen. Needs a socket at the console. Apple: keep it within 25 cm of the wall. Fronts and rears each work as a matched pair with the Apple TV 4K (4th gen).'},
  {id: 'living-homepod-r', name: 'HomePod front right', tag: 'R', room: 'living', kind: 'speaker', model: 'homepod', elev: 550, x: 12200, y: 4350, r: 0, sizes: [{n: 'HomePod (2nd gen) 14.2 × 16.8 cm', w: 142, d: 142, h: 168}], buy: ['living-homepod-2nd-gen-front'], note: 'On the right end of the TV console, beside the screen. Needs a socket at the console.'},
  {id: 'living-mini-l', name: 'HomePod mini rear left', tag: 'RL', room: 'living', kind: 'speaker', model: 'mini', elev: 1100, x: 8700, y: 2300, r: 0, sizes: [{n: 'HomePod mini 2, 9.8 × 8.4 cm', w: 98, d: 98, h: 84}], buy: ['living-homepod-mini-2-back'], note: 'Behind the sofa near the window end, a little above ear height: on a small wall shelf about 110 cm up (IKEA BURHULT 59 × 20 cm, S$4.90), or on the sofa back table if you add it. Needs a socket behind the sofa (tell I-Niche on 3 Dec).'},
  {id: 'living-mini-r', name: 'HomePod mini rear right', tag: 'RR', room: 'living', kind: 'speaker', model: 'mini', elev: 1100, x: 8700, y: 4600, r: 0, sizes: [{n: 'HomePod mini 2, 9.8 × 8.4 cm', w: 98, d: 98, h: 84}], buy: ['living-homepod-mini-2-back'], note: 'Behind the sofa near the dining end, same height as the left one. Needs a socket behind the sofa.'},
  // Behind-the-sofa table like K's photo (28 Nov): optional, to see if it is worth pulling the sofa off the wall.
  {id: 'living-sofa-table', name: 'Sofa back table (idea)', room: 'living', kind: 'console', add: true, on: false, x: 8740, y: 3450, r: 270, sizes: [
   {n: 'Sofa length, 268 × 20 cm (custom)', w: 2680, d: 200, h: 1000, note: 'Top just under the sofa back, like the photo. Carpenter or V Haus (ask Jason) to make; cable hole + charging socket.'},
   {n: 'Shorter, 200 × 20 cm', w: 2000, d: 200, h: 1000, note: 'Leaves the ends free; speakers still fit on it.'},
   {n: 'Wider shelf, 268 × 25 cm', w: 2680, d: 250, h: 1000, note: 'Room for a lamp or plant; the sofa moves out 5 cm more.'},
  ], note: 'The sofa has to come about 22 cm off the wall for this (table + 2 cm gap): about 22 cm less room in front, and the sofa is that much closer to the TV. Tap "Make room" below to see it.'},
  {id: 'dining-table', name: 'LINO dining table + 4 chairs', room: 'dining', kind: 'table', x: 10500, y: 7400, r: 90, sizes: [{n: 'Table 160 × 90 cm', w: 1600, d: 900}], buy: ['dining-v-haus-lino-dining'], research: 'vhaus', note: 'LINO table 160 × 90 cm, 6 C9060 walnut chairs (ordered 22 Nov; chair size to check). With chairs pulled out it needs about 240 × 230 cm.'},
  {id: 'kx-dyson', name: 'KX: Dyson AM07 tower fan (on the floor)', room: 'kx', kind: 'tower', x: 4550, y: 5950, r: 0, sizes: [{n: 'AM07, 19 cm base, 100 cm high', w: 190, d: 190}], note: 'Nothing above KX bed (K). Needs a socket.'},
  // ---------- Kitchen and yard ----------
  {id: 'kitchen-fridge', name: 'Fridge: Panasonic NR-BX471HWKS (bought)', room: 'kitchen', kind: 'fridge', x: 10020, y: 10400, r: 180, sizes: [
   {n: 'Panasonic NR-BX471HWKS 416 L (bought 2 Dec)', w: 686, d: 695, h: 1790, img: '/images/buy/panasonic-nr-bx471hwks-416l-black.webp', note: '68.6 × 69.5 × 179 cm, matte black steel, freezer at the bottom, auto ice maker.'},
  ], buy: ['fridge'], research: 'tv-kitchen', note: 'Bought 2 Dec at Audio House. The space is 75 W × 75 D × 183 H cm, so about 4 cm is left above it: check the top gap in the Panasonic manual.'},
  {id: 'kitchen-water', name: 'LG PuriCare WD518AN water dispenser (bought)', room: 'kitchen', kind: 'dispenser', x: 9300, y: 10470, r: 180, sizes: [{n: 'WD518AN 16.8 × 48.5', w: 168, d: 485, img: '/images/research/lg-wd518an.webp', note: 'On the countertop. 16.8 cm wide, 41.8 cm tall, 48.5 cm deep with the drip tray (COURTS); LG lists 40 cm deep without it. Needs a water inlet and a power point nearby.'}], research: 'tv-kitchen'},
  {id: 'kitchen-fan', name: 'Kitchen: Fanco wall/ceiling fan', room: 'kitchen', kind: 'cfan', free: true, x: 7650, y: 9200, r: 315, est: true, sweep: 90, reach: 4000, sizes: [{n: '16" corner fan (about 45 cm)', w: 450, d: 450, img: '/images/buy/fanco-dc-dono-16-corner-fan-wall-or-ceiling-mount-remote-837335.webp', note: 'Mounted high in a corner (wall or ceiling). Size not listed by the shop; drawn as the 16" blade.'}], buy: ['kitchen-fan'], research: 'tv-kitchen', note: 'Swings 90° side to side (Electromart listing). The shop does not give how far the air reaches; the fan-shaped area is drawn to about 4 m as an estimate. Use Aim to point it.'},
  {id: 'yard-washer', name: 'Washer: Panasonic 12 kg (bought)', room: 'yard', kind: 'washer', x: 7045, y: 10470, r: 180, sizes: [{n: 'Panasonic NA-24VDW1 12 kg, 59.6 × 58.5 × 84.5 cm', w: 596, d: 585, h: 845, img: '/images/buy/panasonic-12-kg-with-autodose-and-auto-clean-3f0960.webp'}], buy: ['washer'], note: 'Bought 2 Dec at Audio House. The W/M spot on the I-Niche plan, beside the yard counter. Front-load: leave about 60 cm in front to open the door.'},
  {id: 'robot-dock', name: 'Robot dock: Dreame X50 Ultra (bought)', room: 'yard', kind: 'dock', x: 6290, y: 10530, r: 180, sizes: [{n: 'Dreame X50 Ultra dock 34 × 45.7 × 59 cm', w: 340, d: 457, h: 590, img: '/images/buy/dreame-x50-ultra-robot-vacuum-mop-water-kit.webp'}], buy: ['kitchen-robot-vacuum-mop'], note: 'Bought 2 Dec. The water kit needs the yard water point and floor drain; Dreame installs it after the final clean.'},
  // Bought 2 Dec: Steigen Halo Mini, fixed to the concrete ceiling after painting. Size drawn about right (approx.).
  {id: 'yard-steigen', name: 'Steigen Halo Mini drying rack (bought)', room: 'yard', kind: 'dryrack', x: 6480, y: 9700, r: 90, sizes: [{n: 'Ceiling rack, about 120 × 40 cm (approx.)', w: 1200, d: 400, img: '/images/buy/steigen-halo-mini-ai-drying-1716f9.webp'}], buy: ['kitchen-steigen-solar-mini-drying'], note: 'On the yard ceiling (screwed into the concrete, no plywood), installed after painting. Drawn about 120 × 40 cm: the real size is set at installation.'},
  // QH Racking quote 2 Dec: L-shape, 1500 + 1200 long, 50 cm deep, 183 cm high. Drawn in the household shelter (the storeroom).
  {id: 'hs-racks', name: 'Storeroom racks (left by the previous owner)', room: 'hs', kind: 'racks', x: 7753, y: 7200, r: 0, sizes: [{n: '1200 + 1500 long × 50 cm deep, 183 cm high', w: 1200, d: 1500, t: 500, h: 1830, img: '/images/buy/qh-ml-boltless-l-shape-rack.webp'}], note: 'Drawn in the household shelter, corner at the back. QH installs after the final clean; keep clear of the shelter door and vents.'},
  // ---------- Wi-Fi (see research: fibre comes in at the DB box by the entrance) ----------
  {id: 'wifi-main', name: 'Main router: TP-Link HB615 (StarHub), living TV wall', room: 'living', kind: 'wifi', x: 12150, y: 4350, r: 0, sizes: [{n: 'In use', w: 200, d: 200}, {n: 'Not used', w: 200, d: 200}], wifi: true, note: 'The fibre point (ONT) is at the living room TV wall (K, 4 Dec). Apple TV plugs in by cable.'},
  {id: 'wifi-atlas-2', name: 'Second HB615 (StarHub mesh), KY desk, wired by Cat6', room: 'ky', kind: 'wifi', wired: true, x: 3350, y: 1700, r: 0, sizes: [{n: 'In use', w: 200, d: 200}, {n: 'Not used', w: 200, d: 200}], wifi: true, note: 'Cat6 from the TV wall to KY\'s desk (the only LAN cable, 4 Dec): plug it into this node (wired backhaul), then the PC into the node\'s other port.'},
  {id: 'wifi-atlas-1', name: 'Linksys MX4200 (owned, optional)', room: 'living', kind: 'wifi', x: 12100, y: 4800, r: 0, s: 1, sizes: [{n: 'In use', w: 180, d: 180}, {n: 'Not used', w: 180, d: 180}], wifi: true, note: 'Owned spare. Linksys can\'t join the StarHub mesh; if a room is weak, add a 3rd HB615.'},
 ],
 // Points: draft positions to show the idea. Set the real ones on 3 Dec.
 pointTypes: [
  {id: 'light', name: 'Downlight', layer: 'lights', spec: {model: 'Philips Meson 5" 13W (on the to-buy list)', lm: '900 lm (3000K) or 960 lm (4000K)', beam: 110, src: 'Philips / Signify spec sheets'}},
  {id: 'fan', name: 'Ceiling fan', layer: 'lights', spec: {model: 'KY: KDK F40GP 100 cm. Living: 7-blade fan with light (model TBC)', sweep: 1000, air: '155 m³/min, air speed 220 m/min, 10 speeds', light: 'LED light; KDK does not publish its brightness. 31 W fan only, 50 W with the light.', beam: 120, src: 'KDK Singapore product page'}},
  {id: 'socket', name: 'Socket', layer: 'power'},
  {id: 'switch', name: 'Switch', layer: 'power'},
  {id: 'lan', name: 'LAN port', layer: 'net'},
  {id: 'tp', name: 'Fibre point (TP)', layer: 'net'},
 ],
 points: {
  light: [[9500,2700],[11500,2700],[9500,3800],[11500,3800],[9500,4900],[11500,4900],[9500,5900],[11500,5900],[3000,2000],[4900,2000],[3950,3700],[1500,4800],[3600,4700],[3630,7750],[5400,7550]],
  fan: [[3930,2780],[10650,3450]], // K, 4 Dec: KY = the KDK F40GP, living = a big 7-blade fan; KX + KS + dining have no ceiling fan
  socket: [], switch: [], lan: [], tp: [[12250, 4250]],
 },
  // Ceiling height used for light pools (estimate until measured on 3 Dec; the living room has a false ceiling).
 ceilingMm: 2600, workMm: 750,
 // TV viewing: SMPTE recommends the screen fills about 30° of view, THX about 40° (36° to 40°).
 tvView: {smpte: 30, thx: 40, headMm: 500, sofa: 'living-sofa-l'},
 // Wi-Fi estimate (like the predictive heatmaps in NetSpot or Hamina, much simpler):
 // signal = power − free-space loss − wall losses. dbm = about 20 dBm router power minus about 6 dB for a phone's
 // weaker antenna, body and furniture. Power and wall losses are typical values, not measured.
 wifi: {
  bands: {
   '5': {name: '5 GHz (fast)', mhz: 5500, dbm: 14, loss: {c: 12, p: 6, h: 30, g: 3}},
   '2.4': {name: '2.4 GHz (reach)', mhz: 2437, dbm: 12, loss: {c: 8, p: 4, h: 22, g: 2}},
  },
  levels: [
   {min: -50, name: 'Excellent', colour: '#1d4ed8'},
   {min: -60, name: 'Very good', colour: '#3b82f6'},
   {min: -67, name: 'Good (video calls, 4K)', colour: '#7cc0f5'},
   {min: -75, name: 'Fair (browsing)', colour: '#f2c94c'},
   {min: -200, name: 'Weak', colour: '#e5533d'},
  ],
 },
};

// ---------- Layouts ----------
// '' = the family plan (shared). 'designer' = Claude's recommended layout (view only, can be copied).
// 'ky' / 'kx' / 'ks' = each person's own saved version (keys p:ky:i:<id>, p:ky:pts:<type>); anything a
// person has not changed falls back to the family plan.
export const PEOPLE = ['ky', 'kx', 'ks'];
export const LAYOUTS = [
 {id: '', name: 'Family plan', short: 'Family'},
 {id: 'designer', name: 'Designer’s pick', short: 'Designer’s pick'},
 {id: 'ky', name: 'KY’s layout', short: 'KY'},
 {id: 'kx', name: 'KX’s layout', short: 'KX'},
 {id: 'ks', name: 'KS’s layout', short: 'KS'},
];
export const layoutOf = raw => LAYOUTS.some(l => l.id && l.id === raw) ? raw : '';
export const prefixOf = layout => PEOPLE.includes(layout) ? `p:${layout}:` : 'p:';

// Designer's pick (Claude, 24 Nov 2026). Values use the saved formats: item "x,y,rotation,size[,on]", points "x,y;x,y".
// Items not listed keep their defaults. Draft until the real walls, windows and points are seen on 3 Dec.
export const DESIGNER = {
 items: {
  'ky-bed': '4540,2400,90,1', 'ky-desk': '2720,3175,270,0', 'ky-chair': '3420,3560,90,0', 'ky-wardrobe': '2580,1760,270,0', 'wifi-atlas-2': '2520,2460,0,0',
  'ks-bed': '7580,2410,90,1', 'ks-desk': '5860,3400,270,0', 'ks-chair': '6420,3560,90,0', 'ks-wardrobe': '7830,4755,180,0,1',
  'kx-bed': '3750,6970,90,1', 'kx-vhaus-wardrobe': '1500,5180,270,0', 'kx-vanity': '3700,4340,0,0', 'kx-stool': '3700,4800,0,0',
  'living-sofa-l': '9335,3450,270,0', 'living-coffee-table': '10810,3450,0,6,1', 'living-tv': '12360,3400,90,0',
  'living-recliner': '10700,5450,270,0,0', 'living-mahjong': '11300,3700,0,0,0', 'dining-table': '10500,7250,90,0', 'kitchen-fridge': '10020,10400,180,0',
 },
 points: {
  light: '10100,2800;11650,2800;10100,4150;11650,4150;10100,5450;11650,5450;9500,7250;11500,7250;5900,5650;7700,5650;11700,9600;8300,10000;9300,10000;10300,10000;6700,9700;5400,7550;1300,2200;1300,3300;2850,3150;4300,3700;3200,2000;5950,3400;7300,3750;1800,4700;3700,4850;3700,5950',
  fan: '4150,2400;10650,3450',
  socket: '2340,2600;2340,3700;5520,3270;5620,3150;8580,3270;4730,7830;4730,6100;3700,4160;12420,3000;12420,3850;8680,4900;8680,2150;12420,7400;8400,10790;9750,10790;10020,10810;6450,10800;6000,9300;11500,9250',
  switch: '4790,3980;5540,3340;6320,5000;8580,3340;4720,5200;4730,7900;8700,5700;11050,11300;8600,9100',
  lan: '2340,3200;12420,3450',
  tp: '12250,4250',
 },
 // Why each choice. Shown on /plan under "Designer's pick: the reasons".
 rooms: [
  {room: 'ky', title: 'KY room', why: [
   'Bed head on the solid wall shared with KS, not under the window: quieter, no draught or morning sun on the face, and the door opens fully without hitting the bed.',
   'Desk (177 cm) on the left wall, pushed down towards the door. The chair rolls into the open floor below the bed, so there is about 70 cm to sit and get up.',
   'Monitor faces the wall with the window at the side: no sun glare on the screen and no bright window behind the head on video calls.',
   'Desk light sits over the front edge of the desk, not behind the chair, so it does not reflect in the monitor.',
   'Fan between the bed foot and the desk: cools both, and no wind straight on the face when sleeping.',
   'HB615 on the desk, wired to the TV wall by the Cat6; the PC plugs into the HB615.',
  ]},
  {room: 'ks', title: 'KS room', why: [
   'Bed head on the solid wall shared with the living room, long side along the window.',
   'The old built-in wardrobe is hacked away (KS, 24 Nov). A new IKEA wardrobe (KS chooses the model; shown: PAX 150 cm) goes on the same wall in the far corner, away from the door, with about 60 cm in front to open the doors.',
   'Study desk (IKEA ALEX 100 × 48) on the left wall, ending before the door swing. The chair rolls into the space below the bed.',
   'Fan over the middle of the bed towards the foot. KS has no fan point now, so it must be added during the reno.',
  ]},
  {room: 'kx', title: 'KX room (main bedroom)', why: [
   'Bed head on the right wall: the only way a queen storage frame fits with walking space on both long sides and a clear door swing.',
   'That wall backs onto the common toilet. Ask for a quiet dual-flush cistern, and keep the bed about 5 cm off the wall.',
   'V Haus L wardrobe in the old wardrobe corner: about 188 cm along the bottom wall and 112.5 cm on the left. V Haus measures on 8 Dec.',
   'Vanity on the KY partition wall, facing into the room. Its light is in front of the face, so no shadows for make-up.',
   'Fan over the middle of the bed towards the foot; sockets and a 2-way switch at the bedside.',
  ]},
  {room: 'living', title: 'Living room', why: [
   'Sofa back on the KS wall, centred on the TV, open end by the window. Eye to screen is about 3.2 m.',
   'At 3.2 m a 65" TV fills about 25° of view; the 30° guide (SMPTE) needs 75" to 77". Shown: LG OLED B5 77" (S$3,254 at Electromart, the same price as the 65" C6), 172.9 cm wide with about 18 cm spare each side on the 210 cm wall.',
   'Round coffee table 75 to 90 cm, about 43 cm from the sofa: easy to reach, no corners in the walkway.',
   'Six downlights in two rows, not straight above heads on the sofa and not in front of the screen, plus one ceiling fan over the coffee table.',
   'Sockets each side of the TV with a LAN port behind it, and a socket at each sofa end (lamp, phones, a recliner later).',
  ]},
  {room: 'dining', title: 'Dining', why: [
   'Fan with light over the table centre; two downlights at the sides light the walkway.',
   'One socket on the right wall near the table for steamboat or an automatic mahjong table.',
  ]},
  {room: 'kitchen', title: 'Kitchen, yard, hall and entrance', why: [
   'Three downlights in a row over the front of the counter, so the body does not shade the worktop. Add an LED strip under the wall cabinets.',
   'Sockets for the counter, the WD518AN water dispenser and the fridge. Robot dock socket low in the yard near the floor drain.',
   'Two hall lights and one at the entrance, a switch by the main door, and a socket by the DB box for the router.',
  ]},
 ],
 // To check on site on 3 Dec with I-Niche and the electrician (G3), before walls are painted and ceilings closed.
 reno: [
  'Ceiling fan points with a strong support: KS (new) and living room (new; the false ceiling needs a wood support above the board). Check the KY, KX and dining points.',
  'One Cat6 cable from the TV wall (fibre point) to the KY desk.',
  'At each bed: a double socket and a 2-way switch for the room light, so the light can be turned off from bed.',
  'KY desk: 2 double sockets about 15 cm above the desk top (PC, 2 screens, speakers, chargers). KS desk: 1 double socket.',
  'TV wall: 2 double sockets and the LAN port behind the screen, at TV height, so no cables show.',
  'TV wall (D1): plywood backing for a 77" TV bracket, with the screen middle at about seated eye level.',
  'Kitchen: power point inside a wall cabinet for an under-cabinet LED strip; water point and socket for the WD518AN.',
  'Light colour: 3000K warm white in the bedrooms, living and dining; 4000K in the kitchen, bathrooms and yard. Matches the warm modern look.',
  'Curtain tracks: only if the living curtains hang from the false ceiling, ask for a wood strip above the board first (screws do not hold in board alone). Concrete ceilings need nothing.',
  'Yard: socket about 30 cm off the floor for the robot vacuum dock.',
  'Common bathroom (behind the KX bed): quiet dual-flush cistern; ask if the pipes on that wall can be wrapped.',
  'Light switches on the handle side of each door, at the same height as the existing switches.',
 ],
};

const itemIds = new Set(PLAN.items.map(i => i.id)), typeIds = new Set(PLAN.pointTypes.map(t => t.id));
// Keys the /api/plan endpoint accepts: p:i:<id>, p:pts:<type>, and the same with a person prefix (p:ky:i:<id>).
export function planKey(key) {
 const m = /^p:(?:(ky|kx|ks):)?(i|pts):(.+)$/.exec(key);
 if (!m) return null;
 const layout = m[1] ?? '';
 if (m[2] === 'i' && itemIds.has(m[3])) return {kind: 'item', id: m[3], layout};
 if (m[2] === 'pts' && typeIds.has(m[3])) return {kind: 'points', type: m[3], layout};
 return null;
}
const MAX = 20000;
export function validPlanValue(spec, value) {
 if (value === '') return true;
 if (spec.kind === 'item') {
  // "x,y,rotation,size[,on]" where on is 1 or 0 (added or removed, only for add: true items) and size is a choice number or a custom size "c<width>x<depth>" in mm (100 to 4000).
  const m = /^(-?\d{1,5}),(-?\d{1,5}),(\d{1,3}),(\d|c(\d{3,4})x(\d{3,4}))(,([01]))?$/.exec(value);
  if (!m) return false;
  const x = Number(m[1]), y = Number(m[2]), r = Number(m[3]), it = PLAN.items.find(i => i.id === spec.id);
  // Corner fans aim in 45° steps; everything else turns in 90° steps.
  // Free items (recliner, corner fan) turn to any whole degree; everything else turns in 90° steps.
  if (it.free ? r > 359 : r % 90 || r > 270) return false;
  if (!(x >= 0 && x <= MAX && y >= 0 && y <= MAX)) return false;
  if (m[7] && !it.add) return false; // on/off only for items the family can add or remove
  if (m[5]) {const w = Number(m[5]), d = Number(m[6]); return !it.wifi && w >= 100 && w <= 4000 && d >= 100 && d <= 4000;}
  return Number(m[4]) < it.sizes.length;
 }
 if (value === 'none') return true; // all points of this type removed
 if (value.length > 3000) return false;
 return value.split(';').every(p => {const m = /^(\d{1,5}),(\d{1,5})$/.exec(p); return !!m && Number(m[1]) <= MAX && Number(m[2]) <= MAX;});
}
// The saved values a layout uses, as family-style keys (p:i:<id>, p:pts:<type>).
export function layoutValues(v = {}, layout = '') {
 if (layout === 'designer') return {...Object.fromEntries(Object.entries(DESIGNER.items).map(([k, x]) => [`p:i:${k}`, x])), ...Object.fromEntries(Object.entries(DESIGNER.points).map(([k, x]) => [`p:pts:${k}`, x]))};
 const fam = Object.fromEntries(Object.entries(v).filter(([k]) => /^p:(i|pts):/.test(k)));
 if (!PEOPLE.includes(layout)) return fam;
 const own = `p:${layout}:`;
 for (const [k, x] of Object.entries(v)) if (k.startsWith(own)) fam[`p:${k.slice(own.length)}`] = x;
 return fam;
}
// Saved state merged over the defaults.
export function planState(v = {}, layout = '') {
 if (layout) v = layoutValues(v, layout);
 const items = PLAN.items.map(i => {
  const m = /^(-?\d+),(-?\d+),(\d+),(\d|c(\d{3,4})x(\d{3,4}))(,([01]))?$/.exec(v[`p:i:${i.id}`] ?? '');
  const base = {...i, s: i.s ?? 0, c: null, on: i.on ?? true};
  if (!m) return base;
  const pos = {x: Number(m[1]), y: Number(m[2]), r: Number(m[3]), ...(m[8] && i.add ? {on: m[8] === '1'} : {})};
  if (m[5]) return {...base, ...pos, c: {w: Number(m[5]), d: Number(m[6])}};
  const s = Number(m[4]);
  return {...base, ...pos, s: s < i.sizes.length ? s : base.s};
 });
 const points = {};
 for (const t of PLAN.pointTypes) {
  const raw = v[`p:pts:${t.id}`];
  points[t.id] = raw === 'none' ? [] : raw ? raw.split(';').map(p => p.split(',').map(Number)) : PLAN.points[t.id] ?? [];
 }
 return {items, points};
}
// A whole layout as save values (suffix after the prefix: "i:<id>", "pts:<type>"), for "copy this layout".
export function serialLayout(st) {
 const out = {};
 for (const i of st.items) out[`i:${i.id}`] = `${Math.round(i.x)},${Math.round(i.y)},${i.r},${i.c ? `c${i.c.w}x${i.c.d}` : i.s}${i.add ? `,${i.on ? 1 : 0}` : ''}`;
 for (const [t, list] of Object.entries(st.points)) out[`pts:${t}`] = list.length ? list.map(p => p.map(Math.round).join(',')).join(';') : 'none';
 return out;
}
export const buyItemById = id => {for (const r of BUY.rooms) for (const i of r.items) if (i.id === id) return {item: i, room: r}; return null;};

// Room floor areas from the room boxes above (inside the walls; plan scale is good to about ±5 cm, so about ±3%).
// The strata area (980 sq ft) is bigger because it counts the walls, aircon ledge and so on.
export const SQFT_PER_M2 = 10.7639;
export const ROOM_SIZES = PLAN.rooms.map(r => {const m2 = r.boxes.reduce((a, b) => a + b[2] * b[3], 0) / 1e6; return {id: r.id, name: r.name, short: r.short, m2: Math.round(m2 * 10) / 10, sqft: Math.round(m2 * SQFT_PER_M2), shape: r.boxes.length > 1 ? 'L-shaped' : `about ${(r.boxes[0][2] / 1000).toFixed(1)} × ${(r.boxes[0][3] / 1000).toFixed(1)} m`};});
export const ROOM_SIZES_TOTAL = {m2: Math.round(ROOM_SIZES.reduce((a, r) => a + r.m2, 0)), sqft: ROOM_SIZES.reduce((a, r) => a + r.sqft, 0)};
