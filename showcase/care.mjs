// /care "Home care" (K, 17 Dec: "what should we get for cleaning the house ... for all the items we bought, how to
// take care, what products to use (easy to get nearby or on Shopee) ... detailed easy steps for proper cleaning").
// Built from the materials on /specs. Three parts: tools to buy (and what to skip), the cleaning kit, what is safe on
// which surface, then item-by-item steps grouped by area, and a routine. Floors are done by the Dreame X50 Ultra.
import {pageHead} from './ui.mjs';
const h = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));

// Tools. pick: 'have' (bought) | 'buy' | 'maybe' | 'skip'.
export const TOOLS = [
 {pick: 'have', name: 'Cordless stick vacuum that turns into a handheld: Dreame R10', price: 'Bought 23 Dec at COURTS online, S$239; delivered (K, 27 Dec)', why: 'One tool for everything the robot cannot reach: sofa, mattresses, headboards, curtains, shelves, aircon tops, fan blades, car. Pull the wand off and it is a handheld. Use the crevice tool for corners and window tracks, the brush tool for shelves, the mini motor brush for fabric.'},
 {pick: 'buy', name: 'Extendable microfibre duster (bendable head)', price: 'S$10–25, Daiso, IKEA or Shopee', why: 'For high places: fan blades, aircon tops, downlights, pendant, top of the 9 ft wardrobe, curtain track. Faster than the vacuum for a quick dust.'},
 {pick: 'buy', name: 'Flat microfibre spray mop', price: 'S$15–30, IKEA PEPPRIG or Shopee', why: 'For spills and the corners and bathroom floors the robot does not reach. Uses a damp pad, so it is safe on the vinyl.'},
 {pick: 'buy', name: 'Squeegee for the shower glass', price: 'S$3–10, Daiso or IKEA', why: '10 seconds after each shower stops water spots and soap film. Hang it on the hook bar.'},
 {pick: 'have', name: 'Fabric spot cleaner (wet vacuum for the sofa): Dreame N20', price: 'Bought 25 Dec on Shopee, S$344; delivered (K, 27 Dec)', why: 'Sprays and sucks back dirty water, so spills come out of the sofa, mattresses and headboards. The almond sofa will show stains, so it pays off the first time someone spills coffee. Use its warm-water mode on the sofa, not steam, unless the sofa tag allows it.', alt: 'Cheaper: a professional sofa shampoo once a year (about S$80–150 a sofa in SG).'},
 {pick: 'skip', name: 'Steam mop', why: 'Steam can swell the vinyl joints in the bedrooms and usually voids the warranty. It slowly strips the sealer on granite. Tiles are fine with steam, but the robot already mops them.'},
 {pick: 'skip', name: 'Wet-dry floor vacuum (Tineco-type)', why: 'The Dreame X50 Ultra already vacuums and mops every floor and washes its own mop pads.'},
 {pick: 'skip', name: 'Separate small handheld vacuum', why: 'The stick vacuum above turns into one.'},
];

