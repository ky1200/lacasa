import test from 'node:test';
import assert from 'node:assert/strict';
import {SIZES, sizesPage} from '../../showcase/sizes.mjs';
test('sizes: page lists every item with a size', () => {
 const html = sizesPage();
 for (const g of SIZES) for (const it of g.items) { assert.ok(it.size); assert.ok(html.includes(it.size.replace(/&/g,'&amp;').replace(/"/g,'&quot;'))); }
 assert.match(html, /LG 75QNED86/);
});
