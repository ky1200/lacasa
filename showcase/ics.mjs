// Live iPhone / Google calendar feed: /lacasa.ics (subscribe via webcal://).
// Built from the live schedule + due payments, so it updates on its own.
import { schList } from './schedule.mjs';
import { payList } from './pay.mjs';
import { sgToday } from './buy.mjs';

const addDays = (d, n) => new Date(Date.parse(d + 'T00:00:00Z') + n * 864e5).toISOString().slice(0, 10);
const esc = s => String(s ?? '').replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
const ymd = d => d.replace(/-/g, '');
const two = n => String(n).padStart(2, '0');

// Fold lines at 75 octets (RFC 5545), never splitting a UTF-8 character.
function fold(line) {
 const enc = new TextEncoder(), out = [];
 let cur = '', bytes = 0, limit = 75;
 for (const ch of line) {
  const b = enc.encode(ch).length;
  if (bytes + b > limit) { out.push(cur); cur = ' '; bytes = 1; limit = 75; }
  cur += ch; bytes += b;
 }
 out.push(cur);
 return out.join('\r\n');
}

// "3pm", "9:30am", "4–6pm", "9am–12noon", "10am-1pm" -> {start:[h,m], end:[h,m]}; else null (all day).
export function parseTime(t = '') {
 const x = String(t).toLowerCase().replace(/\s+/g, '');
 const m = x.match(/^(\d{1,2})(?::(\d{2}))?(am|pm|noon)?(?:[–\-to]+(\d{1,2})(?::(\d{2}))?(am|pm|noon)?)?$/);
 if (!m) return null;
 const conv = (h, min, suf) => { h = +h; if (suf === 'pm' && h < 12) h += 12; if (suf === 'am' && h === 12) h = 0; return [h, +(min || 0)]; };
 const sufA = m[3] || m[6];
 if (!sufA) return null;
 let start = conv(m[1], m[2], m[3] || (m[6] === 'noon' ? (+m[1] < 12 ? 'am' : 'pm') : m[6]));
 let end = m[4] ? conv(m[4], m[5], m[6] === 'noon' ? 'pm' : m[6]) : [start[0] + 1, start[1]];
 if (end[0] * 60 + end[1] <= start[0] * 60 + start[1]) end = [start[0] + 1, start[1]];
 if (start[0] > 23 || end[0] > 23) return null;
 return { start, end };
}

const money = (amt, cur) => `${cur === 'MYR' ? 'RM' : 'S$'}${Number(amt).toLocaleString('en-SG', { maximumFractionDigits: 2 })}`;

export function calendarICS(v = {}, today = sgToday(), now = new Date()) {
 const stamp = now.toISOString().replace(/[-:]/g, '').replace(/\.\d+Z$/, 'Z');
 const L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//LaCasa//Family calendar//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
  'X-WR-CALNAME:La Casa', 'X-WR-TIMEZONE:Asia/Singapore', 'REFRESH-INTERVAL;VALUE=DURATION:PT1H', 'X-PUBLISHED-TTL:PT1H',
  'BEGIN:VTIMEZONE', 'TZID:Asia/Singapore', 'BEGIN:STANDARD', 'DTSTART:19700101T000000', 'TZOFFSETFROM:+0800', 'TZOFFSETTO:+0800', 'TZNAME:SGT', 'END:STANDARD', 'END:VTIMEZONE'];
 const ev = ({ uid, date, end, time, title, note, alarm }) => {
  L.push('BEGIN:VEVENT', `UID:${uid}@lacasa`, `DTSTAMP:${stamp}`);
  const tm = parseTime(time);
  if (tm) {
   L.push(`DTSTART;TZID=Asia/Singapore:${ymd(date)}T${two(tm.start[0])}${two(tm.start[1])}00`, `DTEND;TZID=Asia/Singapore:${ymd(date)}T${two(tm.end[0])}${two(tm.end[1])}00`);
  } else {
   L.push(`DTSTART;VALUE=DATE:${ymd(date)}`, `DTEND;VALUE=DATE:${ymd(addDays(end && end > date ? end : date, 1))}`);
  }
  L.push(`SUMMARY:${esc(time && !tm ? `${title} (${time})` : title)}`);
  if (note) L.push(`DESCRIPTION:${esc(note)}`);
  if (alarm) L.push('BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${esc(title)}`, `TRIGGER:${tm ? '-PT60M' : '-PT15H'}`, 'END:VALARM');
  L.push('END:VEVENT');
 };
 // Only what is still ahead: after 5pm SGT today is treated as over.
 const sgHour = new Date(now.getTime() + 8 * 3600e3).getUTCHours();
 const cut = sgHour >= 17 ? addDays(today, 1) : today;
 const isDone = t => /^(done|paid)\b/i.test(String(t).trim()) || /\bpaid by\b.*\bfully paid\b|order fully paid/i.test(t);
 // Small jobs (deadlines, paperwork, payments) fold into one "To do" event per day.
 const jobs = new Map();
 const addJob = (date, line, note) => { if (!jobs.has(date)) jobs.set(date, []); jobs.get(date).push({line, note}); };
 for (const e of schList(v)) {
  const last = e.end || e.date;
  if (!e.date || last < cut || isDone(e.t)) continue;
  const start = e.date < cut ? cut : e.date;
  if (e.kind === 'due') { addJob(start, e.t, e.note); continue; }
  ev({ uid: `sch-${e.id}`, date: start, end: e.end, time: e.date < cut ? '' : e.time, title: e.t, note: e.note, alarm: !!parseTime(e.time) || /move-in|handover/i.test(e.t) });
 }
 for (const p of payList(v)) {
  if (p.status !== 'due' || !p.date || p.date < cut) continue;
  addJob(p.date, `Pay ${p.to}: ${money(p.amt, p.cur)}`, [p.what, p.by && `Payer: ${p.by}`].filter(Boolean).join('. '));
 }
 for (const [date, list] of [...jobs].sort()) {
  const title = list.length === 1 ? list[0].line : `To do (${list.length}): ${list.map(x => x.line.split(/[:(]/)[0].trim()).join(' · ')}`;
  ev({ uid: `jobs-${date}`, date, title, note: list.map(x => `• ${x.line}${x.note ? ` — ${x.note}` : ''}`).join('\n'), alarm: false });
 }
 L.push('END:VCALENDAR');
 return L.map(fold).join('\r\n') + '\r\n';
}
