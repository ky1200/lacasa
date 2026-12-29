import {pageHead} from './ui.mjs';
// /schedule: one week-by-week calendar of the renovation for everyone we work with (I-Niche, aircon, V Haus, ANZ…).
// Starts from John's "LaCasa Schedule" (I-Niche, 26 Nov 2026). Saved as one JSON list under the visit_notes key
// "sch:log" (PUT /api/schedule/log); the family adds and changes entries in public/schedule.js.
import {sgToday} from './buy.mjs';

const h = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
export const SCH_KEY = 'sch:log';

// Everyone we work with. `c` is the tag colour.
export const PARTIES = [
 {id: 'iniche', n: 'I-Niche', full: 'I-Niche Design (main contractor)', who: 'John Yong · WhatsApp group "Renovation Lacasa"', c: '#c56a1f', does: 'Hacking, walls, ceiling, tiling, electrical, painting, doors, glass, vinyl, fitting the sanitary ware. Sundays off.'},
 {id: 'aircon', n: 'Aircon', full: 'Aircon: Daikin iSmile Eco+ System 3, 3 × 9,000 BTU', who: 'Uncle William · installed Fri 11 – Mon 14 Dec', c: '#2f7d8c', does: 'Replaced the 3 old units with new piping, 11–14 Dec; all 3 cold (K, 14 Dec). Serials on Documents.'},
 {id: 'vhaus', n: 'V Haus', full: 'V Haus Living (JB), order 03460', who: 'Jason Yee', c: '#6b4f9e', does: 'KX L-shape wardrobe (measure Sat 5 Dec), sofa (Dec), LINO dining set (mid–end Jan).'},
 {id: 'anz', n: 'ANZ', full: 'ANZ Home Furniture (JB) · Dunlopillo', who: 'Sales order 155571', c: '#3d6fb6', does: '3 beds + mattresses: delivery Tue 22 Dec. Balance RM12,000 by 19 Dec.'},
 {id: 'bath', n: 'Bathroom shop', full: 'Bathroom fittings (Heritage / RIGEL)', who: 'Heritage Bathroom Gallery', c: '#3f8f5a', does: 'Toilets, showers, taps, bidets. Delivered to site by 11 Dec so I-Niche can fit them on 15 Dec.'},
 {id: 'mcst', n: 'Management', full: 'La Casa management (Exceltec)', who: 'info@la-casa.com.sg · 6469 7405', c: '#7a6a55', does: 'Renovation permit 3–31 Dec, hacking dates, S$1,000 deposit (paid). Works: weekdays 9–6, Sat 9–1.'},
 {id: 'lawyer', n: 'Lawyer', full: 'Pertinent Law LLP', who: 'Keys handover', c: '#8a5a6a', does: 'Keys released Thu 3 Dec, 4–6pm.'},
 {id: 'sp', n: 'SP', full: 'SP Group (utilities)', who: 'SP Services account', c: '#9a8a2a', does: 'Electricity and water on from Sat 5 Dec.'},
 {id: 'starhub', n: 'StarHub', full: 'StarHub UltraSpeed 5Gbps Mesh (signed 8 Dec, StarHub shop)', who: 'StarHub', c: '#b2457a', does: 'Fibre + 2 TP-Link HB615 Wi-Fi 7 routers installed Wed 16 Dec 9–11am.'},
 {id: 'shops', n: 'Appliances', full: 'Appliance deliveries and installs', who: 'COURTS · Audio House · Dreame · Steigen', c: '#5a6b7a', does: 'Washer, fridge, TV (keep boxed until the TV wall is done), Dreame robot (after the final clean), Steigen drying rack (after painting).'},
 {id: 'ikea', n: 'IKEA', full: 'IKEA (KS wardrobe)', who: 'IKEA Singapore', c: '#b08a00', does: 'KS picks his PAX after the wall is measured.'},
 {id: 'family', n: 'Family', full: 'Family (our own jobs)', who: 'KY · KX · KS', c: '#24211d', does: 'Things we must buy, bring or decide by a date.'},
];
export const KINDS = [['work', 'Work'], ['measure', 'Measure'], ['delivery', 'Delivery'], ['meet', 'Meeting'], ['due', 'Deadline'], ['other', 'Other']];
const PID = new Set(PARTIES.map(p => p.id)), KID = new Set(KINDS.map(k => k[0]));

