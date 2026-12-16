import {pageHead} from './ui.mjs';
// /bathrooms: everything for the two bathrooms in one place (26 Nov 2026).
// Where to buy (Singapore vs Malaysia), the shop price check (compare.mjs), and the guide (moved from /day).
import {comparePage, cmpTarget} from './compare.mjs';
import {svgHeights, svgToilets, svgFinish} from './day.mjs';

const sgd = n => 'S$' + Math.round(n).toLocaleString('en-SG');

// Singapore = everything that connects to water (PUB WELS / SS 636 rules), best gunmetal prices seen 25 Nov.
export const BATH_SG = [
 ['Toilets ×2', 'RIGEL R-WO9030F one-piece rimless: master S$499, common with manual bidet seat S$667 (Heritage, ordered 6 Dec)', 1166],
 ['Showers ×2', 'RIGEL TSME2031 thermostatic, gunmetal (Heritage S$758 each, ordered 6 Dec)', 1516],
 ['Basin taps ×2', 'RIGEL MXB8614 short mixer, gunmetal (Heritage S$198 each, ordered 6 Dec)', 396],
 ['Vanities ×2', 'RIGEL BC1260 60 cm (common, S$488) + BC7437 70 cm (master, S$718), dark brown (Heritage, ordered 6 Dec)', 1206],
 ['Stoppers, bottle traps', 'Gunmetal mushroom stoppers ×2 (S$28 each), bottle traps free', 56],
];
// Still to buy (Malaysia or SG): items that do not come from Heritage.
export const BATH_MY = [
 ['2-way angle valve (common toilet)', 'Cistern + bidet seat from one water point', 19],
 ['Master hand bidet + 2-way valve', 'Sorento SRT62-GM gunmetal (JB), estimate', 57],
 ['Mirror cabinets ×2', 'IKEA ENHET, no light, no power point', 340],
 ['Towel bar, roll holder, hook ×2', 'Sorento gunmetal (JB); compare the shade with the RIGEL taps', 158],
 ['Common bathroom fan + light', 'Youkain YJ-1016 (Heritage Lighting S$168)', 168],
];
export const bathSum = rows => rows.reduce((a, r) => a + r[2], 0);
// Malaysia prices checked 26 Nov 2026 (RIGEL Malaysia eStore rigel-estore.com, IKEA Malaysia), at RM3.17 = S$1.
// [item, RM, S$ equivalent, Singapore price, note]
export const BATH_JB = [
 ['Sorento towel bar SRT2408-GM gunmetal (Builders Hardware MY)', 115, 36, 169, 'RIGEL TB6908, SG'],
 ['Sorento paper holder SRT2403-GM gunmetal', 109, 34, 159, 'RIGEL PH9401T, SG'],
 ['Sorento robe hook SRT3364-5-GM gunmetal', 57, 18, 55, 'RIGEL RH6901, SG'],
 ['IKEA ENHET mirror cabinet with doors 60 × 75 cm', 375, 118, 170, 'IKEA SG, same cabinet'],
 ['RIGEL towel bar TB6908 gunmetal', 468, 148, 169, 'RIGEL eStore SG'],
 ['RIGEL roll holder PH9401T gunmetal', 492, 155, 159, 'RIGEL eStore SG'],
 ['RIGEL robe hook RH6901 gunmetal', 159, 50, 55, 'RIGEL eStore SG'],
 ['RIGEL mirror cabinet BC5628 gunmetal 60 cm', 1281, 404, 399, 'RIGEL eStore SG'],
 ['RIGEL vanity BC1260 dark brown, cabinet only (no basin top)', 1023, 323, 489, 'Heritage, with basin top'],
 ['IKEA ENHET mirror cabinet, 2 doors, 60 cm', 475, 150, 155, 'IKEA SG'],
 ['RIGEL basin tap MXB721101', 1080, 341, 188, 'Heritage, gunmetal'],
 ['RIGEL Quatré shower TSME2031 gunmetal', 2613, 824, 758, 'Heritage'],
];