// The kit. where = easy places to buy in SG.
export const KIT = [
 {name: 'Microfibre cloths, 10 or more, 4 colours', where: 'Daiso, IKEA, FairPrice, Shopee', use: 'Keep colours apart: blue = glass + mirrors, green = kitchen, pink = bathrooms, yellow = dusting. Most cleaning is just a damp microfibre.', no: ''},
 {name: 'Mild dish soap (have: Lonkey aloe)', where: 'Bought 23 Dec, AEON', use: 'THE safe cleaner. A few drops in a spray bottle of water cleans almost everything on this page.', no: ''},
 {name: '2 empty spray bottles', where: 'Daiso', use: 'One for soap water, one for plain water (rinse).', no: ''},
 {name: 'Non-scratch sponge (Scotch-Brite blue, "non-scratch")', where: 'Supermarket', use: 'Basins, tiles, sintered stone.', no: 'Never the green scouring side: it scratches gunmetal, matte black, glass and the fridge.'},
 {name: 'Glass cleaner (have: Mr Muscle)', where: 'Bought 23 Dec, AEON', use: 'Shower glass, kitchen glass door, mirrors, windows. Spray onto the cloth near taps so drops do not land on gunmetal.', no: ''},
 {name: 'Cif Cream', where: 'Supermarket', use: 'Only for: ceramic basins, sintered stone tops (dining table, vanity tops), floor tiles, the kitchen sink. Stubborn marks only, rinse well.', no: 'Never on gunmetal, matte black, glass, the fridge, vinyl, granite, the TV, painted walls, wood, plastic.'},
 {name: 'Toilet bowl cleaner (have: Pink Stuff gel, Magiclean foam)', where: 'Bought 23 Dec, AEON', use: 'Inside the bowl only, with the toilet brush.', no: 'Not on the bidet seat or the gunmetal bidet spray. Never mix with bleach or mould spray (toxic gas).'},
 {name: 'Mould spray for grout + silicone (have: Magiclean Stain & Mold + refill)', where: 'Bought 23 Dec, AEON', use: 'Black spots on grout or silicone: spray, wait 5–10 min, rinse well, fan on, door open.', no: 'Keep off gunmetal, the vanity cabinets and fabric. Never mix with toilet cleaner or vinegar.'},
 {name: 'Floor cleaner for hand mopping (have: TLC Green, 2 L)', where: 'Bought 23 Dec, AEON', use: 'Hand mopping only, mixed with water as the label says. Wring the mop well on vinyl.', no: 'Not in the robot or its dock.'},
 {name: 'Toilet drops (have: Clorox TruBlu)', where: 'Bought 23 Dec, AEON', use: 'Follow the label.', no: 'Check the label for bleach first: never with another toilet cleaner in the same bowl.'},
 {name: '70% isopropyl alcohol (IPA)', where: 'Guardian, Watsons', use: 'Sticky residue (old window gasket glue, labels), disinfect switches and handles (on the cloth, not sprayed).', no: 'Not on gunmetal, the bidet seat, the TV screen or painted walls.'},
 {name: 'Stone cleaner, pH-neutral (for the granite worktop)', where: 'Shopee or Lazada, e.g. Weiman Granite & Stone', use: 'Daily wipe of the granite. Mild soap water also works.', no: ''},
 {name: 'Granite sealer (once a year)', where: 'Shopee, hardware shops (e.g. StoneTech, Tenax, Fila)', use: 'Water test: drip water on the granite. If it darkens within 5 min, seal it.', no: ''},
 {name: 'Dreame floor cleaning solution (official)', where: 'Dreame official store, Shopee or Lazada', use: 'For the X50 Ultra auto-dosing only. Other brands can foam or clog the dock.', no: ''},
 {name: 'Melamine sponge (magic eraser)', where: 'Daiso', use: 'Scuffs on the white walls, gently, after the paint has cured (4 weeks).', no: 'Not on gloss, matte black, gunmetal or the fridge: it polishes or scratches.'},
 {name: 'Old toothbrush + small grout brush', where: 'Daiso', use: 'Grout lines, tap bases, floor traps, window tracks.', no: ''},
 {name: 'Felt pads + a clear chair mat', where: 'IKEA, Daiso, Shopee', use: 'Felt pads under the bed frames, desk and wardrobe feet. A chair mat (or soft rubber castors) under the SIHOO desk chair: hard castors dent and scratch vinyl.', no: ''},
];