// Starting list: John's schedule (I-Niche, received 26 Nov) + what we know of the others.
export const SCH_SEED = [
 {id: 'a0', who: 'iniche', kind: 'meet', date: '2026-12-03', end: '', time: '2pm', t: 'Choose tiles with John at Hafary', note: 'Common bathroom half-wall + niche tiles, grout colour. Matt or lightly textured is easiest to clean; light grey grout hides stains.'},
 {id: 'a1', who: 'lawyer', kind: 'meet', date: '2026-12-03', end: '', time: '4–6pm', t: 'Get the keys, enter La Casa', note: 'Keys released by the lawyers.'},
 {id: 'a2', who: 'iniche', kind: 'meet', date: '2026-12-03', end: '', time: 'Evening', t: 'Site meeting at La Casa: John + electrician', note: 'Confirm the final quotation and prices, sockets, switches, lights, fan points, Cat6. Use the 3 Dec checklist page (More › 3 Dec checklist). Sign and pay the 10% only when the quote is final.'},
 {id: 'a2b', who: 'family', kind: 'due', date: '2026-12-09', end: '', time: 'early', t: 'Tampoi early morning: all lights, fans, switches + sockets; into SG at night', note: 'K, 8 Dec: Sorento bathroom fittings all bought already. Wed 9 Dec: Tampoi for every light on John\'s list, MAVA living fan, Fanco kitchen corner fan, switches and sockets (Schneider AvatarOn recommended). Keep receipts; bring everything into SG the same night.'},
 {id: 'a3', who: 'iniche', kind: 'work', date: '2026-12-04', end: '', t: 'Clear debris, protect the flat', note: ''},
 {id: 'a4', who: 'iniche', kind: 'work', date: '2026-12-04', end: '', t: 'Hacking (day 1 of 3)', note: 'Hacking is on 4, 7 and 8 Dec (confirmed). John’s schedule still says 4 + 5 Dec: ask him for a revised schedule. Ask him to hack the KX room by 7 Dec so the wall is bare for V Haus on 8 Dec.'},
 {id: 'a4b', who: 'iniche', kind: 'work', date: '2026-12-07', end: '2026-12-08', t: 'Hacking (days 2 and 3)', note: 'The half wall and false ceiling on John’s schedule (7–9 Dec) may move a little later.'},
 {id: 'a6', who: 'iniche', kind: 'measure', date: '2026-12-04', end: '', t: 'Measure ventilation fan', note: ''},
 {id: 'a7', who: 'iniche', kind: 'work', date: '2026-12-07', end: '2026-12-09', t: 'Build half-height wall + regrout', note: 'Common bathroom. Built on top of the existing tiled floor (floor not touched, no waterproofing needed).'},
 {id: 'a8', who: 'iniche', kind: 'work', date: '2026-12-07', end: '2026-12-08', t: 'False ceiling / partition wall', note: ''},
 {id: 'a9', who: 'iniche', kind: 'measure', date: '2026-12-07', end: '', t: 'Measure veneer door', note: 'Our amendment list asks to remove E1: check with John.'},
 {id: 'gas1', who: 'family', kind: 'meet', date: '2026-12-08', end: '', time: '10am', t: 'Done: City Energy check: gas supply OK, the old Paloma heater leaks gas: replace it', note: 'City Energy, 8 Dec: the gas supply has no issue; the heater itself is not safe and leaks gas, so replace it. Keep the gas valve to the heater OFF until the new one is in.'},
 {id: 'gas2', who: 'family', kind: 'work', date: '2026-12-15', end: '', time: '10am–12pm', t: 'Done: gas heater installed by CRC (Rinnai REU-2008W-RS), all checks OK, S$654 paid', note: 'Done 15 Dec 10:45am–12:44pm, CRC invoice C263041 (on Documents): hot water OK, no gas leak, safe-to-use statement signed, old Paloma removed. S$654 paid by PayNow. Rinnai serial 26.03-100129. Heater bought 8 Dec at City Energy, S$1,487 by card.'},
 {id: 'win1', who: 'family', kind: 'meet', date: '2026-12-09', end: '', time: '9:30am', t: 'Window contractor: check the peeling window rubber seals + quote', note: 'K, 8 Dec: uncle comes to look at the casement window rubber seals and give a quote. Ask: price per window, rubber type (EPDM), also check the stay arms and rivets, how long it takes, warranty. Management asked for the original window contractor too.'},
 {id: 'win2', who: 'family', kind: 'work', date: '2026-12-14', end: '2026-12-16', time: '', t: 'Done: window rubber seals replaced (Mr Yap), paid 15 Dec', note: 'K, 15 Dec: windows done. Balance S$1,900 paid by PayNow 15 Dec 2:21pm (ref 2612153015919325), S$100 less than the S$2,000 balance (discount from Mr Yap). S$500 deposit 9 Dec, so S$2,400 in all. Paid by Mum. Care: clean melted gasket residue with IPA.'},
 {id: 'plumb2', who: 'iniche', kind: 'work', date: '2026-12-17', end: '', time: '', t: 'Plumber 2nd visit (LCL, via John): fit the left-inlet bidet seat + fix the master shower set', note: 'John, 16 Dec: plumber comes Thu 17 Dec. Common bidet seat exchanged at Rigel 16 Dec for FT-SCBD0104PS-L (left inlet). Check: no drips at the valve and hose, seat level, shower set fixed.'},
 {id: 'mc-ez', who: 'mcst', kind: 'due', date: '2026-12-11', end: '', time: '', t: 'Done: access cards sorted (K, 27 Dec)', note: 'K, 8 Dec: management forms handed in. Left: the access card form needs the ez-link cards to register (buy at 7-Eleven or an MRT station). Car registration needs a Singapore car: not for now.'},
 {id: 'a9w', who: 'iniche', kind: 'work', date: '2026-12-08', end: '', t: 'Electrician: wiring', note: 'K, 6 Dec. After this John sends the updated list of what to buy (switches, sockets, lights, etc).'},
 {id: 'c-u400', who: 'shops', kind: 'work', date: '2026-12-17', end: '', time: '9am', t: 'Aqara U400 lock install 9am: new hole above, old lock kept, NOT powered yet', note: 'K, 14 Dec: installer drills a new hole above; the original lock is not touched. John asked: do not use the new lock at first (K agreed); keep using the old lock. Paid S$577.61 8 Dec. Aqara Home account (region SG) first. 45 min–1.5 h, drilling + dust. Installer does not set up the app: we add it, then update the firmware. John, 16 Dec: make sure the installer does not power the new lock yet.'},
 {id: 'a10', who: 'iniche', kind: 'work', date: '2026-12-08', end: '2026-12-09', t: 'Replace window film', note: ''},
 {id: 'a11', who: 'iniche', kind: 'work', date: '2026-12-16', end: '2026-12-17', t: 'Painting: in progress since Wed 16 Dec', note: 'K, 16 Dec: painting started. Nippon Odour-less All-in-1: 1003P living/dining/kitchen/corridor, 2274P KY, 1082P KX, 3208P KS; ceilings Anti-Mould Ceiling White; Ultra 5100 sealer. Tins on Documents. Ask John to keep the leftovers.'},
 {id: 'a12', who: 'iniche', kind: 'work', date: '2026-12-10', end: '', t: 'Polish master bathroom floor', note: ''},
 {id: 'a13', who: 'iniche', kind: 'work', date: '2026-12-10', end: '', t: 'Install ceiling fans', note: 'We supply the fans: on site by 9 Dec.'},
 {id: 'a14', who: 'iniche', kind: 'measure', date: '2026-12-10', end: '2026-12-11', t: 'Measure glass door + shower screen', note: ''},
 {id: 'a16', who: 'iniche', kind: 'delivery', date: '2026-12-11', end: '2026-12-12', t: 'Lights + bathroom fittings on site', note: 'John (6 Dec): toilet fittings delivered by 11–12 Dec. Heritage delivers Thu 10 Dec; Sorento items and Tampoi lights also by 12 Dec.'},
 {id: 'a17', who: 'iniche', kind: 'work', date: '2026-12-15', end: '', t: 'Plumber 9–9:30am: install toilets + bathroom fittings (Tue)', note: 'John, 14 Dec: plumber reaches 9–9:30am. Master mirror not bought yet, so it is not part of Tue (John: see once it is bought). Check both WO9030F toilets for cracks before fitting (collars: common VT112, master VT103). Heights sheet on Bathrooms: basin rim common 88 / master 82, shower bar 105 / 95–100, rain head 205–210 / 195.', time: '9–9:30am'},
 {id: 'iniche-xtra', who: 'iniche', kind: 'due', date: '2026-12-15', end: '', time: '', t: 'John sends the extra charges list (Mon night or Tue): review before any extra work', note: 'K, 14 Dec: asked John to tell us each extra charge and its cost first. John will tabulate the additional cost tonight or tomorrow. Check every line against the S$20,000 quote before agreeing.'},
 {id: 'mirror-m', who: 'family', kind: 'other', date: '', end: '', time: '', t: 'KX: buy the master bathroom mirror, then John fits it (or we do)', note: 'K, 14 Dec: KX has not bought it yet, so it is not fitted with the Tue plumbing. John: once the mirror is bought, we see how. If John cannot, we fit it ourselves later. Mirror centre about 145–158 cm (Bathrooms page).'},
 {id: 'k-v14', who: 'family', kind: 'other', date: '2026-12-14', end: '', time: '', t: 'Mon: K need not go (John) – tiler grouting + aircon finishing', note: 'John, 12 Dec: Monday only the tiler uncle (grouting) and the aircon guy. Toilet swap done: 2 × R-WO9030F delivered (Rigel DO213337049). Ask William for a video of all 3 units cold; pay S$4,500 after K tests Tue. Confirm with Mr Yap who opens the door. Measurements move to Tue.'},
 {id: 'k-v15', who: 'family', kind: 'meet', date: '2026-12-15', end: '', time: 'by 9am', t: 'K on site Tue by 9am: plumber 9–9:30, confirm every fitting spot with John', note: 'John, 14 Dec: plumber 9–9:30am. Measure first: half-height wall top, ceilings, basin top thickness, master step. Mark spots from the Fitting heights sheet before drilling. Gas 10am–12pm (S$654 cash). Plumber: SRTWT904 angle valve + cap at the yard robot point. Aircon paid S$4,600 (15 Dec). No master mirror yet.'},
 {id: 'vh-sofa-paid', who: 'vhaus', kind: 'other', date: '2026-12-14', end: '', time: '10:22am', t: 'Sofa paid in full to V Haus (RM3,200)', note: 'Public Bank transfer, ref 919937. Balance left on order 03460: RM7,188.62 for the KX wardrobe + dining set.'},
 {id: 'vh-paid', who: 'vhaus', kind: 'other', date: '2026-12-17', end: '', time: '', t: 'V Haus balance RM7,188.62 paid by Mum (card): order fully paid', note: 'Acknowledgement 2625. All 3 pieces delivered Tue 22 Dec.'},
 {id: 'ks-handles', who: 'family', kind: 'other', date: '2026-12-14', end: '', time: '11:57am', t: 'KS wardrobe handles bought: 6 × AVIO A362 matt black (RM30 cash)', note: 'Ginmit Trading, JB. 160 mm hole centres, 220 mm long. Fit on the old KS built-in wardrobe; check the old screw holes match before painting.'},
 {id: 'homepod-buy', who: 'family', kind: 'other', date: '2027-01-04', end: '', time: '10am', t: 'Reminder: buy 2 HomePod + 1 HomePod mini 2 before the Apple TV comes', note: '2 × HomePod (2nd gen), S$499 each, same colour, for the front. 1 × HomePod mini 2, white, S$199, to pair with the one at home, for the back (must be mini 2). About S$1,197, not bought yet. Apple TV arrives 15–22 Jan.'},
 {id: 'r10-order', who: 'shops', kind: 'other', date: '2026-12-23', end: '', time: '', t: 'Done: Dreame R10 stick vacuum bought from COURTS online (S$239)', note: 'Free delivery, date to confirm with COURTS (indent item, usually 3–5 working days). 2-year warranty.'},
 {id: 'n20-order', who: 'shops', kind: 'other', date: '2026-12-25', end: '', time: '', t: 'Done: Dreame N20 Steam spot cleaner bought on Shopee (S$344, SPayLater)', note: 'Dreame Official Store, bought by KY. Delivered by 27 Dec. SPayLater instalments and dates to confirm.'},
 {id: 'atv-order', who: 'shops', kind: 'other', date: '2026-12-22', end: '', time: '', t: 'Done: Apple TV 4K bought from Apple online, paid in full by KY (S$399)', note: 'Order ending 2355. Arrives 15–22 Jan 2027.'},
 {id: 'atv-del', who: 'shops', kind: 'delivery', date: '2027-01-15', end: '2027-01-22', time: '', t: 'Apple TV 4K arrives (any day 15–22 Jan)', note: 'Paid in full, nothing to pay. Apple updates the date when it ships. Someone home to receive it.'},
 {id: 'atv-remind', who: 'family', kind: 'other', date: '2027-01-15', end: '', time: '10am', t: 'Reminder: Apple TV 4K due 15–22 Jan, check the delivery date with Apple', note: 'Order ending 2355, paid in full. Get an HDMI cable (not in the box). When it comes: photo the serial label, then plug it into the main HB615 by LAN cable.'},
 {id: 'mum-ikea', who: 'shops', kind: 'other', date: '2026-12-22', end: '', time: '', t: 'Done: Mum paid IKEA Tampines S$43.10 (small home items)', note: 'Clothes rack, 2 toilet brushes, soup ladle, 2 bath towels, washcloth, 2 plate holders. Paid by card; receipt on the Documents page.'},
 {id: 'ug-order', who: 'shops', kind: 'other', date: '2026-12-29', end: '', time: '', t: 'Done: UGREEN chargers ordered on TikTok Shop (S$171.40 in 3 orders)', note: '4 chargers + a free gift, shared between KY, KS and the living room. KS paid S$80, KY S$91.40.'},
 {id: 'ug-del1', who: 'shops', kind: 'delivery', date: '2026-12-30', end: '', time: '', t: '3 UGREEN chargers arrive (160W wall, 65W wall, 65W desktop)', note: 'TikTok Shop estimate. Nothing to pay. Photo each label.'},
 {id: 'ug-del3', who: 'shops', kind: 'delivery', date: '2026-12-30', end: '2027-01-02', time: '', t: 'UGREEN free gift arrives (Socket & Docking Station 65182), any day 30 Dec – 2 Jan', note: 'TikTok Shop estimate. UK plug (K checked). Photo the label.'},
 {id: 'ug-del2', who: 'shops', kind: 'delivery', date: '2027-01-03', end: '2027-01-10', time: '', t: 'UGREEN 100W desktop charger arrives, any day 3–10 Jan', note: 'TikTok Shop estimate. Nothing to pay. Photo the label.'},
 {id: 'mum-aeon', who: 'shops', kind: 'other', date: '2026-12-23', end: '', time: '', t: 'Done: Mum paid AEON Taman Maluri RM323.05 (ironing board + home supplies)', note: 'Ironing board, floor, toilet, glass and mould cleaners, dish soap, toilet paper, tissues, body wash, chopsticks. Receipt on the Documents page. Also bought at AEON: Philips DST6120/20 iron, RM299 (RM500 voucher used, the rest paid by Mum, amount to confirm).'},
 {id: 'mum-curt', who: 'family', kind: 'other', date: '2026-12-13', end: '', time: '5:30pm', t: 'Mum paid Plus Beauty Curtain: 2 curtains + 3 queen bedsheets (RM1,680)', note: 'One bill, Visa, invoice 000051. Curtains for the living room + KY room, custom made: hang after painting, up by 30 Dec.'},
 {id: 'k-w16', who: 'family', kind: 'other', date: '2026-12-16', end: '', time: '11am–5pm', t: 'K away 11am–5pm (interview); John: K not needed Wed', note: 'John, 14 Dec: Wed no need for K (vinyl + painting). K at La Casa 8:45am for StarHub 9–11am, then pair the aircons in the Daikin app, leave about 11am. WhatsApp photos, call only if urgent. Mr Yap paid only after K checks the windows Thu. Evening: check vinyl + glass, make the Aqara account.'},
 {id: 'a-grout', who: 'iniche', kind: 'work', date: '2026-12-14', end: '', time: '', t: 'Tiler uncle: grouting (Mon)', note: 'John, 12 Dec: Monday the tiler does the grouting (full regrout of both bathrooms + the 100 mm floor traps).'},
 {id: 'a18', who: 'iniche', kind: 'work', date: '2026-12-15', end: '', t: 'Install sanitary ware (with 14 Dec)', note: 'Part of the 14–15 Dec bathroom install.'},
 {id: 'a19', who: 'iniche', kind: 'work', date: '2026-12-15', end: '', t: 'Install doors', note: ''},
 {id: 'a-glass', who: 'iniche', kind: 'work', date: '2026-12-16', end: '2026-12-17', t: 'Glass door install (Wed or Thu)', note: 'John, 11 Dec: kitchen glass door on Wed 16 or Thu 17 Dec.'},
 {id: 'a20', who: 'iniche', kind: 'work', date: '2026-12-16', end: '2026-12-17', t: 'Vinyl flooring: in progress since Wed 16 Dec (bedrooms)', note: 'K, 16 Dec: vinyl started (Haro H852 + skirting in the 3 bedrooms). New vinyl must be covered before painting; doors trimmed after.'},
 {id: 'a-elec17', who: 'iniche', kind: 'work', date: '2026-12-17', end: '', time: '', t: 'Electrician Thu (John): final fix + bathroom vent fan, time TBC', note: 'John, 14 Dec: electrician Thu 17 Dec (with the U400 at 9am). Quote: living lights + moved point, cove LED strips + drivers, 5 double sockets, Cat6, 2-way switches, common bath vent fan + grill (K thinks Thu). Ask the time. Doorbell switch (Legrand 281040). Test everything before Fri.'},
 {id: 'a21', who: 'iniche', kind: 'work', date: '2026-12-17', end: '', t: 'Touch-up painting', note: ''},
 {id: 'a-glass2', who: 'iniche', kind: 'work', date: '2026-12-17', end: '', time: '', t: 'Shower screen (master) + fixed glass panel (common): Thu 17 Dec', note: 'John, 16 Dec: his team installs the shower screen tomorrow. Quote E3 + E4, frameless 10 mm. Check: door swings clear of the toilet and basin, no leaks past the glass.'},
 {id: 'a-doors', who: 'iniche', kind: 'work', date: '2026-12-17', end: '', time: '', t: 'New room door install: Thu 17 Dec', note: 'John, 16 Dec: room door installed tomorrow. Quote E1: 1 new room door in veneer (S$580) + 2 Nyatoh frames. A 2nd new door would be an extra charge. Doors trimmed to clear the vinyl (F2c).'},
 {id: 'a-clean', who: 'iniche', kind: 'work', date: '2026-12-19', end: '', time: '9am–1pm', t: 'John paints the door frames, then cleans the whole house (K checks)', note: 'K, 18 Dec: Sat 19 Dec John touches up the door frame paint, then his cleaner cleans the whole house (+ acid wash both bathrooms). K goes in to check. Check bathrooms, tracks and window ledges.'},
 {id: 'a-last18', who: 'iniche', kind: 'work', date: '2026-12-18', end: '', time: '12–5pm', t: 'John’s last works (K not going in): painting, electrician touch-ups + finish, door paint/veneer', note: 'K, 17 Dec: handover moved to Mon 21 Dec; K takes a break and does not go in on Fri 18 Dec. John’s team finishes painting, the electrician’s touch-ups and finishing, door paint/veneer and all touch-ups.'},
 {id: 'a22', who: 'iniche', kind: 'work', date: '2026-12-22', end: '', time: '', t: 'FINAL HANDOVER Tue 22 Dec at La Casa: meet John + pay the S$10,000 balance', note: 'K, 18 Dec: moved from Mon 21 Dec. Walk every room with John: defects list in writing (14 days to report), all keys + remotes back, photos. Agree the extra charges first, then pay S$10,000 (Mum). Same day: V Haus + Dunlopillo deliveries.'},
 {id: 'grout21', who: 'iniche', kind: 'work', date: '2026-12-21', end: '', time: '', t: 'Grout uncle: final touch-ups to the grout not done well', note: 'K, 18 Dec: John’s grout worker comes Mon 21 Dec to redo the spots not done well before. Check both bathrooms and the kitchen after.'},
 {id: 'd3', who: 'shops', kind: 'meet', date: '2026-12-05', end: '', time: '10–11am', t: 'Aircon Rescue: site visit for the 2nd aircon quote', note: 'Ask: System 3 with new piping; KY unit on the partition wall (backing, trunking, drain slope); permit with management; warranty.'},
 {id: 'd1', who: 'family', kind: 'meet', date: '2026-12-06', end: '', time: '', t: 'At La Casa: check the hacking, photo every light point and fitting', note: 'Sunday: no works. Photo each light point, fan point and bathroom fitting spot, for the shopping list.'},
 {id: 'd2', who: 'family', kind: 'due', date: '2026-12-11', end: '', time: '', t: 'WhatsApp Audio House: fix the TV, washer, fridge delivery date', note: 'One week before delivery (after 18 Dec). WhatsApp 8533 5761. Late changes cost a fee.'},
 {id: 'b1', who: 'sp', kind: 'other', date: '2026-12-05', end: '', time: '10am', t: 'Electricity + water on', note: 'Same time as Aircon Rescue: one person on site. Ask SP: meters read and on, account in the owner’s name, first bill date, GIRO.'},
 {id: 'b2', who: 'vhaus', kind: 'measure', date: '2026-12-05', end: '', time: '4–5pm', t: 'V Haus measures the KX wardrobe (Moover Transport)', note: 'Moover Transport comes for V Haus, ETA 4–5pm; the driver calls before arriving; may be late (customs or weather). Management office closes 1pm on Sat: check they may enter. Decide body colour, doors and inside layout by then.'},
 {id: 'b3', who: 'family', kind: 'delivery', date: '2026-12-10', end: '', time: '', t: 'Sorento bathroom fittings + Tampoi lights, fans, switches on site', note: 'K, 8 Dec: Sorento items (bidets, 2-way valves, gunmetal accessories) bought; lights, fans and switches bought 9 Dec. All on site 10 Dec, with the Heritage delivery 1–4pm, ready for John\'s 14–15 Dec install.'},
 {id: 'b3f', who: 'family', kind: 'due', date: '2026-12-09', end: '', t: 'Ceiling fans on site', note: 'John installs the fans on 10 Dec.'},
 {id: 'b4', who: 'bath', kind: 'delivery', date: '2026-12-10', end: '', t: 'Sorento small bathroom items on site (bought)', note: 'Bought by 8 Dec at Sorento JB: towel bars, roll holders, hooks (gunmetal) for both bathrooms, master hand bidet, 2-way angle valves. On site 10 Dec.'},
 {id: 'b12', who: 'bath', kind: 'delivery', date: '2026-12-14', end: '', time: 'after 2pm', t: 'Done: correct toilets delivered – 2 × R-WO9030F (Rigel DO213337049)', note: 'Rigel delivery order DO213337049, 14 Dec: 2 × R-WO9030F one-piece WC suite, F-trap (floor outlet). Replaces the wrong WO9030FA bowls (they go back). Check both for cracks before John fits them Tue 15 Dec; Rigel damage claims within 7 working days, by Wed 23 Dec.'},
 {id: 'b9', who: 'vhaus', kind: 'delivery', date: '2026-12-22', end: '', time: '10:30am', t: 'V Haus delivers the sofa, KX wardrobe + dining set at 10:30am (all paid)', note: 'V Haus, 17 Dec: rushed the order, all 3 pieces on Tue 22 Dec (same day as the Dunlopillo bed frames + mattresses). Fully paid 17 Dec (Mum). Check every piece on arrival; defects within 3 days (by Fri 25 Dec).'},
 {id: 'b11', who: 'family', kind: 'delivery', date: '2026-12-21', end: '', time: '11am–4pm', t: 'Audio House delivery Mon 21 Dec 11am–4pm (confirmed): TV, washer, fridge', note: 'K, 17 Dec: confirmed 11am–4pm. WhatsApp 8533 5761. LG installs the TV on the wall. Check the fridge top gap and the washer hoses; keep the boxes 7 days.'},
 {id: 'b5', who: 'anz', kind: 'delivery', date: '2026-12-22', end: '', time: '2–5pm', t: 'Dunlopillo: 3 beds + mattresses delivered 2–5pm (driver calls first)', note: 'ANZ Home Furniture, 19 Dec: delivery 4–6pm, the driver calls before coming. Fully paid (RM12,000 balance by KX 19 Dec). Check hydraulics and mattress labels before signing.'},
 {id: 'b6', who: 'family', kind: 'due', date: '2026-12-07', end: '', t: 'Choices to John: door handles (paint colours, door varnish, grout done 6 Dec)', note: 'Paint: Hush White (living), Tranquil Moment (KY), Ash White (KX), Bonito Flakes (KS). Doors varnished. Grout: John matches the tiles. Painting starts about 9 Dec.'},
 {id: 'b8', who: 'family', kind: 'other', date: '2026-12-30', end: '', t: 'MOVE-IN DAY: Wong family moves in', note: 'Official move-in date chosen by the parents (Chinese custom). Beds come 22 Dec; works, cleaning and the Audio House delivery must be done before this.'},
 {id: 'b10', who: 'family', kind: 'due', date: '2027-01-01', end: '', t: 'Property tax due (IRAS)', note: 'From the completion letter. Check the bill in myTax Portal; apply for the owner-occupier rate after the IRAS letter.'},
 {id: 'b7', who: 'mcst', kind: 'due', date: '2026-12-31', end: '', t: 'Renovation permit ends', note: 'Works must finish by 31 Dec.'},
 {id: 'c1', who: 'aircon', kind: 'work', date: '2026-12-11', end: '2026-12-14', t: 'Aircon install: done Mon 14 Dec, all 3 cold', note: 'K, 14 Dec: done, cold air confirmed. Daikin MKM75ZVMG (E0103402) + 3 × CTKM25ZVMG (E0272489, E027259B, E0274267), Uncle William. All done, old units taken away. Ceiling hole: access panel instead of patching (ask John). PAID S$4,600 15 Dec (bank transfer). Get his invoice for the warranty.'},
 {id: 'c-acw', who: 'aircon', kind: 'other', date: '2026-12-17', end: '', time: '', t: 'Done 28 Dec: Daikin aircon warranty registered (certificate 2026122810494211AC)', note: 'Ask William first if he already registered it. Serials: outdoor E0103402; indoor E0272489, E027259B, E0274267; installed 14 Dec; installer Uncle William; keep his invoice. Daikin deadline: 14 days after install.'},
 {id: 'c-acapp', who: 'aircon', kind: 'other', date: '2026-12-16', end: '', time: 'after 11am', t: 'Pair the 3 aircons in the Daikin app (after StarHub Wi-Fi)', note: 'One unit at a time, phone next to it. If pairing fails, use a 2.4 GHz Wi-Fi network. If no time before K leaves at 11am, do it Thu 17 Dec.'},
 {id: 'c4', who: 'starhub', kind: 'work', date: '2026-12-16', end: '', time: '9–11am', t: 'Done 16 Dec: StarHub fibre + Wi-Fi installed (5Gbps, 2 × TP-Link HB615)', note: 'Installed 16 Dec: main HB615 at the TV wall (fibre point), 2nd HB615 on wireless mesh for now; it moves to the KY Cat6 point once the electrician finishes it. Apple TV: LAN cable to the main HB615 (Apple TV port is 1 Gbps, about 940 Mbps real). S$35.55/month × 24 months, bill from 16 Dec.'},
 {id: 'c5', who: 'shops', kind: 'delivery', date: '', end: '', t: 'Audio House delivery: TV, washer, fridge (bought 2 Dec)', note: 'After the cleaning on 18 Dec. Fix the dates with Audio House (WhatsApp 8533 5761); late date changes cost a fee. TV installed by LG after the TV wall. Keep boxes 7 days.'},
 {id: 'c6', who: 'shops', kind: 'work', date: '2026-12-23', end: '', t: 'Done: Dreame X50 Ultra dock installed in the yard', note: 'K, 24 Dec: installed and running its first deep clean. Dock on the yard water point + drain.'},
 {id: 'c8', who: 'shops', kind: 'work', date: '2026-12-21', end: '', time: '3pm', t: 'Done: post-renovation cleaning (Be Mitey Clean, S$416.93), paid by KX', note: 'K, 17 Dec: Be Mitey confirmed Mon 21 Dec 3pm (was Tue 22 Dec). Same day as the Audio House TV/washer/fridge and the IKEA delivery (9am–12noon). 980 sq ft; S$425 less 10% = S$382.50 + GST. Someone on site; check the work before paying.'},
 {id: 'ask-22', who: 'family', kind: 'other', date: '2026-12-21', end: '', time: '10am', t: 'Ask V Haus for their Tue 22 Dec delivery time (Dunlopillo is 4–6pm)', note: 'K, 17 Dec: remind me on 21 Dec. V Haus = sofa, KX wardrobe + dining set. Dunlopillo already confirmed 4–6pm. Then fix John’s handover time around both.'},
 {id: 'ikea-del', who: 'shops', kind: 'delivery', date: '2026-12-21', end: '', time: '9am–12noon', t: 'IKEA delivery, 9am–12noon', note: 'K, 17 Dec. Same day as the Audio House TV/washer/fridge and Be Mitey (3pm). Someone on site from 9am.'},
 {id: 'parents-26', who: 'family', kind: 'meet', date: '2026-12-26', end: '', time: '', t: 'Wong parents visit La Casa', note: 'K, 17 Dec.'},
 {id: 'c-setup', who: 'family', kind: 'other', date: '2026-12-20', end: '', t: 'Full setup day (Steigen visit 1pm): Wi-Fi, Apple TV, HomePod mini, Aqara U400 lock', note: 'K, 17 Dec: Sun 20 Dec; Steigen site visit at 1pm. StarHub fibre + 2 HB615 (done 16 Dec), HomePod mini 2 as the Apple home hub, U400 into the Apple Home app (UWB unlock), Wi-Fi names.'},
 {id: 'c7s', who: 'shops', kind: 'meet', date: '2026-12-20', end: '', time: '1pm', t: 'Steigen site visit 1pm at La Casa: someone must be there', note: 'K, 17 Dec: Sun 20 Dec, need to be there for the Steigen team. Show them the yard ceiling spot; ask how and where it is fixed so the storeroom door and window can open, and the hanging height. Install is Thu 31 Dec 9am (confirmed).'},
 {id: 'c7', who: 'shops', kind: 'work', date: '2026-12-31', end: '', time: '9am', t: 'Steigen Halo Mini install 9am (confirmed): someone at La Casa', note: 'K, 20 Dec: booked and confirmed, Thu 31 Dec 9am (the earliest slot). Site check done Sun 20 Dec. Keep the invoice + warranty card.'},
 {id: 'w-rigel', who: 'bath', kind: 'due', date: '2026-12-19', end: '', time: '', t: 'Rigel warranty cards: fill in and send to Rigel (or ask Heritage)', note: 'Rigel: card must reach Rigel within 14 days of purchase (bought 6 Dec). Toilets, basins + cabinets, mixers, showers. Check the boxes on site before they are thrown away. List on Documents > Warranties.'},
 {id: 'w-appl', who: 'shops', kind: 'due', date: '2026-12-21', end: '', time: '', t: 'Register TV, fridge, washer warranties (after Audio House delivery)', note: 'LG on lg.com/sg (asks within 15 days of purchase), Hitachi members portal, Panasonic e-warranty. Need each serial + the Audio House invoice. List on Documents > Warranties.'},
 {id: 'w-beds', who: 'anz', kind: 'due', date: '2026-12-22', end: '', time: '', t: 'Beds: keep the 3 Dunlopillo warranty cards + check for defects', note: 'Mattress up to 15 years pro-rated; claims via ANZ with photos + order 155571. Photo the cards into the Drive folder.'},
 {id: 'w-daikin-end', who: 'aircon', kind: 'due', date: '2027-11-29', end: '', time: '', t: 'Daikin aircon general warranty ends 13 Dec 2027: report any fault before then', note: 'Certificate 2026122810494211AC (Documents). Compressor (outdoor unit) covered to 13 Dec 2031. Daikin 6583 8888.'},
 {id: 'w-dreame', who: 'shops', kind: 'due', date: '2026-12-23', end: '', time: '', t: 'Dreame robot: add to the Dreame app, keep the order number', note: 'Warranty up to 2 years from install. Claims via the dreame.sg warranty form.'},
 {id: 'w-vhaus', who: 'vhaus', kind: 'due', date: '2026-12-25', end: '', time: '', t: 'V Haus sofa, wardrobe + dining set: last day to report defects', note: 'Order terms: defects within 3 days of delivery (Tue 22 Dec). Photo any defect and WhatsApp V Haus (Jason).'},
 {id: 'w-steigen', who: 'shops', kind: 'due', date: '2027-01-02', end: '', time: '', t: 'Steigen rack: keep the invoice + warranty card', note: 'Parts 2 years, lifting mechanism 5 years.'},
];

