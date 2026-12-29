import {pageHead} from './ui.mjs';
// /docs: one list of every La Casa document. The originals (receipts, sales orders, emails) live in K's private
// Google Drive folder "LACASA DOCUMENTS (family)"; links only open for people the folder is shared with.
// Summaries here never carry IC numbers, the unit address, phone numbers or bank account numbers.
import {dayLabel} from './buy.mjs';

const h = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
export const DOCS_FOLDER = 'https://drive.google.com/drive/folders/1Z1XUukT2HPH9mqsTGoTI08HW0BpaPQOG';
// Drive layout (26 Nov): 00 START HERE index doc + 1 Management (MCST), 2 Contractor (I-Niche), 3 Furniture orders, 4 The flat (photos).
// 17 Dec: + 6 Appliances – models, serials and box photos (00 READ ME doc + subfolders by item), 7 Receipts and payments (Dec 2026).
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
  {date: '2026-12-23', t: 'AEON Taman Maluri (KL) receipt: RM323.05, paid by Mum', s: 'Paid 23 Dec: Sojo accessories 8113 (small item, as printed on the receipt) RM4.90, TLC Green floor cleaner, 2 L RM16.50, The Pink Stuff toilet gel, 750 ml RM17.50, Lonkey dish soap, aloe RM8.90, Mr Muscle Kiwi Kleen glass cleaner RM9.45, Vinda Deluxe soft pack tissues, 3-ply, pack of 4 RM12.90, Diane body wash RM20.90, Clorox TruBlu drops for the toilet, value pack RM16.50, Magiclean toilet foam, citrus RM13.90, HC plastic chopsticks, 24.5 cm RM7.90, 3 × Vinda Deluxe toilet paper RM86.70, HC mesh top ironing board RM89, Magiclean Stain & Mold spray + refill (mould spray) RM18. Golden Dog Chicken RM65.95 was cancelled on the receipt.', href: '/files/aeon-receipt-2026-12-23.webp', kind: 'Photo'},
  {date: '2026-12-22', t: 'IKEA Tampines receipt: S$43.10, paid by Mum', s: 'Paid 22 Dec by card (slip 00000TSC23000050713): MULIG clothes rack S$9.90, 2 BOLMEN toilet brushes S$3.80, FINMAT soup ladle S$12.90, 2 LUDDVIAL bath towels S$5.80, VÅGSJÖN washcloth S$2.90, 2 OSTBIT plate holders S$7.80. Keep the receipt for a refund or exchange. Member number hidden.', href: '/files/ikea-receipt-2026-12-22.webp', kind: 'Photo'},
  {date: '2026-12-07', t: 'Ginmit Trading invoice: round black mirror', s: 'RM348.75 by credit card (paid by Mum), 7 Dec (invoice CSIGKP26120415): round wooden frame mirror, black, 68.5 cm across, RM318.75 after member discount + member card RM30. Bank details and QR hidden.', href: '/files/ginmit-mirror-invoice-2026-12-07.webp', kind: 'Photo'},
  {date: '2026-12-14', t: 'Ginmit Trading invoice: KS wardrobe handles', s: 'RM30 cash, 14 Dec: 6 AVIO A362 matt black handles (160 mm holes, 220 mm long) at RM5 each. Customer details hidden.', href: '/files/ginmit-handles-invoice-2026-12-14.webp', kind: 'Photo'},
  {date: '2026-12-17', t: 'V Haus payment acknowledgement 2625: balance RM7,188.62, order fully paid', s: 'Order 03460 (RM14,843.62): balance RM7,188.62 paid 17 Dec by credit/debit card (paid by Mum), balance now RM0. Signed by Jason. All 3 pieces (sofa, KX wardrobe, LINO dining set) delivered Tue 22 Dec. Phone number hidden.', href: '/files/vhaus-balance-2625-2026-12-17.webp', kind: 'Receipt'},
  {date: '2026-12-14', t: 'V Haus sofa full payment receipt', s: 'RM3,200 by Public Bank transfer to V Haus Living, 14 Dec 10:22am, ref 919937: sofa + extra armrest paid in full. Order balance now RM7,188.62 (wardrobe + dining set). Account numbers hidden.', href: '/files/vhaus-sofa-receipt-2026-12-14.webp', kind: 'Photo'},
  {date: '2026-12-13', t: 'Plus Beauty Curtain card slip (invoice 000051)', s: 'RM1,680 by Visa, paid by Mum: 2 curtains (living + KY) + 3 queen bedsheets, one bill. Address, card and bank refs hidden.', href: '/files/plus-beauty-receipt-2026-12-13.webp', kind: 'Photo'},
  {date: '2026-11-22', t: 'Dunlopillo (ANZ Home Furniture) sales order 155571', s: '3 queen mattresses + 3 storage frames, RM19,999. Deposit RM7,999 by bank transfer 22 Nov; balance RM12,000 before delivery (22 Dec). Free: 3 Sleepwell pillows, 3 iCool pillows, 3 protectors. Not cancellable.', href: D('1iNeUFjTV0CBeTosfoG6v0LAizBTBGGa8'), kind: 'Photo'},
  {date: '2026-12-19', t: 'Dunlopillo (ANZ) balance RM12,000 paid: order 155571 fully paid', s: 'Paid by KX on 19 Dec by bank transfer to ANZ Home Furniture Sdn Bhd, ref RMT-2616401. Total RM19,999 (deposit RM7,999 on 22 Nov). Delivery Tue 22 Dec 2–5pm, the driver calls before coming. Account number hidden.', href: '/files/dunlopillo-balance-2026-12-19.webp', kind: 'Screenshot'},
  {date: '2026-11-27', t: 'V Haus armrest deposit receipt', s: 'RM100 by Public Bank transfer to V Haus Living, 27 Nov 11:17am, ref 335558.', href: D('1hjGrFARRhGWz0EnUdfuPcjT7SXtgUpo-'), kind: 'Photo'},
  {date: '2026-11-27', t: 'V Haus sales order 03460, updated 27 Nov', s: 'Adds a free-standing 2233 armrest in RU002 (RM300 before GST). Total RM14,843.62 incl. GST. V Haus confirms deposit paid RM4,455 (RM4,355 on 22 Nov + RM100 on 27 Nov); balance RM10,388.62 before delivery.', href: D('11oxqtYo3mBF7hYgi5v3Yyy0pxsIJrnzG'), kind: 'PDF'},
  {date: '2026-11-21', t: 'V Haus sales order 03460, page 1', s: 'LINO table + 6 chairs, ALTO L-shape wardrobe (KX), sofa 2233A in RU002, 2 small pillows. RM14,516.62 incl. GST. Delivery date TBC. Replaced by the 27 Nov update below.', href: D('1TwTh-verNuY1WcE2dIhsoCmk7rCvp_KI'), kind: 'Photo'},
  {date: '2026-11-21', t: 'V Haus sales order 03460, page 2 (terms)', s: 'Deposit non-refundable; full payment before delivery; defects within 3 days of delivery; storage charges after 14 days.', href: D('1PTjicya4RgQih0LloDY0TGhRSNB8XVt3'), kind: 'Photo'},
 ]},
 {g: 'Bathrooms (Heritage / RIGEL)', items: [
  {date: '2026-12-07', t: 'Zhin Heng Hardware e-invoice BPT06-019461: RM824', s: '7 Dec, paid by card: 4 Sorento floor traps (SRT6534, 6536, 6538, 6531) RM230, 2 ST Guchi privacy locks RM64, 3 Armor ATL-8200 lever sets RM180, 2 Sorento SRT92 gunmetal bidet sprays RM350. Exchange within 5 days only.', href: '/files/zhinheng-receipt-2026-12-07.webp', kind: 'Photo'},
  {date: '2026-12-07', t: 'Sorento / Fullshun Bath Concept cash sale CS-00385: RM670', s: '7 Dec, credit card: gunmetal hook bar RM61, 2 paper holders RM222, double towel bar RM213, 2 Cabana CB-89-GM 2-way bib taps RM174. Not returnable. Customer and bank details hidden.', href: '/files/fullshun-sorento-receipt-2026-12-07.webp', kind: 'Photo'},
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
  {date: '2026-12-28', t: 'Daikin e-warranty certificate 2026122810494211AC (registered 28 Dec)', s: 'Owner K. Installer Extralect Electrical and Plumbing System Pte Ltd, installed 14 Dec 2026. Outdoor MKM75ZVMG E0103402: general to 13 Dec 2027, compressor to 13 Dec 2031. Indoor CTKM25ZVMG E0274267, E027259B, E0272489: general to 13 Dec 2027. Show this at every warranty service; hotline 6583 8888; online copy at ewarranty.daikin.com.sg/viewwarranty. Name and address hidden.', href: '/files/daikin-ewarranty-2026-12-28.webp', kind: 'Screenshot'},
  {date: '2026-12-14', t: 'Daikin box labels: model + serial numbers (for the warranty)', s: 'Outdoor MKM75ZVMG serial E0103402; indoor CTKM25ZVMG × 3, serials E0272489, E027259B, E0274267. iSmile Eco+ System 3, installed 11–14 Dec. Register at ewarranty.daikin.com.sg within 14 days of install.', href: '/files/daikin-labels-2026-12-14.webp', kind: 'Photo'},
  {date: '2026-12-14', t: 'New aircon piping above the ceiling', s: 'Armaflex Class insulated copper pipes + drain hose, seen through the ceiling hole (suggested: access panel there instead of patching).', href: '/files/daikin-piping-2026-12-14.webp', kind: 'Photo'},
 ]},
 {g: 'Gas water heater (Rinnai, CRC)', items: [
  {date: '2026-12-15', t: 'CRC tax invoice + service report C263041: gas heater installed, safe to use', s: 'Customers’ Right Choice Pte Ltd (City Energy’s installer), 15 Dec 10:45am–12:44pm. Rinnai REU2008, serial 26.03-100129. Old Paloma removed; hot water output OK; no gas leak. Statement of Safe to Use under the Gas (Supply) Regulations, gas licence GR/0346/2020. S$600 + 9% GST = S$654, paid by PayNow. Name, contact, address, bank and signature hidden.', href: '/files/crc-gas-heater-install-c263041.webp', kind: 'Photo'},
 ]},
 {g: 'Paint and grout used (for touch-ups)', items: [
  {date: '2026-12-16', t: 'Paint + grout on site, 16 Dec (painting + vinyl day): buy the same again for touch-ups', s: 'Walls: Nippon Paint Odour-less All-in-1, 5 L tins, tinted at Nippon Paint Service Centre 1 on 7 Dec (no return or exchange). Colours (6 Dec plan): 1003P Hush White = living, dining, kitchen, corridor (2 tins, S/N …0655 + …0658); 2274P Tranquil Moment = KY (S/N …0657); 1082P Ash White = KX (S/N …0659); 3208P Bonito Flakes = KS (S/N …0694). Tin code OPA-1, S/N prefix 88-14730-4018092. Ceilings: Nippon Odour-less Anti-Mould Ceiling White (20 L). Sealer under the paint: Nippon Odour-less Ultra 5100 Sealer. Grout: Mapei Keracolor SF 111 Silver Grey, 2 kg (unsanded, joints up to 4 mm), code 37-1107. Ask John to leave the leftover paint for touch-ups.', href: '/files/paint-grout-2026-12-16.webp', kind: 'Photo'},
 ]},
 {g: 'Vacuum (COURTS)', items: [
  {date: '2026-12-23', t: 'Dreame R10 stick vacuum: COURTS checkout, S$239', s: 'COURTS online, 23 Dec 9:59pm. Dreame R10 Handstick Vacuum Cleaner (2025), DM-R102025-GL × 1. S$219.27 + 9% GST S$19.73 = S$239.00, shipping S$0. This is the page before Place Order: add the COURTS order confirmation or invoice here when it comes.', href: '/files/courts-dreame-r10-checkout-2026-12-23.webp', kind: 'Screenshot'},
 ]},
 {g: 'Fabric spot cleaner (Shopee)', items: [
  {date: '2026-12-25', t: 'Dreame N20 Steam spot cleaner: Shopee order receipt, S$344', s: 'Dreame Official Store on Shopee, ordered and charged 25 Dec 4:05am. Dreame N20 Steam Spot Cleaner, black × 1. S$799 less S$430 shop voucher and S$25 Shopee voucher = S$344, by SPayLater. Bought by KY. Name, address and order number hidden (full receipt kept in Drive).', href: '/files/shopee-dreame-n20-receipt-2026-12-25.webp', kind: 'Receipt'},
 ]},
 {g: 'Chargers (TikTok Shop)', items: [
  {date: '2026-12-29', t: 'UGREEN chargers: 3 TikTok Shop orders, S$171.40', s: 'UgreenOfficialShop, seen 29 Dec. S$121.58: 160W wall, 65W wall, 65W desktop, arrives 30 Dec. S$49.42: 100W desktop, arrives 3–10 Jan. S$0.40: Socket & Docking Station 65182, free gift for spending over S$150, UK plug, arrives 30 Dec – 2 Jan. All shared between KY, KS and the living room. KS paid S$80, KY S$91.40. Order numbers and invoice to add.', href: '/files/ugreen-tiktok-orders-2026-12-29.webp', kind: 'Screenshot'},
 ]},
 {g: 'Apple (home hub)', items: [
  {date: '2026-12-22', t: 'Apple TV 4K order: paid in full by KY, arrives 15–22 Jan 2027', s: 'Apple online store, 22 Dec (order ending 2355; full number hidden). Apple list price S$399. The invoice was not ready yet: add it here when Apple sends it.', href: '/files/apple-tv-order-2026-12-22.webp', kind: 'Screenshot'},
  {date: '2026-12-17', t: 'HomePod mini 2 payment: S$184 GrabPayLater, iStudio Causeway Point', s: 'Paid 17 Dec 1:37pm: S$199 less S$15 offer, 4 months 0% instalments, paid by KY. HomePod mini 2 white MGHK4ZP/A (A3374), S/N G2RXW0W2GL. Apple home hub for the Aqara U400 hands-free (UWB) unlock.', href: '/files/homepod-mini-grabpaylater-2026-12-17.webp', kind: 'Screenshot'},
  {date: '2026-12-17', t: 'HomePod mini 2 tax invoice CWPS016076, iStudio Causeway Point', s: 'Elush (T3) Pte Ltd (iStudio), 17 Dec 1:38pm. 1 × Apple HomePod mini 2 White MGHK4ZP/A, S/N G2RXW0W2GL. S$199.00 incl. 9% GST (S$16.43), paid by GrabPay. Grab S$15 offer made the real cost S$184. No refund or exchange; Apple 1-year warranty (keep this invoice for claims).', href: '/files/homepod-mini-invoice-CWPS016076-2026-12-17.webp', kind: 'Receipt'},
 ]},
 {g: 'Internet (StarHub)', items: [
  {date: '2026-12-17', t: 'Box labels: Nokia XS-140X-A ONT + 2 × TP-Link HB615', s: 'ONT S/N ALCLFE5236CA, P/N 3TN00916CB, base MAC B41D62F4D8E0. HB615(SG) S/N 2266364005037, MAC D4-D6-DF-E3-07-A0, P/N 0400000139. Kept so the boxes can go.', href: D('1lg_f9XDNYO5dEZxy8lP8Cyb0-ceHbQ1d'), kind: 'Photo'},
  {date: '2026-12-16', t: 'StarHub work order 1-1433982809062A: fibre + 2 mesh routers installed, S$0', s: 'Installed 16 Dec 9–11:14am (engineer W30040). Nokia XS-140X-A XGS ONT with voice (S/N ALCLFE5236CA, MAC B41D62F4D8E0; UltraSpeed 5Gbps) + 2 × TP-Link HB615: S/N 22690SK001871 and 2266364005037. Line test DL 4707 / UL 4880 Mbps (5Gbps confirmed); Wi-Fi tests 721/821 and 660/736 Mbps. Delivery + install fees waived. Contract signed 8 Dec (service agreement SA 2612081109270390, kept in Drive, not here: it has personal details): S$35.55/month for 24 months, early termination charge from S$908 falling monthly. Name, address, phone, email, account number and signature hidden.', href: '/files/starhub-work-order-2026-12-16.webp', kind: 'Receipt'},
 ]},
 {g: 'Lighting: LED strips (bought by the electrician, not our money)', items: [
  {date: '2026-12-13', t: 'Starworld invoice CS2612-353: COB LED strip + drivers (for future replacements)', s: 'Bought by John (I-Niche) himself, already in his price: not in our totals. Starworld Lighting (Ros Merah), Taman Johor Jaya, JB, 13 Dec, RM326 cash. Strip: BPCOB-10M-24V-320D-82, COB strip IP20, 24 V, 320 LEDs/m, CRI 80, 8 mm wide, 10 m per pack × 4 (40 m). Drivers (24 V, for COB strip): 3 × 100 W, 3 × 200 W, 1 × 60 W. Colour temperature not on the invoice. Warranty: new LED and/or driver, 1-to-1 exchange. Address hidden.', href: '/files/starworld-led-strip-cs2612-353.webp', kind: 'Photo'},
  {date: '2026-12-13', t: 'Starworld invoice CS2612-354: aluminium strip profiles', s: 'Bought by John himself, not our money. RM468 cash: 13 × 3 m aluminium LED strip casing profile, surface mount, code 0.5-S-1616-SV+WH (16 × 16 mm, silver body, white cover), 39 m in all. Address hidden.', href: '/files/starworld-led-profile-cs2612-354.webp', kind: 'Photo'},
 ]},
 {g: 'The flat', items: [
  {date: '2026-12-17', t: 'Every model, serial and box photo (Drive folder 6)', s: 'Read-me doc listing every model and serial, plus subfolders: Internet, Aircon, Gas heater, Toilets and bidet seats, Paint and grout, Lock/switches/lighting. Photograph each new appliance label and box there before throwing the box away.', href: 'https://drive.google.com/drive/folders/16f1EFY6ZEiFJSb6o0HuBk3HExPX8d0cq', kind: 'Photo'},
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
  ['StarHub', '5Gbps fibre + Mesh Wi-Fi (2 × TP-Link HB615 BE11000 Wi-Fi 7), installed Wed 16 Dec. Main unit at the TV wall; 2nd unit to KY on Cat6 once the point is ready. Work order 1-1433982809062A, engineer W30040; line test 4707/4880 Mbps. 24-month contract, S$35.55/month, ends about 15 Dec 2028 (give 30 days’ notice by about 15 Nov 2028). First bill S$45.03 paid; GIRO approved by the bank 29 Dec, StarHub activation to confirm. Faults: StarHub support.'],
  ['Be Mitey Clean', 'Post-renovation cleaning, whole flat, Mon 21 Dec 3pm, S$416.93.'],
  ['Dreame Singapore', 'X50 Ultra robot + water kit install in the yard, Wed 23 Dec.'],
  ['Steigen', 'Halo Mini ceiling drying rack, installed after painting.'],
 ]},
 {g: 'Shops we bought from', items: [
  ['Heritage Bathroom / Rigel', 'Toilets (R-WO9030F), basins, cabinets, showers, mixers; Heritage Lighting: bathroom fan.'],
  ['City Energy (Plaza Singapura)', 'Rinnai gas water heater, 8 Dec.'],
  ['V Haus Living (JB)', 'Sofa, dining set, KX L-shape wardrobe (order 03460).'],
  ['ANZ Home Furniture (JB)', '3 Dunlopillo queen beds + storage frames (order 155571).'],
  ['Apple online store', 'Apple TV 4K, 22 Dec (S$399, paid by KY).'],
  ['TikTok Shop: UgreenOfficialShop', '4 UGREEN chargers + a free gift, Dec 2026 (S$171.40).'],
  ['Shopee: Dreame Official Store', 'Dreame N20 Steam spot cleaner, 25 Dec (S$344, SPayLater).'],
  ['COURTS online', 'Dreame R10 stick vacuum, 23 Dec (S$239).'],
  ['Audio House', 'LG 75" TV, Panasonic washer + fridge.'],
  ['Plus Beauty Curtain (JB)', 'Curtains (living + KY) + queen bedsheets.'],
  ['Yako Lighting Centre (JB)', 'Legrand Mallia Senses switches, sockets, doorbell switch.'],
  ['Tampoi lighting shop (JB, T0447139)', 'Philips downlights, KDK + Mino fans, pendant.'],
  ['Zhin Heng / Sorento Fullshun (JB)', 'Sorento floor traps, bidet sprays, bathroom accessories, door levers + locks.'],
  ['Ginmit Trading (JB)', 'Round black mirror (7 Dec), KS wardrobe handles (14 Dec). Member card bought 7 Dec.'],
  ['IKEA Tampines', 'Small home items, 22 Dec: clothes rack, toilet brushes, soup ladle, bath towels, washcloth, plate holders (S$43.10, paid by Mum).'],
  ['AEON Taman Maluri (KL)', 'Ironing board, cleaning supplies, toilet paper, tissues, body wash, chopsticks, 23 Dec (RM323.05, paid by Mum). Also the Philips DST6120/20 iron, RM299 (RM500 voucher used, Mum’s part to confirm).'],
  ['Starworld Lighting (Ros Merah, JB)', 'LED COB strip, 24 V drivers, aluminium profiles (bought by the electrician).'],
  ['Pertinent Law', 'Purchase lawyer (completed 3 Dec 2026).'],
 ]},
];

