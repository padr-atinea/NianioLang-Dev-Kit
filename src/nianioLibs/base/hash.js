const ov = require('./ov');

module.exports = {
	size(h) { return Object.keys(h).length; },
	get_value(h, name) { return h[name]; },
	has_key(h, name) { return name in h; },
	set_value(h, name, val) { h[name] = val; },
	delete(h, name) { delete h[name]; },
	keys(h) { return Object.keys(h); },
	values(h) { return Object.values(h); },
	merge(h1, h2) { return { ...h1, ...h2 } },
	add_all(h1, h2) { Object.assign(h1, h2); },
	is_hash(x) { return typeof x === 'object' && !Array.isArray(x) && x !== null && !ov.is_variant(x) }
}