const DATE = /^\d{4}-\d{2}-\d{2}$/;
const str = (x, n) => typeof x === 'string' && x.length <= n;
export function validSchLog(value) {
 if (value === '') return true;
 if (typeof value !== 'string' || value.length > 80000) return false;
 let list;
 try {list = JSON.parse(value);} catch {return false;}
 if (!Array.isArray(list) || list.length > 400) return false;
 const ids = new Set();
 for (const e of list) {
  if (!e || typeof e !== 'object' || Array.isArray(e)) return false;
  if (!str(e.id, 24) || !/^[\w-]+$/.test(e.id) || ids.has(e.id)) return false;
  ids.add(e.id);
  if (!PID.has(e.who) || !KID.has(e.kind)) return false;
  if (!(e.date === '' || (str(e.date, 10) && DATE.test(e.date)))) return false;
  if (!((e.end ?? '') === '' || (str(e.end, 10) && DATE.test(e.end) && e.date && e.end >= e.date))) return false;
  if (!str(e.t, 120) || !e.t.trim() || !str(e.note ?? '', 400) || !str(e.time ?? '', 20)) return false;
 }
 return true;
}
export function schList(v = {}) {
 const raw = v[SCH_KEY];
 if (raw && validSchLog(raw)) return JSON.parse(raw);
 return SCH_SEED;
}

