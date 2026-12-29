// /specs "Home specs" (K, 16 Dec: "why is all my information not standard? where do i find my paint codes and
// colour?"). One standard sheet per room: paint (brand, colour name, code), floor, lights, fans, fittings,
// appliances and furniture with model numbers, sizes and serials. Each line has the same 3 parts:
// what it is (k), the exact product (v), extra facts (n). Prices live on Money; warranties on Documents.
import {pageHead} from './ui.mjs';
import {ROOM_SIZES} from './plan-data.mjs';
const h = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));

const WALL = 'Nippon Paint Odour-less All-in-1';
export const PAINTS = [
 {code: 'NP OW 1003P', name: 'Hush White', where: 'Living, dining, kitchen, hallway, entrance', sw: '#eee8dc'},
 {code: 'NP OW 2274P', name: 'Tranquil Moment', where: 'KY room', sw: '#e4ddd0'},
 {code: 'NP OW 1082P', name: 'Ash White', where: 'KX room', sw: '#e9e7e1'},
 {code: 'NP N 3208P', name: 'Bonito Flakes', where: 'KS room', sw: '#e3d3bd'},
];
const paint = i => ({k: 'Wall paint', v: `${WALL}, ${PAINTS[i].name} ${PAINTS[i].code}`, n: 'Tinted at Nippon Paint Service Centre 1 (7 Dec), 5 L tin', sw: PAINTS[i].sw});
const GROUT = {k: 'Grout', v: 'Mapei Keracolor SF 111 Silver Grey', n: '2 kg bag, code 37-1107; unsanded, joints up to 4 mm (regrouted Dec 2026)'};
const VINYL = {k: 'Floor', v: 'Haro Floor H852 vinyl, 5 mm, light grey oak', n: 'Laid 16 Dec with matching skirting'};
const ANTIMOULD = {k: 'Ceiling paint', v: 'Nippon Odour-less Anti-Mould Ceiling White', n: '20 L pail'};
const DOWN = n => ({k: 'Downlights', v: `Philips Meson 59464 13W 3-colour${n ? ` × ${n}` : ''}`, n: 'Tampoi Lighting (JB), 9 Dec'});
const AC = {k: 'Aircon (indoor)', v: 'Daikin CTKM25ZVMG, 9,000 BTU (iSmile Eco+ System 3)', n: 'Indoor serials (one per room): E0272489, E027259B, E0274267'};
const BED = (frame, mat) => [{k: 'Bed frame', v: `Dunlopillo storage frame, queen, ${frame}`, n: 'About 160 × 200 cm, 41 cm high; ANZ sales order 155571; delivery Tue 22 Dec'}, {k: 'Mattress', v: `Dunlopillo ${mat}`, n: 'Queen 152 × 190 cm'}];

