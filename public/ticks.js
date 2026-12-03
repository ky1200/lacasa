// Shared ticks (3 Dec checklist, older to-dos on Home): each box saves t:<id> through /api/buy, so the family sees it.
(() => {
 const boxes = [...document.querySelectorAll('input[data-tick]')];
 if (!boxes.length) return;
 const main = document.querySelector('[data-tick-main]') ? [...document.querySelectorAll('[data-tick-main] input[data-tick]')] : boxes;
 const say = t => document.querySelectorAll('[data-tick-status]').forEach(el => {el.textContent = t;});
 const count = () => {
  document.querySelectorAll('[data-tick-count]').forEach(el => {
   const g = el.dataset.tickCount, list = g ? [...document.querySelectorAll(`[data-tick-group="${g}"] input[data-tick]`)] : main;
   el.textContent = `${list.filter(b => b.checked).length} of ${list.length}`;
  });
  document.querySelectorAll('[data-tick-bar]').forEach(el => {el.style.width = Math.round(main.filter(b => b.checked).length / main.length * 100) + '%';});
 };
 const put = async (key, value) => {
  const r = await fetch('/api/buy/' + encodeURIComponent(key), {method: 'PUT', headers: {'content-type': 'application/json'}, body: JSON.stringify({value})});
  if (!r.ok) throw new Error((await r.json().catch(() => ({}))).error || 'Not saved');
 };
 for (const b of boxes) b.addEventListener('change', async () => {
  const row = b.closest('li');
  row?.classList.toggle('is-done', b.checked);
  count();
  say('Saving…');
  try {await put(b.dataset.tick, b.checked ? '1' : ''); say('Saved for everyone');}
  catch {b.checked = !b.checked; row?.classList.toggle('is-done', b.checked); count(); say(navigator.onLine === false ? 'Offline: not saved' : 'Not saved. Try again');}
 });
})();
