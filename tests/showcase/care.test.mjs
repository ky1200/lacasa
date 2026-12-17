import test from 'node:test';
import assert from 'node:assert/strict';
import {carePage, MATRIX, COLS, AREAS, TOOLS} from '../../showcase/care.mjs';
import {renderPage} from '../../showcase/render.mjs';

test('care matrix rows have one valid mark per column', () => {
 for (const [k, v] of MATRIX) {assert.equal(v.length, COLS.length, k); assert.match(v, /^[ycn]+$/, k);}
});
test('care page lists every area and warns against steam on vinyl', () => {
 const html = carePage();
 for (const a of AREAS) assert.ok(html.includes(`id="cr-${a.id}"`), a.id);
 assert.ok(TOOLS.some(t => t.pick === 'skip' && /Steam mop/.test(t.name)));
 assert.match(html, /Vinyl floor/);
});