export const SPECS = [
 {id: 'house', name: 'Whole house', rows: [
  {k: 'Wall paint', v: WALL, n: '4 colours, one per area (table above)'},
  {k: 'Ceiling paint', v: 'White; Nippon Odour-less Anti-Mould Ceiling White in the kitchen + both bathrooms', n: 'Quote F1: Nippon Matex white elsewhere'},
  {k: 'Sealer (under the paint)', v: 'Nippon Odour-less Ultra 5100 Sealer', n: 'Water-based, alkali resistant'},
  GROUT,
  {k: 'Switches + sockets', v: 'Legrand Mallia Senses, champagne', n: 'Yako Lighting (JB), receipt CS-46642; surface boxes champagne (TML, Shopee)'},
  {k: 'Door handles', v: 'Armor ATL-8200 lever set × 3 (bedrooms); ST Guchi SGCD-3610 privacy lock × 2 (bathrooms)', n: 'Zhin Heng Hardware (Kulai), 7 Dec'},
  {k: 'Aircon (outdoor)', v: 'Daikin MKM75ZVMG, iSmile Eco+ System 3', n: 'Serial E0103402; installed 11–14 Dec by Extralect (William); invoice 2026-1073'},
  {k: 'Aircon warranty', v: 'Daikin e-warranty 2026122810494211AC', n: 'Registered 28 Dec. General to 13 Dec 2027 (all 4 units); compressor to 13 Dec 2031. Show the certificate at each service; Daikin 6583 8888'},
  {k: 'Internet', v: 'StarHub UltraSpeed 5Gbps; Nokia XS-140X-A ONT', n: 'ONT S/N ALCLFE5236CA, P/N 3TN00916CB, MAC B41D62F4D8E0 (StarHub owns it); work order 1-1433982809062A (16 Dec); contract to Dec 2028'},
  {k: 'Internet bill', v: 'StarHub S$35.55 a month, by GIRO', n: 'Bank approved the GIRO 29 Dec 2026; StarHub activation to confirm. 24 months from 16 Dec 2026, ends about 15 Dec 2028; 30 days’ notice by about 15 Nov 2028; disconnection fee S$32.70'},
  {k: 'Wi-Fi mesh', v: 'TP-Link HB615 (BE11000 Wi-Fi 7) × 2', n: 'HB615(SG), P/N 0400000139. S/N 22690SK001871 + 2266364005037 (MAC D4-D6-DF-E3-07-A0); main unit HB615_07A0 at the TV wall, 2nd HB615_8360 in KY, linked by Cat6 cable (wired backhaul since 22 Dec). Wi-Fi names WONG0731 (2.4 GHz), WONG0731_5G, StarHub_07A0_6G. Box photos in Drive folder 6'},
  {k: 'Chargers', v: 'UGREEN GaN, UK plug: 160W wall (4C + 1A), 100W desktop (4C + 2A), 65W wall (3C + 1A), 65W desktop (4C + 1A)', n: 'C = USB-C, A = USB-A ports. Shared: KY, KS, living. TikTok Shop, Dec 2026; arrive 30 Dec, 100W by 10 Jan; serials to add'},
  {k: 'Socket station (gift)', v: 'UGREEN Socket & Docking Station 65182, black, UK plug', n: 'Free gift with the chargers; arrives 30 Dec – 2 Jan'},
  {k: 'Clothes rack', v: 'IKEA MULIG, white', n: 'Item 801.794.33; IKEA Tampines, 22 Dec'},
  {k: 'Towels', v: 'IKEA LUDDVIAL bath towel, grey × 2; VÅGSJÖN washcloth 30 × 30 cm', n: 'Items 905.798.69 + 606.091.70; IKEA Tampines, 22 Dec'},
  {k: 'Toilet brushes', v: 'IKEA BOLMEN, white × 2', n: 'Item 205.744.36; IKEA Tampines, 22 Dec'},
  {k: 'Cleaning supplies', v: 'TLC Green floor cleaner 2 L; Pink Stuff toilet gel; Magiclean toilet foam; Clorox TruBlu drops; Magiclean Stain & Mold + refill; Mr Muscle glass cleaner; Lonkey dish soap', n: 'AEON Taman Maluri (KL), 23 Dec; how to use each one is on Home care'},
  {k: 'Windows', v: 'Casement rubber seals replaced (about 15 panels)', n: 'Mr Yap, 15 Dec; clean gasket residue with IPA'},
 ]},
 {id: 'living', name: 'Living room', rows: [
  paint(0), DOWN(), {k: 'Ceiling fan', v: 'KDK K12UC 48" (122 cm), LED + Wi-Fi', n: 'Tampoi Lighting (JB), 9 Dec'},
  {k: 'TV wall lights', v: 'GU10 recessed frame × 3 + Osram GU10 4.5W 3000K', n: ''},
  {k: 'Cove light', v: 'COB LED strip 24 V, 320 LED/m (Starworld BPCOB-10M-24V-320D-82) in 16 × 16 mm aluminium profile', n: 'Bought by the electrician (Starworld JB, 13 Dec)'},
  {k: 'TV', v: 'LG 75QNED86BSA, 75" Mini LED', n: '167.7 W × 96.5 H × 3.1 D cm; VESA 400 × 300; delivery Mon 21 Dec'},
  {k: 'Sofa', v: 'V Haus 2233A, fabric RU002 Almond, + extra armrest', n: '270 L × 130 D × 107 H cm; delivery Tue 22 Dec'},
  {k: 'Curtains', v: 'Plus Beauty Curtain (JB), blackout, ceiling track', n: 'Invoice 000051 (13 Dec); colour #02 Cream or #04 Sand'},
  {k: 'Home hub', v: 'HomePod mini 2, white, MGHK4ZP/A (A3374)', n: 'S/N G2RXW0W2GL; bought 17 Dec (iStudio); home hub for the U400 hands-free unlock'},
  {k: 'Apple TV', v: 'Apple TV 4K (4th gen, 2026), 128 GB, Wi-Fi + Ethernet, MLFF4ZP/A', n: '9.3 × 9.3 × 3.1 cm; bought 22 Dec (Apple online), arrives 15–22 Jan; serial to add on arrival'},
  {k: 'Later', v: '2 × HomePod (2nd gen) + 1 more HomePod mini 2 (white)', n: 'Buy Mon 4 Jan 2027, not bought yet'},
 ]},
 {id: 'dining', name: 'Dining', rows: [
  paint(0), {k: 'Pendant light', v: 'YH009 48W 3-colour linear pendant, 100 cm', n: 'Hang 75–85 cm above the table'},
  {k: 'Dining set', v: 'V Haus LINO T160 table (sintered stone, walnut legs) + 6 × C9060 walnut chairs', n: '160 × 90 cm; delivery Tue 22 Dec'},
 ]},
 {id: 'kitchen', name: 'Kitchen', rows: [
  paint(0), ANTIMOULD, {k: 'Fan', v: 'Mino 3B 16" (41 cm), walnut / matte black, SG bracket', n: 'Tampoi Lighting (JB), 9 Dec'},
  {k: 'Fridge', v: 'Panasonic NR-BX471HWKS, 416 L, auto ice maker, matte black', n: '68.6 W × 69.5 D × 179 H cm; delivery Mon 21 Dec'},
  {k: 'Glass door', v: 'Frameless 10 mm glass sliding door, top hung + pelmet', n: 'I-Niche quote E2'},
  {k: 'Water dispenser', v: 'LG PuriCare WD518AN (rental)', n: 'About 17 W × 49 D cm'},
  {k: 'Gas water heater', v: 'Rinnai REU-2008W-RS', n: 'Serial 26.03-100129; installed 15 Dec by CRC (invoice C263041)'},
  {k: 'Small kitchen items', v: 'IKEA FINMAT soup ladle, stainless steel, 31 cm; OSTBIT bamboo plate holder × 2', n: 'Items 605.551.91 + 003.133.22; IKEA Tampines, 22 Dec'},
  {k: 'Chopsticks', v: 'HC plastic, 24.5 cm', n: 'Item 9551016895667; AEON Taman Maluri (KL), 23 Dec'},
 ]},
 {id: 'yard', name: 'Yard', rows: [
  {k: 'Washer', v: 'Panasonic NA-24VDW1BSG, 12 kg front-load', n: '59.6 W × 58.5 D × 84.5 H cm; delivery Mon 21 Dec'},
  {k: 'Ironing board', v: 'HC mesh top', n: 'Item 2000136198556; AEON Taman Maluri (KL), 23 Dec'},
  {k: 'Iron', v: 'Philips DST6120/20 steam iron, 300 ml tank', n: 'AEON (Malaysia), Dec 2026, RM299; serial to add'},
  {k: 'Robot vacuum', v: 'Dreame X50 Ultra + water kit', n: 'Dock 34 W × 45.7 D × 59 H cm, in the yard on the water point + drain; installed (K, 24 Dec)'},
  {k: 'Stick vacuum', v: 'Dreame R10 (2025), DM-R102025-GL, white', n: '1.64 kg, up to 60 min, 0.6 L bin; bought 23 Dec (COURTS online), delivered by 27 Dec; serial to confirm'},
  {k: 'Fabric spot cleaner', v: 'Dreame N20 Steam, black', n: 'For the sofa, mattresses and headboards. Bought 25 Dec (Shopee, Dreame Official Store), delivered by 27 Dec; serial to confirm'},
  {k: 'Robot water point', v: 'Angle valve → Dreame 3-way diverter → 1/2" end cap', n: 'Parts supplied and fitted by the plumber (LCL), no charge'},
  {k: 'Drying rack', v: 'Steigen Halo Mini', n: 'About 120 × 40 cm; install Thu 31 Dec 9am (confirmed)'},
 ]},
 {id: 'entrance', name: 'Entrance', rows: [
  paint(0), {k: 'Smart lock', v: 'Aqara U400, black', n: 'HomeSmart (PFE Technologies); install Thu 17 Dec 9am'},
  {k: 'Doorbell switch', v: 'Legrand Mallia Senses 281040, champagne', n: 'Yako SO-02514'},
  {k: 'Lobby light', v: 'Surface GU10 cylinder (white) + Megaman 8W 3000K', n: ''},
 ]},
 {id: 'ky', name: 'KY room', rows: [
  paint(1), VINYL, DOWN(3), AC, ...BED('KHJ60 headboard, colour PLE 007', 'Carlton Signature CoolSilk Nano-G, 30 cm, firmness 6/10'),
  {k: 'Ceiling fan', v: 'KDK F40GP, 100 cm, DC + LED', n: 'Moved from the old home'},
  {k: 'Curtains', v: 'Plus Beauty Curtain (JB), blackout', n: 'Same bill as the living room'},
  {k: 'Desk + chair', v: 'Own desk 177 × 80 cm; SIHOO M57 chair', n: ''},
  {k: 'Wardrobe', v: 'To decide after the beds (IKEA KLEPPSTAD 117 × 55 × 176 cm, or narrower)', n: ''},
 ]},
 {id: 'kx', name: 'KX room', rows: [
  paint(2), VINYL, DOWN(3), {k: 'Trimless lights', v: 'Meson RD150 16W, 6000K cool white × 2', n: 'Tampoi Lighting (JB)'}, AC,
  ...BED('no headboard, colour Picco PC 151-14', 'Richmond Signature CoolSilk Nano-G, 38 cm, firmness 6/10'),
  {k: 'Wardrobe', v: 'V Haus ALTO L-shape, custom, 6 ft + 6 ft, 9 ft high', n: 'About 183 + 183 cm × 274 cm; delivery + install Tue 22 Dec'},
  {k: 'Window', v: 'Venetian blinds kept', n: ''},
 ]},
 {id: 'ks', name: 'KS room', rows: [
  paint(3), VINYL, AC, ...BED('KHJ44 headboard, colour 311-15', 'Richmond Signature CoolSilk Nano-G, 38 cm, firmness 6/10'),
  {k: 'Wardrobe', v: 'Existing built-in, new handles: AVIO A362 matt black × 6', n: '160 mm hole centres, 220 mm long (HDL-A362-160-BL)'},
  {k: 'Ceiling fan', v: 'Crestar CSL175/3L 42", LED light, 6 speeds, 2/4/6 h timer', n: 'Remote (2.4G) label: 42A553DE-10703, A10HE-K0562, 45W-L-K0558, B001220607E'},
 ]},
 {id: 'common-bath', name: 'Common bathroom', rows: [
  ANTIMOULD, GROUT,
  {k: 'Toilet', v: 'RIGEL R-WO9030F rimless one-piece, F-trap', n: 'Setting-out about 100 mm; collar VT112'},
  {k: 'Bidet seat', v: 'RIGEL FT-SCBD0104PS-L manual bidet seat, left inlet, white', n: 'Exchanged at Rigel 16 Dec; plumber fits it on the 2nd visit'},
  {k: 'Vanity + basin', v: 'RIGEL R-BC1260 60 cm cabinet, dark brown, + LV2613 basin', n: 'Basin rim about 88 cm'},
  {k: 'Basin tap', v: 'RIGEL MXB8614 short mixer, gunmetal', n: 'Stopper PUW-GM.1006; bottle trap FT-0103'},
  {k: 'Shower', v: 'RIGEL Quatré TSME2031 thermostatic exposed set, gunmetal', n: 'Bar 105 cm; rain head 205–210 cm'},
  {k: 'Bidet spray + valve', v: 'Sorento SRT92 gunmetal; Cabana CB-89-GM 2-way valve', n: ''},
  {k: 'Fan + light', v: 'Youkain YJ-1016', n: 'Heritage Lighting DO29663'},
  {k: 'Floor trap', v: 'Sorento SRT6534 (100 mm)', n: ''},
  {k: 'Mirror', v: 'Round mirror, black wooden frame, 68.5 cm across, 4 mm glass (Ginmit MR-GX403-6060-BL)', n: 'Ginmit Trading (JB), 7 Dec. Bottom edge 115–120 cm'},
 ]},
 {id: 'master-bath', name: 'Master bathroom', rows: [
  ANTIMOULD, GROUT,
  {k: 'Toilet', v: 'RIGEL R-WO9030F rimless one-piece, F-trap', n: 'Setting-out about 240 mm; collar VT103'},
  {k: 'Vanity + basin', v: 'RIGEL R-BC7437 70 cm cabinet, dark brown, + LV7035 basin', n: 'Basin rim about 82 cm'},
  {k: 'Basin tap', v: 'RIGEL MXB8614 short mixer, gunmetal', n: 'Stopper PUW-GM.1006'},
  {k: 'Shower', v: 'RIGEL Quatré TSME2031 thermostatic exposed set, gunmetal', n: 'Bar 95–100 cm, rain head about 195 cm (from the sunken floor)'},
  {k: 'Bidet spray + valve', v: 'Sorento SRT92 gunmetal; Cabana CB-89-GM 2-way valve', n: ''},
  {k: 'Floor waste', v: 'ITTO foot-pedal floor waste', n: ''},
  {k: 'Accessories', v: 'Sorento gunmetal: hook bar SRT3342-5, paper holder SRT320, double towel bar SRT756-32', n: 'Both bathrooms'},
  {k: 'Window', v: 'Frosted window film (new)', n: 'I-Niche quote E5'},
  {k: 'Mirror cabinet', v: 'IKEA ENHET 60 × 17 × 75 cm (KX to buy)', n: 'Centre about 145 cm'},
 ]},
];