const addDays = (d, n) => new Date(Date.parse(d + 'T00:00:00Z') + n * 864e5).toISOString().slice(0, 10);
const dow = d => (new Date(d + 'T00:00:00Z').getUTCDay() + 6) % 7; // Mon = 0
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], DAY = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const short = d => `${+d.slice(8)} ${MON[+d.slice(5, 7) - 1]}`;
// Every day an entry covers (start to end, inclusive).
export function daysOf(e) {
 if (!e.date) return [];
 const out = [];
 for (let d = e.date; d <= (e.end || e.date) && out.length < 60; d = addDays(d, 1)) out.push(d);
 return out;
}
// Weeks (Mon–Sun) from the week of the first dated entry (or this week, if later is past) to the last.
export function weeksFor(list, today = sgToday()) {
 const dated = list.flatMap(daysOf).sort();
 if (!dated.length) return [];
 let start = dated[0] < today ? today : dated[0];
 if (dated.at(-1) < today) start = dated[0];
 start = addDays(start, -dow(start));
 const last = dated.at(-1), weeks = [];
 for (let w = start; w <= last && weeks.length < 20; w = addDays(w, 7)) weeks.push(w);
 return weeks;
}

// Sort key for a time like "2pm", "4–6pm", "9:30am", "Evening". No time = all day (first).
export function timeKey(t = '') {
 const x = String(t).toLowerCase().trim();
 if (!x) return -1;
 const words = {morning: 9, noon: 12, afternoon: 14, evening: 18.5, night: 20};
 for (const [w, n] of Object.entries(words)) if (x.startsWith(w)) return n;
 const m = x.match(/(\d{1,2})(?::(\d{2}))?/);
 if (!m) return 23;
 let hr = +m[1] + (m[2] ? +m[2] / 60 : 0);
 if (/pm/.test(x) && hr < 12) hr += 12;
 return hr;
}
const LONGDAY = d => `${DAY[dow(d)]} ${+d.slice(8)} ${MON[+d.slice(5, 7) - 1]}`;
export const dayName = LONGDAY;
// Entries on one day, all-day first, then by time.
export function entriesOn(list, d) {
 const out = [];
 for (const e of list) {const all = daysOf(e), i = all.indexOf(d); if (i >= 0) out.push({e, i, n: all.length});}
 return out.sort((a, b) => timeKey(a.e.time) - timeKey(b.e.time) || a.e.who.localeCompare(b.e.who));
}
// The day the calendar opens on: today if something is on, else the next day with entries.
export function firstDay(list, today = sgToday()) {
 const days = [...new Set(list.flatMap(daysOf))].filter(d => d >= today).sort();
 return days.includes(today) || !days.length ? today : days[0];
}

