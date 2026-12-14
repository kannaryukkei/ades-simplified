// Pagar tipis: cek cacat nyata satu file HTML. Bukan pengukur selera.
// Pakai: node pagar/cek.mjs <file.html> [kata-maks]
import { readFileSync } from 'node:fs';
const html = readFileSync(process.argv[2], 'utf8');
const maxWords = Number(process.argv[3] || 450);
const text = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<[^>]+>/g, ' ');
const words = text.split(/\s+/).filter(Boolean).length;
const checks = [
  ['satu H1', (html.match(/<h1[\s>]/g) || []).length === 1],
  ['semua img ber-alt', ![...html.matchAll(/<img[^>]*>/g)].some(m => !/alt=/.test(m[0]))],
  [`kata <= ${maxWords} (${words})`, words <= maxWords],
  ['ada CTA WhatsApp/telepon', /wa\.me|tel:/.test(html)],
  ['tidak ada lorem', !/lorem/i.test(html)],
];
let fail = 0;
for (const [name, ok] of checks) { console.log(ok ? 'PASS' : 'FAIL', name); if (!ok) fail++; }
process.exit(fail ? 1 : 0);