// What is safe on what. y = OK, c = careful (read the item steps), n = never.
export const COLS = ['Soap + water', 'Cif Cream', 'Vinegar', 'Bleach / mould spray', 'Steam', 'Alcohol (IPA)'];
const COL_SHORT = ['Soap', 'Cif', 'Vinegar', 'Bleach', 'Steam', 'IPA'];
export const MATRIX = [
 ['Vinyl floor (bedrooms)', 'yn nnnc'],
 ['Floor tiles', 'ycccyy'],
 ['Granite worktop', 'ynnnnc'],
 ['Sintered stone (dining table, vanity tops)', 'yycccy'],
 ['Gunmetal taps, shower, accessories', 'ynnnnn'],
 ['Matte black (fridge, handles, lock)', 'ynnnnc'],
 ['Glass + mirrors', 'yncnny'],
 ['Ceramic toilet + basins', 'yycycy'],
 ['Plastic bidet seat', 'ynnnnn'],
 ['Grout + silicone', 'yncycn'],
 ['Painted walls', 'cnnnnn'],
 ['Sofa, headboards, mattresses', 'cnnncn'],
 ['Wood (walnut chairs)', 'cnnnnn'],
 ['Laminate / PVC (wardrobes, vanity cabinets)', 'ynnnnc'],
 ['TV screen', 'cnnnnn'],
 ['Window frames (aluminium)', 'ynnnny'],
].map(([k, v]) => [k, v.replace(/ /g, '')]);