export function schedulePage(v = {}, ro = false, today = sgToday()) {
 const list = schList(v), saved = !!v[SCH_KEY], party = Object.fromEntries(PARTIES.map(p => [p.id, p]));
 const sel = firstDay(list, today);
 const row = ({e, i, n}) => `<li class="cal-ev k-${h(e.kind)}" data-id="${h(e.id)}" data-who="${h(e.who)}" style="--pc:${party[e.who].c}"><span class="cal-time">${e.time ? h(e.time) : n > 1 ? `Day ${i + 1}/${n}` : 'All day'}</span><span class="cal-body"><b>${h(e.t)}</b><small>${h(party[e.who].n)}${e.time && n > 1 ? ` · day ${i + 1} of ${n}` : ''}</small>${e.note && i === 0 ? `<small class="cal-note">${h(e.note)}</small>` : ''}</span>${ro ? '' : `<button type="button" class="cal-edit" data-act="edit" aria-label="Edit: ${h(e.t)}">Edit</button>`}</li>`;
 const agenda = (d, extra = '') => {const items = entriesOn(list, d); return `<div class="cal-agenda${extra}" data-agenda="${d}"${d === sel ? '' : ' hidden'}><h2>${d === today ? 'Today · ' : d === addDays(today, 1) ? 'Tomorrow · ' : ''}${h(LONGDAY(d))}</h2>${items.length ? `<ol class="cal-evs">${items.map(row).join('')}</ol>` : `<p class="cal-none">${dow(d) === 6 ? 'Sunday: no works.' : 'Nothing planned.'}</p>`}</div>`;};
 // Months from this month to the last dated entry.
 const dated = list.flatMap(daysOf).sort();
 const firstM = today.slice(0, 7), lastM = (dated.at(-1) ?? today).slice(0, 7) < firstM ? firstM : (dated.at(-1) ?? today).slice(0, 7);
 const months = [];
 for (let m = firstM; m <= lastM && months.length < 12; m = (([y, mo]) => mo === 12 ? `${y + 1}-01` : `${y}-${String(mo + 1).padStart(2, '0')}`)(m.split('-').map(Number))) months.push(m);
 const selM = sel.slice(0, 7);
 const month = (m, k) => {
  const first = m + '-01', start = addDays(first, -dow(first)), cells = [];
  for (let d = start; cells.length < 42; d = addDays(d, 1)) {if (cells.length >= 35 && d.slice(0, 7) !== m && dow(d) === 0) break; cells.push(d);}
  return `<section class="cal-month" data-month="${m}"${m === selM ? '' : ' hidden'}><div class="cal-mhead"><button type="button" class="cal-nav" data-go="-1" aria-label="Previous month"${k ? '' : ' disabled'}>‹</button><h2>${MON[+m.slice(5) - 1]} ${m.slice(0, 4)}</h2><button type="button" class="cal-nav" data-go="1" aria-label="Next month"${k < months.length - 1 ? '' : ' disabled'}>›</button></div>
<div class="cal-grid" role="grid"><span class="cal-dow">M</span><span class="cal-dow">T</span><span class="cal-dow">W</span><span class="cal-dow">T</span><span class="cal-dow">F</span><span class="cal-dow">S</span><span class="cal-dow is-sun">S</span>${cells.map(d => {
   if (d.slice(0, 7) !== m) return '<span class="cal-day is-out" aria-hidden="true"></span>';
   const items = entriesOn(list, d), whos = [...new Set(items.map(x => x.e.who))];
   return `<button type="button" class="cal-day${d === today ? ' is-today' : ''}${d === sel ? ' is-sel' : ''}${d < today ? ' is-past' : ''}${dow(d) === 6 ? ' is-sun' : ''}" data-cal-day="${d}" aria-label="${h(LONGDAY(d))}: ${items.length ? items.length + (items.length === 1 ? ' entry' : ' entries') : 'nothing'}"${d === sel ? ' aria-pressed="true"' : ' aria-pressed="false"'}><span class="cal-n">${+d.slice(8)}</span><span class="cal-dots">${whos.slice(0, 4).map(w => `<i data-who="${h(w)}" style="--pc:${party[w].c}"></i>`).join('')}</span></button>`;
  }).join('')}</div></section>`;
 };
 const allDays = [...new Set(dated)].filter(d => d >= today);
 const agDays = [...new Set([sel, ...allDays])];
 const undated = list.filter(e => !e.date);
 const listView = `<div class="cal-list" data-view="list" hidden>${allDays.map(d => `<section class="cal-lday"><h3>${d === today ? 'Today · ' : d === addDays(today, 1) ? 'Tomorrow · ' : ''}${h(LONGDAY(d))}</h3><ol class="cal-evs">${entriesOn(list, d).map(row).join('')}</ol></section>`).join('')}${undated.length ? `<section class="cal-lday"><h3>Date to confirm</h3><ol class="cal-evs">${undated.map(e => row({e, i: 0, n: 1})).join('')}</ol></section>` : ''}</div>`;
 const nextFor = id => list.filter(e => e.who === id && e.date && (e.end || e.date) >= today).sort((a, b) => a.date < b.date ? -1 : 1)[0];
 return `<section class="sch-page cal-page" data-sch-page${ro ? ' data-ro' : ''}>
${pageHead('schedule',{title:'Calendar',sub:'Who comes when: contractor, deliveries and family jobs. <a class="cal-sub" href="webcal://lacasa.kayikkwong.workers.dev/lacasa.ics">Add to iPhone calendar</a> (updates by itself).',action:'<div class="cal-views" role="group" aria-label="View"><button type="button" data-view-btn="month" aria-pressed="true">Month</button><button type="button" data-view-btn="list" aria-pressed="false">List</button></div>'})}
<div data-view="month">${months.map(month).join('')}<p class="cal-hint">Tap a day to see what is on. Dots = who comes.</p>${agDays.map(d => agenda(d)).join('')}<div class="cal-agenda" data-agenda="empty" hidden><h2 data-empty-title></h2><p class="cal-none">Nothing planned.</p></div></div>
${listView}
${ro ? '' : `<div class="sch-tools"><button type="button" class="pay-add" data-add>+ Add to the calendar</button><span class="pay-status" data-sch-status>${saved ? 'Saved' : 'Edits save for everyone'}</span></div>`}
${ro ? '' : `<form class="pay-form sch-form" data-sch-form hidden>
 <h2 data-form-title>Add to the calendar</h2>
 <label>What <input name="t" required maxlength="120" autocomplete="off"></label>
 <div class="pay-2"><label>From <input type="date" name="date"></label><label>To (if more than 1 day) <input type="date" name="end"></label></div>
 <label>Time <input name="time" maxlength="20" autocomplete="off" placeholder="e.g. 2pm, 4–6pm, Evening"></label>
 <label>Who <select name="who">${PARTIES.map(p => `<option value="${p.id}">${h(p.full)}</option>`).join('')}</select></label>
 <label>Type <select name="kind">${KINDS.map(([k, n]) => `<option value="${k}">${n}</option>`).join('')}</select></label>
 <label>Note <textarea name="note" maxlength="400" rows="2"></textarea></label>
 <p class="pay-err" data-sch-err hidden></p>
 <div class="pay-form-acts"><button type="submit" class="button primary">Save</button><button type="button" class="button secondary" data-cancel>Cancel</button><button type="button" class="pay-del" data-del hidden>Delete</button></div>
</form>`}
<details class="sch-filters sec-fold"><summary><h2>Show one person or shop</h2></summary><div class="sch-filter" role="group" aria-label="Show">${['all', ...PARTIES.map(p => p.id)].filter(id => id === 'all' || list.some(e => e.who === id)).map(id => `<button type="button" data-show="${id}" aria-pressed="${id === 'all'}"${id === 'all' ? '' : ` style="--pc:${party[id].c}"`}>${id === 'all' ? 'Everyone' : h(party[id].n)}</button>`).join('')}</div></details>
<details class="sch-people sec-fold"><summary><h2>Who we work with</h2><small>${PARTIES.length} contacts</small></summary><ul>${PARTIES.map(p => {const nx = nextFor(p.id); return `<li style="--pc:${p.c}"><b>${h(p.full)}</b><small>${h(p.who)}</small><span>${h(p.does)}</span>${nx ? `<small class="sch-next">Next: ${h(short(nx.date))}${nx.time ? ' ' + h(nx.time) : ''} · ${h(nx.t)}</small>` : ''}</li>`;}).join('')}</ul></details>
<script id="sch-data" type="application/json">${JSON.stringify({list, today}).replace(/</g, '\\u003c')}</script>
</section>`;
}
