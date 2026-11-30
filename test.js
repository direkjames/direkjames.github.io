// Run: node test.js
const assert = require('node:assert');
const { existsSync, readFileSync } = require('node:fs');
const html = readFileSync('index.html', 'utf8');
for (const [, path] of html.matchAll(/(?:src|href)="((?!https?:|mailto:|#)[^"]+)"/g)) assert(existsSync(path), 'missing file: ' + path);
assert(!html.includes('href="#"'), 'dead link');
assert(existsSync('img/share.jpg'), 'share image missing');
// This page uses "Direk James" only; the portfolio address is the one exception.
assert(!/evangelista/i.test(html.replaceAll('jevangelista.xyz', '')), 'full name on the page');
new Function(readFileSync('app.js', 'utf8'));
console.log('all checks passed');