// 15 Dec (K): every warranty in one list, with what to register and by when. Phone numbers stay off the site.
// s: 'reg' = must register (date in due), 'deliv' = register or check on delivery, 'ok' = nothing to register, keep the papers.
export const WARRANTIES = [
 {t: 'Rigel toilets, basins, cabinets, mixers, showers (Heritage)', len: '1 year (Rigel card terms)', from: 'Bought 6 Dec; toilets swapped 14 Dec', how: 'Fill in each Rigel warranty card in ink and send it to Rigel within 14 days of purchase, or ask Heritage to register it. Claims go to Rigel service; keep invoice SO58096 + DO213337049.', due: '2026-12-19', reg: 'Cards by Sat 19 Dec (14 days from 6 Dec is Sun 20 Dec)', s: 'reg'},
 {t: 'Daikin iSmile Eco+ System 3 aircon', len: 'General to 13 Dec 2027 (all 4 units); compressor to 13 Dec 2031 (outdoor unit)', from: 'Installed 14 Dec 2026', how: 'Registered 28 Dec: certificate 2026122810494211AC (view at ewarranty.daikin.com.sg/viewwarranty). Show the certificate at every warranty service. Daikin hotline 6583 8888: give the name, address, phone and the fault. Check power and remote battery first.', reg: 'Done 28 Dec', s: 'ok'},
 {t: 'LG 75QNED86 Mini LED TV (Audio House)', len: 'LG standard warranty on the card (on-site for big TVs); check for any extension when registering', from: 'Bought 2 Dec; delivery Mon 21 Dec', how: 'Register on lg.com/sg (LG asks within 15 days of purchase, or proof of purchase). Register with the serial on delivery day and keep the Audio House invoice. Visible defects: report within 7 days.', due: '2026-12-21', reg: 'Mon 21 Dec, on delivery', s: 'deliv'},
 {t: 'Panasonic NR-BX471HWKS 416 L fridge (Audio House)', len: 'General warranty + longer compressor warranty (on the card)', from: 'Delivery Mon 21 Dec', how: 'Register on the Panasonic Singapore e-warranty portal with the serial; keep the Audio House invoice. Compressor work only by a Hitachi service centre.', due: '2026-12-21', reg: 'Mon 21 Dec, on delivery', s: 'deliv'},
 {t: 'Panasonic 12.5 kg washer (Audio House)', len: 'General warranty + long motor warranty (5 to 12 years by model)', from: 'Delivery Mon 21 Dec', how: 'Register on the Panasonic Singapore e-warranty portal with the serial; keep the warranty card + Audio House invoice.', due: '2026-12-21', reg: 'Mon 21 Dec, on delivery', s: 'deliv'},
 {t: 'V Haus sofa, KX wardrobe, dining set', len: 'Defects must be reported within 3 days of delivery (order terms)', from: 'Sofa, KX wardrobe + dining set all Tue 22 Dec', how: 'Check each piece on delivery; photo any defect and WhatsApp V Haus (order 03460) within 3 days. Ask V Haus for any longer warranty on frames and the wardrobe.', due: '2026-12-25', reg: 'Sofa defects by Thu 24 Dec; same 3 days for each later delivery', s: 'deliv'},
 {t: 'Dunlopillo beds + mattresses (ANZ, JB)', len: 'Mattress up to 15 years, pro-rated; bed frames: ask ANZ', from: 'Delivery Tue 22 Dec 2–5pm', how: 'Keep the 3 warranty cards + sales order 155571. Claims go via ANZ Home Furniture first (photos + order number). Dents up to 3.8 cm count as normal. Rotate mattresses; frames need centre support.', due: '2026-12-22', reg: 'Tue 22 Dec: collect + photo the warranty cards', s: 'deliv'},
 {t: 'Dreame X50 Ultra robot + water kit', len: 'Up to 2 years from delivery or install', from: 'Install Wed 23 Dec', how: 'Add the robot in the Dreame app and keep the order number. Claims via the warranty form on dreame.sg.', due: '2026-12-23', reg: 'Wed 23 Dec, after install', s: 'deliv'},
 {t: 'Dreame R10 stick vacuum (COURTS online)', len: '2 years (COURTS product page)', from: 'Bought 23 Dec; delivered by 27 Dec', how: 'Keep the COURTS invoice and photo the serial label.', due: '2026-12-28', reg: 'Photo the serial label', s: 'deliv'},
 {t: 'Dreame N20 Steam spot cleaner (Shopee: Dreame Official Store)', len: 'Up to 2 years from delivery (dreame.sg warranty page)', from: 'Bought 25 Dec; delivered by 27 Dec', how: 'Keep the Shopee receipt (on this page) and photo the serial label. Claims via the warranty form on dreame.sg.', due: '2026-12-28', reg: 'Photo the serial label', s: 'deliv'},
 {t: 'UGREEN chargers × 4 + socket station (TikTok Shop)', len: 'To confirm with UgreenOfficialShop', from: 'Ordered Dec 2026; arrive 30 Dec – 10 Jan', how: 'Keep the TikTok order pages and photo each label. Claims go to the shop via the TikTok order chat.', due: '2026-12-30', reg: 'On delivery', s: 'deliv'},
 {t: 'Steigen Halo Mini drying rack', len: 'Parts 2 years; lifting mechanism 5 years', from: 'Install Thu 31 Dec 9am (confirmed)', how: 'Keep the Steigen invoice and any warranty card from the installer; claims to Steigen.', due: '2027-01-02', reg: 'Sat 2 Jan, after install', s: 'deliv'},
 {t: 'Aqara U400 smart lock (HomeSmart)', len: '2 years on-site (bought with install); battery 6 months', from: 'Install Thu 17 Dec', how: 'Bought direct from HomeSmart, so the warranty is enrolled automatically. Claims: contact PFE Technologies (HomeSmart) with the PayNow receipt.', reg: 'None', s: 'ok'},
 {t: 'HomePod mini 2 (iStudio Causeway Point)', len: '1 year Apple limited warranty (AppleCare+ can be added within 60 days)', from: 'Bought 17 Dec', how: 'Apple keeps the record by serial G2RXW0W2GL; check coverage at checkcoverage.apple.com. Keep the iStudio tax invoice CWPS016076 (on this page).', reg: 'None', s: 'ok'},
 {t: 'Rinnai REU-2008W-RS gas water heater', len: 'City Energy keeps the record', from: 'Installed 15 Dec by CRC', how: 'No registration (K, 15 Dec). Any fault: contact City Energy/CRC with invoice C263041 + heater serial 26.03-100129.', reg: 'None', s: 'ok'},
 {t: 'Window seals (Mr Yap)', len: '1 year workmanship', from: 'Done 15 Dec, so until 15 Dec 2027', how: 'Contact Mr Yap directly if anything happens.', reg: 'None', s: 'ok'},
 {t: 'Renovation (I-Niche, incl. plumber + electrician)', len: '1 year workmanship from completion (quote 4 Dec)', from: 'Handover Tue 22 Dec', how: 'WhatsApp John with photos. Do a full defect walk-through before the year ends.', reg: 'None; check before Dec 2027', s: 'ok'},
 {t: 'Aircon install work (Extralect, Uncle William)', len: 'Ask William (not on the invoice)', from: 'Done 14 Dec', how: 'Ask William how long his install and piping work is covered; keep invoice 2026-1073.', reg: 'Ask William', s: 'ok'},
 {t: 'LED strips + drivers (Starworld, JB)', len: '1-to-1 exchange for a faulty strip or driver', from: 'Bought 13 Dec by the electrician', how: 'Take the faulty part + invoice CS2612-353 to Starworld Lighting (JB).', reg: 'None', s: 'ok'},
 {t: 'Apple TV 4K (Apple online store)', len: '1 year Apple limited warranty', from: 'Bought 22 Dec, arrives 15–22 Jan', how: 'Nothing to register (Apple ties it to the serial). Keep the Apple invoice; claims at any Apple Store.', reg: 'None', s: 'ok'},
 {t: '2 × HomePod (2nd gen)', len: '1 year Apple limited warranty; AppleCare+ can be added within 60 days', from: 'Not bought yet', how: 'Nothing to register (Apple ties it to the serial). Claims at any Apple Store with the receipt.', reg: 'None', s: 'ok'},
 {t: 'StarHub fibre + 2 mesh routers', len: 'Covered for the 24-month contract', from: 'Install Wed 16 Dec', how: 'Router or line faults: StarHub support with work order 1-1433982809062A. HB615 S/N 22690SK001871 + 2266364005037; ONT Nokia XS-140X-A S/N ALCLFE5236CA (MAC B41D62F4D8E0). Box label photos in Drive folder 6.', reg: 'None', s: 'ok'},
 {t: 'LG PuriCare water purifier', len: 'Rental: repairs + filter service in the monthly fee', from: 'Rental', how: 'Call LG care service for any fault.', reg: 'None', s: 'ok'},
 {t: 'KDK K12UC living fan (Tampoi, JB)', len: '12 months + 3-year motor, Malaysia only', from: 'Bought 9 Dec', how: 'Keep the KDK warranty card + bill T0447139. A claim means taking the fan to a KDK service point in Malaysia (via the Tampoi shop).', reg: 'None', s: 'ok'},
 {t: 'JB lights, fans, switches, fittings (Tampoi, Yako, Zhin Heng, Sorento)', len: 'Shop warranty only', from: 'Bought 7–11 Dec', how: 'Keep each bill; a faulty item goes back to the same shop in JB.', reg: 'None', s: 'ok'},
 {t: 'IKEA small items (rack, toilet brushes, ladle, towels, washcloth, plate holders)', len: 'Refund or exchange with the receipt (check IKEA for the time limit)', from: 'Bought 22 Dec', how: 'Take the item + receipt (slip 00000TSC23000050713, on this page) to IKEA Tampines.', reg: 'None', s: 'ok'},
 {t: 'Ironing board (AEON Taman Maluri, KL)', len: 'Not shown on the receipt; ask AEON', from: 'Bought 23 Dec', how: 'Keep the AEON receipt (on this page). A fault or exchange goes back to AEON in Malaysia.', reg: 'None', s: 'ok'},
 {t: 'Philips DST6120/20 steam iron (AEON, Malaysia)', len: 'To confirm on the warranty card', from: 'Bought Dec 2026 (date to confirm)', how: 'Keep the receipt + warranty card. Check if it needs registering and if the warranty is Malaysia only.', reg: 'To check', s: 'ok'},
 {t: 'Youkain bathroom fan + light (Heritage Lighting)', len: 'Ask Heritage Lighting', from: 'Bought 6 Dec', how: 'Keep DO29663; claims via Heritage Lighting.', reg: 'None', s: 'ok'},
];
const W_TAG = {reg: 'Register', deliv: 'On delivery', ok: 'Nothing to register'};
export function warrantyList() {
 const todo = WARRANTIES.filter(w => w.s !== 'ok').sort((a, b) => a.due.localeCompare(b.due));
 const ok = WARRANTIES.filter(w => w.s === 'ok');
 const card = w => `<li class="w-item w-${w.s}"><div class="w-top"><b>${h(w.t)}</b><span class="w-tag">${h(W_TAG[w.s])}</span></div><dl><div><dt>Warranty</dt><dd>${h(w.len)}</dd></div><div><dt>Starts</dt><dd>${h(w.from)}</dd></div><div><dt>Register by</dt><dd>${h(w.reg)}</dd></div><div><dt>How</dt><dd>${h(w.how)}</dd></div></dl></li>`;
 return `<section class="doc-rules doc-warranty" id="warranties" aria-labelledby="warranties-h"><h2 id="warranties-h">Warranties</h2><p class="w-sub">${todo.length} to register or check, soonest first. Keep every receipt and card in the Drive folder.</p><ol class="w-list">${todo.map(card).join('')}</ol><details class="doc-rules-more"><summary>${ok.length} more: nothing to register, how to claim</summary><ol class="w-list">${ok.map(card).join('')}</ol></details></section>`;
}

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
${pageHead('docs',{title:'Documents',sub:`${n} receipts, orders, quotes and photos, plus the renovation rules and every warranty.`,help:['Photos and receipts open from the family Google Drive folder (only for people it is shared with); quotes and plans open here.','To add one: name it "date + who + what + amount", put it in the matching Drive folder (1 Management, 2 Contractor, 3 Furniture orders, 4 The flat, 6 Appliances (models, serials, box photos), 7 Receipts and payments), then post it on Progress.']})}<header class="doc-head">
<div class="doc-btns"><a class="button primary doc-folder" href="${DOCS_FOLDER}" target="_blank" rel="noopener">Open the Drive folder ↗</a><a class="button secondary doc-folder" href="${DOCS_INDEX}" target="_blank" rel="noopener">Start-here index ↗</a><a class="button secondary doc-folder" href="#warranties">Warranties</a></div>
</header>
<section class="doc-rules" id="rules" aria-labelledby="rules-h"><h2 id="rules-h">Renovation rules</h2><dl>${RULES.slice(0, 3).map(([k, v]) => `<div><dt>${h(k)}</dt><dd>${h(v)}</dd></div>`).join('')}</dl><details class="doc-rules-more"><summary>${RULES.length - 3} more rules: deposit, main door, office hours</summary><dl>${RULES.slice(3).map(([k, v]) => `<div><dt>${h(k)}</dt><dd>${h(v)}</dd></div>`).join('')}</dl></details></section>
${warrantyList()}
<details class="doc-rules doc-vendors" id="vendors"><summary><b>Who did what</b>: contractors and shops to use again</summary>${VENDORS.map(g => `<h3>${h(g.g)}</h3><dl>${g.items.map(([k, v]) => `<div><dt>${h(k)}</dt><dd>${h(v)}</dd></div>`).join('')}</dl>`).join('')}</details>
${DOCS.map(g => `<section class="doc-group"><h2>${h(g.g)}</h2><ol class="doc-list">${g.items.map(row).join('')}</ol></section>`).join('')}
</section>`;
}