// Item-by-item care, grouped by area. m = material, d = routine, x = deeper clean, n = never.
export const AREAS = [
 {id: 'floors', name: 'Floors', items: [
  {k: 'Vinyl, bedrooms', v: 'Haro Floor H852, 5 mm', m: 'Vinyl planks with a factory wear layer', d: ['Robot vacuums and mops (low water setting on vinyl rooms in the Dreame app).', 'Wipe spills at once with a damp cloth.'], x: ['Spots: damp microfibre mop with a few drops of dish soap, then a plain damp wipe.'], n: ['Steam, soaking wet mops, Cif, bleach, vinegar, wax or polish.', 'Dragging furniture: lift it. Felt pads under feet, a chair mat under the desk chair.']},
  {k: 'Tiles (living, dining, kitchen, bathrooms, yard)', v: 'Original tiles (kept)', m: 'Glazed tiles + cement grout', d: ['Robot does the dry areas every day or two.', 'Bathroom floors: flat mop with soap water weekly.'], x: ['Stuck marks: Cif Cream on the non-scratch sponge, rinse.', 'Steam is fine here if ever needed.'], n: ['Strong acids (they eat the grout).']},
  {k: 'Robot vacuum-mop', v: 'Dreame X50 Ultra (yard dock)', m: '', d: ['Empty nothing: the dock does it. Check the app for warnings.'], x: ['Weekly: wipe the dock base tray and the mop pad area.', 'Monthly: rinse the filter (dry 24 h), cut hair off the brush, wipe the sensors with a dry cloth.', 'Replace the dust bag, filter and mop pads when the app says.'], n: ['Other brands of floor liquid in the auto-dose tank.']},
 ]},
 {id: 'living', name: 'Living + dining', items: [
  {k: 'Sofa', v: 'V Haus 2233A, fabric RU002 Almond', m: 'Woven fabric (light colour)', d: ['Weekly: vacuum with the mini motor brush, also in the seams and under the cushions.', 'Fluff and turn the seat cushions so they wear evenly.'], x: ['Spill: blot (do not rub) with a dry cloth at once. Then dab with a cloth damp with water and a drop of dish soap, from the outside in. Blot dry.', 'Bigger stains: spot cleaner on warm water. Test on a hidden spot first.', 'First check the care tag under the cushions: W = water OK, S = solvent only (no water), W/S = both, X = vacuum only. Follow the tag over this page.'], n: ['Soaking the fabric, bleach, steam (unless the tag says OK), strong sun on it all day.']},
  {k: 'TV', v: 'LG 75QNED86 Mini LED', m: 'Screen with anti-glare coating', d: ['Switch off. Dust with a dry, clean microfibre, light pressure.'], x: ['Smudge: cloth barely damp with plain water, then dry cloth.'], n: ['Spraying anything on the screen, glass cleaner, alcohol, paper towels.']},
  {k: 'Chargers', v: 'UGREEN 160W, 100W and 65W × 2', m: 'Plastic', d: ['Unplug, then wipe with a dry cloth.'], x: [], n: ['Covering them while charging (they need air), sprays, water near the ports.']},
  {k: 'Apple TV + remote', v: 'Apple TV 4K (4th gen)', m: 'Plastic box, aluminium remote', d: ['Unplug, then wipe with a dry, lint-free cloth.'], x: [], n: ['Stacking things on it (it needs air), sprays, water near the ports.']},
  {k: 'Dining table', v: 'V Haus LINO T160, sintered stone top', m: 'Sintered stone (very hard, non-porous)', d: ['After meals: soap water, then dry.'], x: ['Marks: Cif Cream or the non-scratch sponge, rinse.'], n: ['Knocking the edges with heavy pots (edges can chip).', 'Products with hydrofluoric acid (rust removers).']},
  {k: 'Dining chairs', v: '6 × C9060 walnut', m: 'Wood with a lacquer finish', d: ['Dust with a dry cloth.'], x: ['Sticky marks: well-wrung damp cloth, then dry at once.'], n: ['Wet cloths left on the wood, Cif, alcohol, silicone polish sprays.']},
  {k: 'Curtains', v: 'Plus Beauty blackout (living + KY)', m: 'Fabric with blackout lining', d: ['Monthly: vacuum with the brush tool, top to bottom.'], x: ['Every 6–12 months: wash cold, gentle, hang to dry (or ask Plus Beauty). Check the label first.'], n: ['Tumble dryer or hot iron on the blackout lining.']},
  {k: 'Ceiling fans + lights', v: 'KDK K12UC (living), KDK F40GP (KY), Mino 3B (kitchen), downlights, YH009 pendant', m: '', d: ['Monthly: fan off, extendable duster on each blade. Or slide an old pillowcase over the blade and pull, so the dust stays inside.'], x: ['Sticky kitchen fan: damp cloth with soap water, then dry.'], n: ['Water near the motor or the light fittings.']},
  {k: 'Switches + sockets', v: 'Legrand Mallia Senses, champagne', m: 'Plastic with a metallic finish', d: ['Wipe with a dry or barely damp cloth.'], x: ['Disinfect: a little IPA on the cloth.'], n: ['Spraying anything at a switch or socket, Cif.']},
 ]},
 {id: 'kitchen', name: 'Kitchen', items: [
  {k: 'Worktop', v: 'Granite', m: 'Natural stone, needs its sealer', d: ['Wipe with soap water or a pH-neutral stone cleaner, then dry.'], x: ['Once a year: water test, then seal if water soaks in.', 'Wipe oil, lemon, vinegar, wine and coffee at once (they stain or etch).'], n: ['Steam, vinegar, lemon, bleach, Cif, magic eraser.']},
  {k: 'Fridge', v: 'Panasonic NR-BX471HWKS, matte black', m: 'Matte black steel doors', d: ['Fingerprints: damp microfibre, then dry.'], x: ['Monthly inside: warm water with a spoon of baking soda, then dry. Ice maker: follow the manual.', 'Every 6 months: vacuum the grille at the bottom back.'], n: ['Cif, abrasive pads, stainless steel polish, magic eraser (they leave shiny patches).']},
  {k: 'Glass sliding door', v: '10 mm frameless, top hung', m: 'Toughened glass', d: ['Glass cleaner on a blue cloth.'], x: ['Monthly: vacuum the top track and pelmet with the crevice tool.'], n: ['Scrapers or the green sponge.']},
  {k: 'Water dispenser', v: 'LG PuriCare WD518AN (rental)', m: '', d: ['Wipe the outside and the drip tray with a damp cloth.'], x: ['Filter and sterilising: LG service visits (rental).'], n: ['Opening it yourself.']},
  {k: 'Gas water heater', v: 'Rinnai REU-2008W-RS', m: '', d: ['Nothing. Keep the area around it clear.'], x: ['Any gas smell or error code: City Energy 1800 555 1661.'], n: ['Covering the vents.']},
  {k: 'Plate holders', v: 'IKEA OSTBIT × 2', m: 'Bamboo', d: ['Wipe with a damp cloth, then dry. Put plates in dry.'], x: [], n: ['Soaking, or leaving it wet (bamboo can go mouldy).']},
  {k: 'Soup ladle', v: 'IKEA FINMAT', m: 'Stainless steel', d: ['Wash with dish soap, then dry.'], x: [], n: ['Green scourers.']},
 ]},
 {id: 'baths', name: 'Bathrooms', items: [
  {k: 'Taps, showers, bidet sprays, towel bars', v: 'RIGEL MXB8614 + Quatré TSME2031, Sorento SRT92 + accessories, all gunmetal', m: 'Gunmetal finish over brass', d: ['After use: wipe dry with a soft cloth. This alone keeps them like new.'], x: ['Weekly: soap water on a soft cloth, rinse, dry.', 'Shower head: rub the rubber nozzles with a finger to clear them.'], n: ['Cif, vinegar, bleach, mould spray, toilet cleaner, alcohol, scourers. They strip the finish and it cannot be fixed. Spray glass cleaner onto the cloth, not near the taps.']},
  {k: 'Toilets', v: 'RIGEL R-WO9030F rimless', m: 'Glazed ceramic', d: ['Brush the bowl when needed.'], x: ['Weekly: toilet cleaner in the bowl, brush under the rim, flush. Outside: soap water on a pink cloth.'], n: ['Mixing toilet cleaner with bleach or mould spray.']},
  {k: 'Bidet seat', v: 'RIGEL FT-SCBD0104PS-L (common bath)', m: 'Plastic seat + nozzle', d: ['Wipe with soap water, then dry.'], x: ['Nozzle: pull out (see manual), soft toothbrush with soap water.'], n: ['Bleach, toilet cleaner, alcohol or Cif on the seat (cracks and yellows the plastic).']},
  {k: 'Basins + vanity cabinets', v: 'RIGEL R-BC1260 + R-BC7437, dark brown', m: 'Ceramic / sintered stone basin, PVC cabinet', d: ['Basin: soap water, non-scratch sponge.'], x: ['Basin marks: Cif Cream, rinse well.', 'Cabinet: damp cloth only, dry. Wipe splashes so water does not sit on the edges.'], n: ['Bleach or Cif on the cabinet fronts.']},
  {k: 'Shower glass + mirrors', v: 'Shower screen, IKEA ENHET mirror cabinets', m: 'Glass', d: ['Squeegee the glass after each shower.'], x: ['Weekly: glass cleaner on a blue cloth. Mirrors: spray the cloth, not the mirror (keeps liquid out of the edges).'], n: ['Green scourers, Cif.']},
  {k: 'Grout + silicone', v: 'Mapei Keracolor SF 111 Silver Grey', m: 'Cement grout (regrouted Dec 2026)', d: ['Keep the fan on 20–30 min after showers so it dries.'], x: ['Weekly: soap water + grout brush, rinse.', 'Black spots: mould spray on grout and silicone only, 5–10 min, rinse, ventilate.', 'Optional: water-based grout sealer once the grout is 3–4 weeks old.'], n: ['Vinegar or acid cleaners (they eat cement grout).']},
  {k: 'Floor traps + waste', v: 'Sorento SRT6534, ITTO foot-pedal waste', m: '', d: ['Pick hair out of the grate weekly.'], x: ['Monthly: lift the grate, brush it, pour a kettle of hot (not boiling) water.'], n: ['Drain cleaner crystals (can damage the trap seals).']},
  {k: 'Bathroom fan + light', v: 'Youkain YJ-1016', m: '', d: ['Run it during and after showers.'], x: ['Every 3 months: switch off, vacuum the grille with the brush tool.'], n: ['Water on it.']},
  {k: 'Toilet brushes', v: 'IKEA BOLMEN × 2', m: 'Plastic', d: ['Rinse in the flush and let it drip dry before it goes back in the holder.'], x: ['Weekly: empty the holder and wash it with soap water.'], n: []},
 ]},
 {id: 'bedrooms', name: 'Bedrooms', items: [
  {k: 'Mattresses', v: 'Dunlopillo Carlton / Richmond CoolSilk Nano-G', m: 'Latex / foam with a knitted cover', d: ['Use a breathable waterproof mattress protector (buy 3 if not yet; S$40–90 each at IKEA, Courts or Shopee). Wash it monthly.', 'Bedsheets: wash weekly.'], x: ['Every 3 months: turn head-to-foot (not upside down, unless Dunlopillo says it is two-sided). Vacuum with the mini motor brush.', 'Spill: blot, then a barely damp cloth. Spot cleaner with little water. Dry fully with the aircon or a fan.'], n: ['Soaking it, steam, ironing the cover.']},
  {k: 'Bed frames + headboards', v: 'Dunlopillo storage frames', m: 'Upholstered (fabric or leather-look)', d: ['Monthly: vacuum the headboard with the brush tool.'], x: ['Marks: barely damp cloth with a drop of soap. Leather-look: damp cloth, then dry.'], n: ['Alcohol or Cif on leather-look (cracks it).']},
  {k: 'Wardrobes', v: 'V Haus ALTO L-shape (KX), built-in (KS), KY to choose', m: 'Laminate / melamine board; matt black handles', d: ['Dust doors and shelves with a dry or barely damp cloth.'], x: ['Handles (matt black): soap water, dry.'], n: ['Wet cloths on the board edges, Cif, magic eraser on matt black.']},
  {k: 'Aircon', v: 'Daikin CTKM25ZVMG × 3 (System 3)', m: '', d: ['Every 2 weeks: open the front, pull out the 2 filters, rinse under the tap, dry in the shade, refit.'], x: ['Every 3–4 months: general servicing by a contractor (Extralect did the install).', 'Once a year or if it smells: chemical wash.'], n: ['Running it without filters, spraying the coil yourself.']},
  {k: 'Desk chair', v: 'SIHOO M57', m: '', d: ['Wipe the arms; vacuum the mesh.'], x: [], n: ['Hard castors straight on vinyl. Use a chair mat or rubber castors.']},
 ]},
 {id: 'walls', name: 'Walls, windows, doors', items: [
  {k: 'Painted walls', v: 'Nippon Odour-less All-in-1 (colour codes on Home specs)', m: 'Washable matt emulsion', d: ['Leave it 4 weeks to cure before any scrubbing.'], x: ['Marks: damp sponge with a drop of soap, light circles, then a clean damp wipe. Magic eraser for scuffs, gently.', 'Chips: touch up with the leftover tin (codes on Home specs).'], n: ['Cif, alcohol, scrubbing hard (leaves shiny patches).']},
  {k: 'Windows', v: 'Casement, new rubber seals (Mr Yap, 15 Dec)', m: 'Glass, aluminium frames, rubber gaskets', d: ['Glass cleaner inside. Frames: damp cloth.'], x: ['Old melted gasket glue: IPA on a cloth.', 'Tracks: crevice tool, then toothbrush. Once a year: a drop of silicone spray on the stay-arm hinges.'], n: ['Leaning out to clean the outside: leave the outer side to a pro or use a magnetic window cleaner with a safety cord.']},
  {k: 'Doors, handles, smart lock', v: 'Armor ATL-8200, ST Guchi, Aqara U400', m: 'Metal handles; lock with a fingerprint pad', d: ['Wipe handles with soap water, dry.'], x: ['Lock: dry soft cloth on the fingerprint pad and face. Change batteries when the app says.'], n: ['Spraying anything at the lock.']},
 ]},
 {id: 'yard', name: 'Yard + laundry', items: [
  {k: 'Stick vacuum', v: 'Dreame R10 (2025)', m: '', d: ['Empty the dust cup after each use. Charge it when the battery is low.'], x: ['Monthly: tap the dust off the filter and rinse it if the manual says washable. Dry it fully (24 h) before refitting.', 'Cut hair off the roller and the mini motor brush.'], n: ['Water or wet spills (it is a dry vacuum), or running it without the filter.']},
  {k: 'Fabric spot cleaner', v: 'Dreame N20 Steam', m: '', d: ['After each use: empty and rinse the dirty water tank, then leave it open to dry.'], x: ['Sofa: Cold Wash first. Ruffled fibres (K, 28 Dec): hold the steam just above the fabric, not touching, and stroke along the fibres.'], n: ['Pressing the steam head or scrubbing hard on the sofa fabric.']},
  {k: 'Washer', v: 'Panasonic NA-24VDW1BSG, 12 kg front-load', m: '', d: ['After the last wash of the day: wipe the rubber door seal dry, leave the door and the drawer open.'], x: ['Monthly: drum clean programme (no clothes).', 'Every 1–2 months: clean the filter at the bottom front (towel down, water comes out).', 'Rinse the detergent drawer.'], n: ['Too much detergent (causes smell and mould).']},
  {k: 'Drying rack', v: 'Steigen Halo Mini', m: 'Aluminium', d: ['Wipe the bars with a damp cloth now and then.'], x: [], n: ['Overloading it.']},
  {k: 'Towels + washcloth', v: 'IKEA LUDDVIAL × 2, VÅGSJÖN', m: 'Towel fabric', d: ['Wash before the first use, then weekly. Follow the care label.'], x: [], n: ['Fabric softener (towels soak up less).']},
  {k: 'Clothes rack', v: 'IKEA MULIG, white', m: 'Coated metal', d: ['Wipe with a damp cloth, then dry.'], x: [], n: ['Overloading it.']},
  {k: 'Ironing board', v: 'HC mesh top (AEON)', m: 'Mesh top, padded cover', d: ['Let the cover dry and cool before folding it away.'], x: ['Cover: follow its care label.'], n: ['Leaving a hot iron face down on it.']},
  {k: 'Iron', v: 'Philips DST6120/20 (OptimalTEMP, no temperature dial)', m: '', d: ['Empty the water tank after use and let it cool before storing.', 'Wipe the soleplate with a damp cloth once it is cool.'], x: ['Descale the way the Philips manual says.'], n: ['Leaving it on and unattended, even with auto shut-off.', 'Metal scourers on the soleplate.']},
 ]},
];

