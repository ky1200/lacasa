// Shared look (2 Dec night redesign): one colour per page, like a paint chip, used in the page header,
// the tab bar, the More sheet and the home page tiles. A first-time visitor learns the colours once.
const h = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));

export const ICON = {
 home: '<path d="M4 11.5 12 5l8 6.5V20h-5.5v-5h-5v5H4z"/>',
 schedule: '<path d="M4 6h16v14H4zM4 10h16M8 3v5M16 3v5"/><path d="M8 14h2M12 14h2M8 17h2"/>',
 plan: '<path d="M4 4h16v16H4zM4 12h7v8M11 4v5h9"/>',
 buy: '<path d="M5 6h14l-1.5 9h-11zM9 19.5a1 1 0 1 0 0 .01M16 19.5a1 1 0 1 0 0 .01M3 3.5h2.5L6 6"/>',
 pay: '<path d="M3 7h18v11H3zM3 11h18M7 15h3"/>',
 progress: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
 bath: '<path d="M4 12h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM6 12V6a2 2 0 0 1 4 0M7 19l-1 2M17 19l1 2"/>',
 docs: '<path d="M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6"/>',
 research: '<circle cx="11" cy="11" r="6"/><path d="m20 20-4.5-4.5"/>',
 look: '<path d="M12 3a9 9 0 1 0 0 18c1.2 0 1.6-.9 1.2-1.8-.5-1.1.2-2.2 1.4-2.2H17a4 4 0 0 0 4-4c0-5.5-4-10-9-10z"/><path d="M7.5 11h.01M10.5 7.5h.01M15 8h.01"/>',
 earlier: '<path d="M4 4h16v4H4zM5 8v12h14V8M10 12h4"/>',
 check: '<path d="M10 6h10M10 12h10M10 18h10M3.5 6l1.5 1.5L7.5 5M3.5 12l1.5 1.5 2.5-2.5M3.5 18l1.5 1.5 2.5-2.5"/>',
 ruler: '<path d="M3 15.5 15.5 3 21 8.5 8.5 21z"/><path d="M7 12l2 2M10 9l1.5 1.5M13 6l2 2"/>',
 specs: '<path d="M5 4h14v16H5z"/><path d="M8 8h3M8 12h3M8 16h3M13.5 8h2.5M13.5 12h2.5M13.5 16h2.5"/>',
 care: '<path d="M9 3h6v4l2 3v11H7V10l2-3z"/><path d="M9 7h6M10 14h4"/>',
 more: '<path d="M5 12h.01M12 12h.01M19 12h.01"/>',
 cube: '<path d="M12 3 20 7.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12v9M12 12 4 7.5"/>',
};
export const ico = (k, cls = '') => `<svg${cls ? ` class="${cls}"` : ''} viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ICON[k] ?? ''}</svg>`;

// key = the `active` name used by render.mjs. sub = what the page is for, in a few plain words.
export const SECTIONS = [
 {key: 'home', href: '/', name: 'Home', sub: 'What is happening now and what comes next'},
 {key: 'check', href: '/check', name: 'To-do list', tab: 'To-do', sub: 'What to do next, day by day, and what John still has to finish'},
 {key: 'pay', href: '/pay', name: 'Money', tab: 'Money', sub: 'What is due next, every order and every balance'},
 {key: 'specs', href: '/specs', name: 'Home specs', tab: 'Specs', sub: 'Paint colours and codes, models, serials, room by room'},
 {key: 'care', href: '/care', name: 'Home care', tab: 'Care', sub: 'How to clean every item: tools, products, easy steps'},
 {key: 'sizes', href: '/sizes', name: 'Sizes', sub: 'Real sizes of the rooms and of everything we bought'},
 {key: 'schedule', href: '/schedule', name: 'Calendar', sub: 'Who comes when: deliveries, installs, move-in'},
 {key: 'buy', href: '/buy', name: 'To-buy list', tab: 'To-buy', sub: 'What is left to buy, and everything bought'},
 {key: 'plan', href: '/plan', name: 'Floor plan', tab: 'Plan', sub: 'The layout to scale, and the 3D view'},
 {key: 'progress', href: '/progress', name: 'Progress', sub: 'Every step from keys to move-in'},
 {key: 'docs', href: '/docs', name: 'Documents', sub: 'Receipts, warranties, who did what'},
 {key: 'bath', href: '/bathrooms', name: 'Bathrooms', sub: 'Fittings for both bathrooms (bought and fitted)'},
 {key: 'research', href: '/research', name: 'Research', sub: 'Options we compared, picks first'},
 {key: 'look', href: '/look', name: 'Mood board', sub: 'Colours, floor, sofa, curtains'},
 {key: 'earlier', href: '/earlier', name: 'Archive', sub: 'Old voting pages and past day plans'},
];
export const section = key => SECTIONS.find(s => s.key === key) ?? SECTIONS[0];
const ICON_OF = {schedule: 'schedule', plan: 'plan', buy: 'buy', pay: 'pay', progress: 'progress', check: 'check', bath: 'bath', docs: 'docs', sizes: 'ruler', specs: 'specs', care: 'care', research: 'research', look: 'look', earlier: 'earlier', home: 'home'};
export const iconOf = key => ICON_OF[key] ?? 'home';

// Page header: colour chip with the page icon, the title, one line on what the page is for.
// help = list of short how-to lines, folded; action = extra HTML on the right (a button).
export function pageHead(key, {title, sub, help = [], action = '', meta = ''} = {}) {
 const s = section(key);
 return `<header class="ph sec-${h(key)}"><span class="ph-chip" aria-hidden="true">${ico(iconOf(key))}</span><div class="ph-text"><h1>${h(title ?? s.name)}</h1><p>${sub ?? h(s.sub)}</p>${meta ? `<p class="ph-meta">${meta}</p>` : ''}</div>${action ? `<div class="ph-action">${action}</div>` : ''}</header>${help.length ? `<details class="ph-help"><summary>How this page works</summary><ul>${help.map(x => `<li>${x}</li>`).join('')}</ul></details>` : ''}`;
}
