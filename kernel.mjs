// kernel.mjs
// Pure utility functions for a minimal “fallform” → “fallkard” pipeline.
// No external imports – everything is self‑contained and side‑effect free.

const _htmlEscapes = {
	'&': '&amp;',
	'<': '&lt;',
	'>': '&gt;',
	'"': '&quot;',
	"'": '&#39;'
};

/**
 * Escape a string for safe insertion into HTML.
 * @param {any} raw
 * @returns {{ok:boolean, value?:string, why?:string}}
 */
export function escapeHTML(raw) {
	if (typeof raw !== 'string') {
		return { ok: false, why: 'input must be a string' };
	}
	const escaped = raw.replace(/[&<>"']/g, ch => _htmlEscapes[ch]);
	return { ok: true, value: escaped };
}

/**
 * Validate that a piece of text is a non‑empty string of at most `max` characters.
 * @param {any} txt
 * @param {number} [max=200]
 * @returns {{ok:boolean, why?:string}}
 */
export function validateText(txt, max = 200) {
	if (typeof txt !== 'string') {
		return { ok: false, why: 'not a string' };
	}
	if (txt.trim().length === 0) {
		return { ok: false, why: 'empty after trim' };
	}
	if (txt.length > max) {
		return { ok: false, why: `exceeds ${max} characters` };
	}
	return { ok: true };
}

/**
 * Build a minimal printable card HTML fragment from a validated answer.
 * The card has a title, body and a tiny footer.
 * @param {{title:string, body:string}} data
 * @returns {{ok:boolean, html?:string, why?:string}}
 */
export function createCard(data) {
	// Basic shape check
	if (typeof data !== 'object' || data === null) {
		return { ok: false, why: 'data must be an object' };
	}
	const { title, body } = data;

	const vt = validateText(title, 50);
	if (!vt.ok) return { ok: false, why: `title: ${vt.why}` };
	const vb = validateText(body, 500);
	if (!vb.ok) return { ok: false, why: `body: ${vb.why}` };

	const escTitle = escapeHTML(title);
	const escBody = escapeHTML(body);
	if (!escTitle.ok) return { ok: false, why: `title escape: ${escTitle.why}` };
	if (!escBody.ok) return { ok: false, why: `body escape: ${escBody.why}` };

	const html = `
<div class="fallkard" style="border:1px solid #333;padding:0.8rem;margin:0.5rem;font-family:sans-serif;max-width:300px;">
	<h2 style="margin:0 0 0.4rem 0;font-size:1.2rem;">${escTitle.value}</h2>
	<p style="margin:0;font-size:1rem;white-space:pre-wrap;">${escBody.value}</p>
	<footer style="margin-top:0.4rem;font-size:0.8rem;color:#666;text-align:right;">fallkard</footer>
</div>`.trim();

	return { ok: true, html };
}

/**
 * Convert a plain object (e.g. FormData entries) into the shape expected by `createCard`.
 * Only the fields `title` and `body` are kept; extra keys are ignored.
 * @param {Record<string,any>} raw
 * @returns {{ok:boolean, data?:{title:string,body:string}, why?:string}}
 */
export function normalizeForm(raw) {
	if (typeof raw !== 'object' || raw === null) {
		return { ok: false, why: 'raw must be an object' };
	}
	const title = raw.title;
	const body = raw.body;
	if (title === undefined) return { ok: false, why: 'missing title' };
	if (body === undefined) return { ok: false, why: 'missing body' };
	return { ok: true, data: { title, body } };
}
