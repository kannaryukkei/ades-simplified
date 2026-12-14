#!/usr/bin/env node
// ADES satu pintu: otomasi pipa, bukan selera.
// ades new <nama> | ades paket <nama> | ades cek <file> | ades skor <nama> <skor> <catatan>
import { mkdirSync, copyFileSync, existsSync, readFileSync, writeFileSync, appendFileSync } from 'node:fs';
import { execSync } from 'node:child_process';
const [cmd, a, b, ...rest] = process.argv.slice(2);
const root = new URL('.', import.meta.url).pathname;
if (cmd === 'new') {
  const dir = `${root}proyek/${a}`; mkdirSync(dir, { recursive: true });
  for (const [src, dst] of [['PROJECT_BRIEF.md','PRD.md'],['template/DNA.md','DNA.md'],['template/PAKET-TUAS.md','PAKET-TUAS.md'],['template/WAWANCARA.md','WAWANCARA.md']])
    if (existsSync(root+src)) copyFileSync(root+src, `${dir}/${dst}`);
  writeFileSync(`${dir}/SKOR.md`, `# Skor ${a}\nAnchor: Senja 9 · Arunika 8,5 · jual 7,5/8 · Roda Pagi 5\n`);
  console.log(`proyek/${a} siap: isi WAWANCARA -> PRD -> DNA + PAKET-TUAS, lalu: ades paket ${a}`);
} else if (cmd === 'paket') {
  const dir = `${root}proyek/${a}`;
  const parts = ['OPERASI.md','prinsip/hero-gong.md','prinsip/taste-loop.md','anti-contoh/README.md']
    .map(f => `\n\n===== ${f} =====\n` + readFileSync(root+f,'utf8'));
  for (const f of ['PRD.md','DNA.md','PAKET-TUAS.md'])
    parts.push(`\n\n===== proyek/${a}/${f} =====\n` + readFileSync(`${dir}/${f}`,'utf8'));
  parts.push('\n\nBuat benih design satu file HTML utuh. Kebebasan design penuh, fakta persis dari PRD, label fiktif bila contoh. Jangan self-score; operator yang menilai.');
  writeFileSync(`${dir}/PAKET-KIRIM.md`, parts.join(''));
  console.log(`proyek/${a}/PAKET-KIRIM.md siap ditempel ke agent design. Hasilnya simpan sebagai ronde-1.html, lalu: ades cek proyek/${a}/ronde-1.html`);
} else if (cmd === 'cek') {
  execSync(`node ${root}pagar/cek.mjs ${a}`, { stdio: 'inherit' });
} else if (cmd === 'skor') {
  appendFileSync(`${root}proyek/${a}/SKOR.md`, `- ${b} — ${rest.join(' ')}\n`);
  appendFileSync(`${root}ingatan/sejarah-skor.md`, `- ${a}: ${b} — ${rest.join(' ')}\n`);
  console.log('skor tercatat di proyek + ingatan selera.');
} else console.log('ades new|paket|cek|skor');