// The routine. Each line: how often, the jobs.
export const ROUTINE = [
 ['Every day', 'Robot runs. Squeegee the shower glass. Wipe the taps dry. Wipe kitchen spills.'],
 ['Every week', 'Bathrooms (toilets, basins, glass, floor, hair out of traps). Vacuum the sofa. Dust with the duster. Wash bedsheets. Wipe the fridge doors and handles.'],
 ['Every 2 weeks', 'Aircon filters (3 rooms).'],
 ['Every month', 'Fans + lights. Curtains (vacuum). Washer drum clean. Robot filter + brush. Fridge inside. Mould check on grout + silicone. Wash mattress protectors. Floor trap deep clean.'],
 ['Every 3–4 months', 'Aircon servicing. Turn the mattresses. Bathroom fan grilles. Vacuum the mattresses.'],
 ['Every 6–12 months', 'Granite water test + seal. Wash curtains. Window tracks + hinges. Sofa deep clean (spot cleaner or a pro). Aircon chemical wash.'],
];

const SYM = {y: ['✓', 'OK'], c: ['!', 'Careful'], n: ['✗', 'Never']};
const PICK = {have: 'Bought', buy: 'Buy', maybe: 'Worth it', skip: 'Skip'};
const list = (t, a, cls) => a.length ? `<div class="cr-${cls}"><b>${h(t)}</b><ul>${a.map(x => `<li>${h(x)}</li>`).join('')}</ul></div>` : '';