export function bathroomsPage(v = {}, ro = false) {
 const row = ([what, pick, p]) => `<tr><td><b>${what}</b><small>${pick}</small></td><td>${sgd(p)}</td></tr>`;
 return `<section class="bath-page">
${pageHead('bath',{title:'Bathrooms',sub:'Both bathrooms in gunmetal: fitted 15 Dec. What is still open, then the records.'})}
<section class="bath-card bath-now" id="bath-now" aria-labelledby="bath-now-h"><h2 id="bath-now-h">Still open (16 Dec)</h2>
<ul>
<li><b>Plumber 2nd visit (LCL, via John), date TBC:</b> fix the master shower set, and fit the new common bidet seat. <b>Done 16 Dec:</b> K exchanged it at Rigel for the left-inlet FT-SCBD0104PS-L (white), so the hose reaches the angle valve on the left.</li>
<li><b>Rigel warranty cards:</b> fill in and send by <b>Sat 19 Dec</b> (or ask Heritage).</li>
<li><b>Rigel damage claims</b> on the new toilets: by <b>Wed 23 Dec</b>.</li>
<li><b>Master mirror cabinet:</b> KX still to buy (IKEA ENHET 60 × 17 × 75 cm), then John or ourselves fit it. Mirror centre about 145 cm.</li>
<li><b>Small holes</b> beside the door hook bar: ask John to fill them before the keys come back (Fri 18 Dec).</li>
<li><b>Glass:</b> common fixed panel + master shower screen: ask John the date (on the <a href="/check#ck-handover">punch list</a>).</li>
</ul></section>
<details class="bath-card sec-fold" id="bath-plan-fold"><summary><h2>The plan (2 Dec)</h2><small>done</small></summary>

<section class="bath-plan" aria-labelledby="bath-plan-h"><h2 id="bath-plan-h" class="sr-only">The plan (2 Dec)</h2>
<ol class="bath-steps">
<li><b>Toilets</b><span>RIGEL R-WO9030F one-piece rimless, bought at Heritage 6 Dec (common one with a manual bidet seat). Setting-out (John, 4 Dec): common about 100 mm, master about 240 mm, both S-trap; Gallant takes 75–250 mm.</span></li>
<li><b>Showers + basin taps</b><span>Gunmetal shower sets and basin mixers from Heritage Bathroom Gallery, in one written quote.</span></li>
<li><b>Bidet sprays</b><span>Bought in Singapore: they need PUB WELS and a check valve.</span></li>
<li><b>Small fittings</b><span>Towel bars, roll holders and hooks from JB (Sorento): compare the gunmetal shade first.</span></li>
<li><b>Vanities + mirror cabinets</b><span>After measuring the basin walls on 3 Dec. On site by 11–12 Dec for installation.</span></li>
</ol>
<p class="bath-total-line">All in Singapore would be about <b>${sgd(cmpTarget())}</b> + mirror cabinets ≈ S$800; buying the small fittings in JB saves about S$600.</p>
</section></details>

<details class="bath-card sec-fold bath-heights" id="fitting-heights"><summary><h2 id="fh-h">Fitting heights (used Tue 15 Dec)</h2><small>keep for repairs</small></summary>
<p class="muted">All heights from the finished floor (master shower: from the sunken shower floor). Planned 11 Dec for KY 165 + KS 180 (common) and KX 150 (master). Mark each spot on the wall with John before he drills.</p>
<h3>Measure on Mon 14 Dec first</h3>
<ul><li>Common: height of the <b>half-height shower wall</b> (top edge), and the ceiling height.</li>
<li>Thickness of both basin tops (LV2613 common, LV7035 master; the LV7035 box drawing shows about 10 cm).</li>
<li>Master: depth of the sunken shower step, and the ceiling height.</li>
<li>Decide with the family which bathroom gets the double towel bar, the hook bar and the rail.</li></ul>
<h3>Common bathroom (KY 165, KS 180)</h3>
<ul><li><b>Basin rim 88 cm.</b> Cabinet R-BC1260 is 45 cm tall, so with a 10 cm basin top the cabinet bottom sits about 33 cm off the floor (easy to mop under). Shorter users find 80–85 cm comfortable, taller users about 90 cm, so 88 cm suits both.</li>
<li><b>Next to the half-height wall:</b> keep the basin rim at least 8 cm above or below the wall top so it looks planned. If the wall top is within about 4 cm of 88 cm, line the rim up exactly with the wall top instead.</li>
<li><b>Shower (TSME2031):</b> thermostatic bar <b>105 cm</b> (matches the "1050mm" John wrote on the box). Rain head bottom <b>at least 205 cm</b>, 210 cm if the ceiling allows (KS 180). Hand-shower slider covers both heights.</li>
<li><b>Mirror (if bought):</b> bottom edge about 115–120 cm, centre about 158 cm.</li>
<li><b>Roll holder:</b> 65–70 cm high, 15–25 cm in front of the toilet front edge, on the side easy to reach. <b>2-way valve</b> (bidet seat feed): low, about 30–40 cm, near the water point.</li>
<li><b>Double towel bar</b> about 115–120 cm. <b>Hook bar</b> about 165 cm. <b>Youkain fan + light</b> on the ceiling, between the shower and the door.</li></ul>
<h3>Master bathroom (KX 150)</h3>
<ul><li><b>Basin rim 82 cm.</b> Cabinet BC7437 is 45 cm tall + about 10 cm basin top, so the cabinet bottom sits about 27 cm off the floor.</li>
<li><b>Shower (TSME2031):</b> thermostatic bar <b>95–100 cm</b> and rain head bottom about <b>195 cm</b>, both measured from the sunken shower floor (not the bathroom floor).</li>
<li><b>Bidet spray (Sorento SRT92) holder:</b> about 50–60 cm high, beside the toilet within arm reach. <b>2-way valve</b> about 30–40 cm.</li>
<li><b>Roll holder</b> 60–65 cm. <b>Towel bar</b> about 105–110 cm. <b>Hooks</b> about 150 cm. <b>Mirror centre</b> about 145 cm.</li></ul>
<h3>Before John leaves on Tuesday</h3>
<ul><li>Toilets: correct <b>WO9030F</b> delivered 14 Dec (Rigel DO213337049); check both for cracks before fitting (claims by Wed 23 Dec); collars VT112 (common) + VT103 (master); seat level and soft-close; flush both buttons; no wobble.</li>
<li>Run every tap and both showers 5 minutes: no drips under the basins (bottle traps), pop-up plugs open and close, thermostat set to 38 °C, hot on the left.</li>
<li>All gunmetal pieces the same shade; clear silicone neat along the basin tops, the half-height wall and the shower floor.</li>
<li>Photos of every fitting for the records.</li></ul>
</details>

<details class="bath-card sec-fold" id="split"><summary><h2>Bought and still to buy</h2><small>updated 6 Dec</small></summary>
<p><b>Bought 6 Dec at Heritage (invoice SO58096): S$4,340 with GST, paid in full on delivery.</b> Shopee toilet order cancelled.</p>
<p class="muted"><b>K's plan (26 Nov):</b> buy the toilets, shower sets, bidet sprays and basin mixers in Singapore (all need PUB WELS), and the vanity/basin, mirror cabinets, towel bars, roll holders and hooks from a real brand in Johor Bahru. Checked 26 Nov: the same RIGEL items are <b>not</b> cheaper in Malaysia, but a Malaysian brand (Sorento) and IKEA Malaysia are.</p>
<div class="bath-cols">
<div><h3>Bought at Heritage</h3><p class="muted">Taps, toilets, showers and bidet sprays need PUB WELS approval; a bidet spray next to a toilet also needs a check valve (SS 636).</p>
<table class="bath-table"><tbody>${BATH_SG.map(row).join('')}<tr class="bath-total"><td>Total</td><td>${sgd(bathSum(BATH_SG))}</td></tr></tbody></table></div>
<div><h3>Still to buy</h3><p class="muted">Estimates in S$. Bidet line needs a check valve (SS 636).</p>
<table class="bath-table"><tbody>${BATH_MY.map(row).join('')}<tr class="bath-total"><td>Estimate</td><td>${sgd(bathSum(BATH_MY))}</td></tr></tbody></table></div>
</div>
<h3>Johor Bahru prices (checked 26 Nov)</h3>
<p class="muted">RIGEL Malaysia eStore and IKEA Malaysia, at RM3.17 = S$1, before the 9% GST owed at the checkpoint.</p>
<table class="bath-table bath-jb"><tbody>${BATH_JB.map(([n, rm, s1, sg, where]) => `<tr><td><b>${n}</b><small>RM${rm.toLocaleString('en-SG')} ≈ ${sgd(s1)} · Singapore ${sgd(sg)} (${where})</small></td><td class="${s1 < sg ? 'jb-lower' : 'jb-higher'}">${s1 < sg ? '−' + sgd(sg - s1) : '+' + sgd(s1 - sg)}</td></tr>`).join('')}</tbody></table>
<ul class="bath-notes"><li><b>Accessories:</b> Sorento (Malaysian brand since 2005, sold in hardware shops and Big Bath) gunmetal pieces are stainless steel 304 with a gunmetal coating, at about a quarter of the RIGEL price. Two bathrooms save about S$590. Ask in the shop whether the coating is PVD (hard, does not peel) or paint, and hold a piece next to the RIGEL tap: the shades will not be identical.</li>
<li><b>Mirror cabinets:</b> IKEA ENHET with doors is RM375 in Johor Bahru against S$170 in Singapore: about S$50 less each (10-year IKEA guarantee).</li>
<li><b>Vanities:</b> no clear saving found yet. RIGEL Malaysia sells the cabinet without the basin top; IKEA ENHET/TVÄLLEN 64 cm is about the same price on both sides (and too wide for the 60 cm master wall). Ask Sorento or Johnson Suisse dealers in JB for a 60 cm and a 70 cm wall-hung PVC cabinet with basin after measuring on 3 Dec; compare with Heritage's S$489 RIGEL set.</li>
<li><b>Unbranded sets</b> (aluminium or PVC cabinets around RM400 on Lazada) fail the real-brand rule.</li>
<li><b>Customs:</b> a day trip (under 48 hours) only gets S$100 GST relief. Declare the full value and pay 9% GST on the rest; not declaring can cost about 10× the GST.</li>
<li><b>Not from Malaysia:</b> basin taps and anything that connects to water (WELS). Ceiling fans from JB have no Singapore Safety Mark and only a Malaysian warranty: see the fan options on To-buy.</li>
<li><b>Still open:</b> Heritage written quote (toilets, showers, bidets, 2 basin mixers) valid to mid-Dec; vanity source after measuring.</li></ul>
</details>

<details class="bath-card sec-fold"><summary><h2>Shop price check</h2><small>quotes and tags</small></summary>${comparePage(v, ro)}</details>

<section class="bath-card bath-guide" id="bathroom-guide"><h2>Bathroom guide</h2><p class="muted">Research 24 Nov, updated 26 Nov for gunmetal. One pick per question, reasons underneath.</p>
<details><summary>Buying: choose now, pay after measuring</summary>
<p>The toilet must match the floor pipe position (setting-out): <b>common about 100 mm, master about 240 mm</b> (John, 4 Dec). Get a written package quote valid to mid-December. Pay a deposit only if it is refundable or allows model and size changes, written on the receipt.</p>
<p>Ask John (I-Niche) <b>which day the plumber needs the fittings on site</b>. That date is the real buying deadline.</p></details>
<details><summary>Toilet: one-piece, rimless, floor-standing</summary>${svgToilets}
<ul><li><b>One-piece</b> (pick): no seam between tank and bowl where grime collects. RIGEL Gallant 9030FA: 65 × 37 × 75 cm, 4 L / 3 L flush, S-trap 75–250 mm or P-trap 180 mm (RIGEL Centre tag). eStore S$525, Shopee RIGEL official S$554.</li>
<li><b>Heritage's quote: GROHE Bau Ceramic 39997000</b> at S$639 each (other shops list it at S$799): rimless one-piece, 72 × 37.2 cm, 4.5 / 3 L flush, S-trap 125–250 mm only (no P-trap), soft-close seat, Heritage gives 5 years on-site warranty. Against the Gallant: S$114 more per toilet and 7 cm longer (less knee room in the bathroom). Pick: the <b>Gallant</b> (the family is leaning to it, 26 Nov) unless Heritage matches its price; the GROHE is a fine second choice.</li>
<li><b>Two-piece</b>: cheaper (Gallant R-WC9030F S$380) but the joint needs scrubbing and can leak.</li>
<li><b>Wall-hung</b>: needs a concealed tank in a new wall frame (S$885+, more hacking). Not worth it here.</li>
<li><b>Quick-release soft-close seat</b>: lifts off to clean. Bowl about 40–43 cm high: KS (180) on a taller bowl, KX (150) feet flat. Sit test in the shop.</li></ul></details>
<details><summary>Bidet: hand spray in both bathrooms</summary>
<ul><li><b>Hand spray</b> (pick): RIGEL SA8200 gunmetal S$195 with the valve. Heritage quoted a non-RIGEL spray (PBS-414P-GM, rubber hose) at S$56 + S$34 angle valve: cheaper, but a rubber hose wears faster than steel and the shade may not match.</li>
<li><b>Manual bidet seat</b> for the 9030 (FT-SCBD0104PS, S$170): optional, can be added later. No power needed.</li>
<li><b>Electric washlet</b>: not now (K, 2 Dec): no socket behind the toilets. A manual (non-electric) bidet seat can still be added any time.</li></ul></details>
<details><summary>Finish: gunmetal, all from RIGEL</summary>${svgFinish}
<ul><li>Chosen 25 Nov. Keep every visible metal piece in a bathroom from <b>one brand and series</b>: shades differ between brands.</li>
<li>Ask RIGEL: is the gunmetal <b>PVD</b> (hard, does not peel)? How many years on the finish? Painted dark taps chip in wet areas.</li>
<li>Clean with mild soap and a microfibre cloth. No abrasive pads, cream cleansers or acid descalers.</li></ul></details>
<details><summary>Heights for KX 150, KY 165, KS 180</summary>${svgHeights}
<p>Full install sheet with every fitting height: <a href="#fitting-heights">Fitting heights for John</a>.</p></details>
<details><summary>Budget</summary>
<p>Gunmetal at RIGEL eStore prices: <b>${sgd(cmpTarget())}</b> for both bathrooms, plus mirror cabinets about S$800, so S$5,100–5,900 if all bought in Singapore (chrome would be about S$1,000 less). Bought at Heritage: ${sgd(bathSum(BATH_SG))}, about S$170 below RIGEL eStore gunmetal prices. Heritage's 25 Nov quote: S$3,651 for its lines (fan not included); install fees on the note: toilet S$130, shower S$80, cabinet S$120 each (check what the I-Niche plumbing line C1 already covers).</p></details>
<details><summary>What Singapore owners regret</summary>
<ul><li><b>No waterproofing needed</b>: the half-height wall (F4) is built on top of the existing tiled floor, which is not touched (K, 2 Dec). Ask for silicone where the wall meets the floor and in the niche corners.</li>
<li><b>Glass screens</b> need wiping after every shower: squeegee in each bathroom; ask about a nano coating.</li>
<li><b>Dark basin tops</b> show white water marks: check the R-BC1260 top in person.</li>
<li><b>Too little storage</b>: count hooks for 3 adults; vanity drawers, a niche.</li>
<li><b>Power points</b> for a lit mirror or washlet decided too late.</li>
<li><b>Ventilation</b>: the fan is in the common bathroom only; check the master bathroom window is enough.</li>
<li><b>Cheap black taps peeling</b>; <b>slippery tiles</b> when wet.</li></ul></details>
<p class="muted bath-sources">Sources: RIGEL eStore and Experience Centre tags, Heritage Bathroom Gallery quote (25 Nov), Shopee RIGEL official, Gain City, Lazada; PUB WELS and SS 636; Singapore Customs GST relief rules; Geberit and Roca height guides; Singapore owner stories (Hometrust, Renodots, Qanvast). Prices change: confirm in the shop.</p>
</section>
</section>`;
}