const SIZE_OF = {living: 'living', dining: 'dining', kitchen: 'kitchen', yard: 'yard', entrance: 'entrance', ky: 'ky', kx: 'kx', ks: 'ks', 'common-bath': 'common-bath', 'master-bath': 'master-bath'};

export function specsPage() {
 const size = id => {const r = ROOM_SIZES.find(x => x.id === SIZE_OF[id]); return r ? `${r.sqft} sq ft · ${r.m2} m²` : '';};
 const row = r => `<div class="sp-row"><dt>${r.sw ? `<i class="sp-sw" style="background:${h(r.sw)}" aria-hidden="true"></i>` : ''}${h(r.k)}</dt><dd><b>${h(r.v)}</b>${r.n ? `<small>${h(r.n)}</small>` : ''}</dd></div>`;
 return `<section class="sp-page">
${pageHead('specs', {title: 'Home specs', sub: 'Every standard detail, room by room: paint colour and code, floor, lights, fittings, models and serials. Prices are on <a href="/pay">Money</a>; warranties on <a href="/docs#warranties">Documents</a>.'})}
<section class="sp-paint" aria-labelledby="sp-paint-h"><h2 id="sp-paint-h">Paint colours</h2><p class="sp-sub">${h(WALL)}. Buy the same code for touch-ups.</p>
<ul>${PAINTS.map(p => `<li><i class="sp-chip" style="background:${h(p.sw)}" aria-hidden="true"></i><span><b>${h(p.name)}</b> <code>${h(p.code)}</code><small>${h(p.where)}</small></span></li>`).join('')}</ul></section>
<nav class="ck-jump sp-jump" aria-label="Rooms">${SPECS.map(r => `<a href="#sp-${h(r.id)}"><b>${h(r.name)}</b></a>`).join('')}</nav>
${SPECS.map(r => `<section class="sp-room" id="sp-${h(r.id)}"><h2>${h(r.name)}${size(r.id) ? ` <small>${h(size(r.id))}</small>` : ''}</h2><dl>${r.rows.map(row).join('')}</dl></section>`).join('')}
<p class="ck-links"><a class="button secondary" href="/care">How to clean each item</a><a class="button secondary" href="/sizes">All sizes</a><a class="button secondary" href="/docs#warranties">Warranties</a><a class="button secondary" href="/docs#vendors">Who did what</a></p>
</section>`;
}