export function carePage() {
 const tools = `<section class="cr-box" id="cr-tools" aria-labelledby="cr-tools-h"><h2 id="cr-tools-h">Tools: what to buy, what to skip</h2><p class="cr-sub">Floors are done by the Dreame robot. These cover everything else.</p>
<ul class="cr-tools">${TOOLS.map(t => `<li class="cr-tool is-${t.pick === 'have' ? 'buy' : t.pick}"><span class="cr-pick">${PICK[t.pick]}</span><b>${h(t.name)}</b>${t.price ? `<small class="cr-price">${h(t.price)}</small>` : ''}<p>${h(t.why)}</p>${t.alt ? `<p class="cr-alt">Other option: ${h(t.alt)}</p>` : ''}</li>`).join('')}</ul></section>`;
 const kit = `<section class="cr-box" id="cr-kit" aria-labelledby="cr-kit-h"><h2 id="cr-kit-h">Cleaning kit</h2><p class="cr-sub">All from FairPrice, Guardian, Watsons, Daiso, IKEA or Shopee. Rule of thumb: start with a damp microfibre, then soap water, and only go stronger if this page says so.</p>
<ul class="cr-kit">${KIT.map(k => `<li><b>${h(k.name)}</b><small>${h(k.where)}</small><p>${h(k.use)}</p>${k.no ? `<p class="cr-no">${h(k.no)}</p>` : ''}</li>`).join('')}</ul></section>`;
 const matrix = `<section class="cr-box" id="cr-safe" aria-labelledby="cr-safe-h"><h2 id="cr-safe-h">What is safe on what</h2><p class="cr-sub"><span class="cr-y">✓</span> OK · <span class="cr-c">!</span> careful, read the steps below · <span class="cr-n">✗</span> never. Soap = a few drops of dish soap in water. Bleach = bleach or mould spray. IPA = 70% isopropyl alcohol.</p>
<div class="cr-tablewrap"><table class="cr-table"><thead><tr><th scope="col">Surface</th>${COLS.map((c, i) => `<th scope="col" title="${h(c)}"><span aria-hidden="true">${h(COL_SHORT[i])}</span><span class="cr-sr">${h(c)}</span></th>`).join('')}</tr></thead><tbody>${MATRIX.map(([k, v]) => `<tr><th scope="row">${h(k)}</th>${[...v].map((x, i) => `<td class="cr-${x}"><span aria-hidden="true">${SYM[x][0]}</span><span class="cr-sr">${h(COLS[i])}: ${SYM[x][1]}</span></td>`).join('')}</tr>`).join('')}</tbody></table></div></section>`;
 const item = it => `<details class="cr-item"><summary><b>${h(it.k)}</b><small>${h(it.v)}</small></summary>${it.m ? `<p class="cr-m">Material: ${h(it.m)}</p>` : ''}${list('Routine', it.d, 'd')}${list('Deeper clean', it.x, 'x')}${list('Never', it.n, 'n')}</details>`;
 const areas = AREAS.map(a => `<section class="cr-area" id="cr-${h(a.id)}"><h2>${h(a.name)}</h2>${a.items.map(item).join('')}</section>`).join('');
 const routine = `<section class="cr-box" id="cr-routine" aria-labelledby="cr-routine-h"><h2 id="cr-routine-h">Routine</h2><dl class="cr-routine">${ROUTINE.map(([k, v]) => `<div><dt>${h(k)}</dt><dd>${h(v)}</dd></div>`).join('')}</dl></section>`;
 const jump = [['tools', 'Tools'], ['kit', 'Kit'], ['safe', 'Safe on what'], ['routine', 'Routine'], ...AREAS.map(a => [a.id, a.name])];
 return `<section class="cr-page">
${pageHead('care', {title: 'Home care', sub: 'How to clean and look after everything we bought: tools, products, and easy steps per item. Models and paint codes are on <a href="/specs">Home specs</a>.'})}
<nav class="ck-jump cr-jump" aria-label="Sections">${jump.map(([id, n]) => `<a href="#cr-${h(id)}"><b>${h(n)}</b></a>`).join('')}</nav>
${tools}${kit}${matrix}${routine}
<p class="cr-sub cr-tapnote">Tap an item to open its steps. If a care label or manual says something different, follow the label.</p>
${areas}
<p class="ck-links"><a class="button secondary" href="/specs">Home specs</a><a class="button secondary" href="/docs#warranties">Warranties</a></p>
</section>`;
}
