import { test, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import * as K from './kernel.mjs';
import { escapeHTML, validateText, createCard, normalizeForm } from './kernel.mjs';

// kernel.test.mjs
// Node.js test suite – no import statements per instructions.
// The test runner will provide `test`, `describe`, `it` and `assert` globals,
// as well as the exported symbols from kernel.mjs.

describe('kernel utilities', () => {
	it('escapeHTML should encode special characters', () => {
		const res = escapeHTML('<script>"&\'</script>');
		assert.ok(res.ok);
		assert.equal(res.value, '&lt;script&gt;&quot;&amp;&#39;&lt;/script&gt;');
	});

	it('escapeHTML rejects non‑string', () => {
		const res = escapeHTML(123);
		assert.equal(res.ok, false);
		assert.equal(res.why, 'input must be a string');
	});

	it('validateText accepts good input', () => {
		const res = validateText('Hello world');
		assert.equal(res.ok, true);
	});

	it('validateText accepts text exactly at max length', () => {
		const max = 10;
		const txt = 'A'.repeat(max);
		const res = validateText(txt, max);
		assert.equal(res.ok, true);
	});

	it('validateText rejects text one over max length', () => {
		const max = 10;
		const txt = 'A'.repeat(max + 1);
		const res = validateText(txt, max);
		assert.equal(res.ok, false);
		assert.equal(res.why, `exceeds ${max} characters`);
	});

	it('validateText rejects empty string after trim', () => {
		const res = validateText('   ');
		assert.equal(res.ok, false);
		assert.equal(res.why, 'empty after trim');
	});

	it('createCard builds HTML for valid data', () => {
		const data = { title: 'My Card', body: 'Some *content*' };
		const res = createCard(data);
		assert.equal(res.ok, true);
		assert.ok(res.html.includes('<h2'));
		assert.ok(res.html.includes('My Card'));
		assert.ok(res.html.includes('Some *content*'));
	});

	it('createCard fails on over‑length title', () => {
		const longTitle = 'A'.repeat(51);
		const res = createCard({ title: longTitle, body: 'ok' });
		assert.equal(res.ok, false);
		assert.ok(res.why.startsWith('title:'));
	});

	it('createCard rejects null data object', () => {
		const res = createCard(null);
		assert.equal(res.ok, false);
		assert.equal(res.why, 'data must be an object');
	});

	it('createCard rejects non‑object data', () => {
		const res = createCard(42);
		assert.equal(res.ok, false);
		assert.equal(res.why, 'data must be an object');
	});

	it('normalizeForm extracts required fields', () => {
		const raw = { title: 'T', body: 'B', extra: 42 };
		const res = normalizeForm(raw);
		assert.equal(res.ok, true);
		assert.deepEqual(res.data, { title: 'T', body: 'B' });
	});

	it('normalizeForm reports missing fields', () => {
		const res = normalizeForm({ title: 'Only title' });
		assert.equal(res.ok, false);
		assert.equal(res.why, 'missing body');
	});

	it('normalizeForm rejects null raw object', () => {
		const res = normalizeForm(null);
		assert.equal(res.ok, false);
		assert.equal(res.why, 'raw must be an object');
	});

	it('normalizeForm rejects non‑object raw', () => {
		const res = normalizeForm('string');
		assert.equal(res.ok, false);
		assert.equal(res.why, 'raw must be an object');
	});
});
