# Clear home, calendar and payments — Implementation Plan

> For agentic workers: implemented natively in one session (K said "OK to go", 2 Dec 2026, 2:22pm).

**Goal:** opening the site shows today/tomorrow with times and the next steps; /schedule works like a month calendar; /pay is organised by next-to-pay, orders, instalments and history.

**Architecture:** server-rendered pages in `showcase/*.mjs`, small client scripts in `public/*.js`, D1 lists `sch:log` and `pay:log` (validators extended, old saved lists stay valid).

**Spec (approved in chat, 2 Dec):** home "Today / Tomorrow" box with times + "Next steps" with buttons; Plan stays a main page (big card + tab); calendar = month grid with coloured dots, tap a day for its agenda with times, plus a List view; payments = Next to pay, Orders (total / paid / left / bar), Instalments (Steigen 1 of 4, S$271/month), History folded. Data: Dreame X50 Ultra S$1,224 paid in full; Steigen Halo Mini 4 × S$271 GrabPayLater, 1st paid 2 Dec, next 2 Jan / 2 Feb / 2 Mar (to confirm in the Grab app); I-Niche 10% moves to "on signing" 3 Dec; 3 Dec: 2pm Hafary tiles with John, 4–6pm keys, evening site meeting with John + electrician (final quote); from 4 Dec buy electricals + toilet fittings.

## Global constraints
- No address, unit number, IC, phone or bank numbers on the site.
- Tap targets ≥ 44 px, text ≥ 12 px, no sideways scrolling at 375 px, past days hidden or folded.
- Saved family lists must keep validating (new fields optional).
- Live writes: only the two lists K asked for today (`pay:log`, plus `b:<steigen>:pick` not needed: item default pick set in code).

## Tasks
1. **Schedule data** (`showcase/schedule.mjs`): optional `time` (≤ 20 chars) in `validSchLog`; seed entries for 3 Dec (Hafary 2pm, keys 4–6pm, evening site meeting + sign final quote), 4–5 Dec family buying day, Steigen install, Dreame install. Test: seed valid, `time` too long rejected.
2. **Calendar view** (`schedulePage`, `public/schedule.js`, CSS): month grid(s) Mon–Sun with dots in party colours, selected day agenda (time first), Month/List toggle; edit form gains Time. Test: page has `data-cal-day="2026-12-03"`, agenda shows "2pm".
3. **Payments** (`showcase/pay.mjs`, `public/pay.js`, CSS): optional `part` ("1/4"), `how` adds GrabPayLater/SPayLater; `ORDER_TOTALS` for known totals (I-Niche S$19,035); sections Next to pay / Orders / Instalments / History. Seed updated (Dreame, Steigen ×4, I-Niche 3 Dec). Test: Steigen shows "1 of 4 paid", orders show progress.
4. **Home** (`showcase/home.mjs`): Today/Tomorrow box from the schedule; Next steps; big Plan card; tabbar gets Calendar. Test: home on 2 Dec shows "Tomorrow" and "Hafary".
5. **To-buy** (`showcase/buy-plan.mjs`): Dreame + Steigen as orders, items `ordered`, Steigen card shows Halo Mini (`pick0`).
6. Assets, tests, push, live PUT of `pay:log`, check live on phone size; update handover doc.

## Review focus
- Family's saved schedule (none yet) or pay list without new fields → still renders.
- Entries without a date → "Date to confirm" in List view.
- Multi-day entries spanning month end → dots on each day.
- Payment rows in RM inside orders → totals in S$ and own currency.
- Read-only /audit views → calendar day taps still work, no edit buttons.
