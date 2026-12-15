---
name: ades-qa-visual
description: Verify a finished landing page visually and mechanically — desktop and 390px screenshots, real-defect checks, accessibility, performance, working WA/tel/Maps exits. Use before handover, before asking the operator for a final score, and after any tweak.
---

# 06 QA Visual

Tahap 6. Pagar menjaga lantai, bukan mengukur selera. Judge lama
terbukti pagar kepatuhan, bukan pengukur bagus — jangan klaim
sebaliknya.

## Alat
`pagar/cek.mjs` (cacat nyata), `playwright` (screenshot + klik),
`axe-core` (aksesibilitas), `web-vitals` (performa build nyata),
`impeccable` (audit rasa sebagai kritik, bukan skor),
`craft-anything` CLI-only dengan guard trade-dress — MCP-nya dilarang.

## Checklist wajib
- [ ] Screenshot desktop + 390px, semua section terlihat (reveal/pin
      tidak menyembunyikan konten)
- [ ] Hero mobile terbaca 2 detik, CTA terlihat tanpa scroll jauh
- [ ] Semua klik bekerja: booking sampai pesan WA ter-decode benar,
      `tel:`, Maps, anchor section
- [ ] Harga di depan, total benar, tidak ada fakta karangan, label
      fiktif tampil bila contoh
- [ ] Foto tidak kosong/pecah, lazy-load tidak mengosongkan capture
- [ ] Foto orang cocok dengan nama/peran di sebelahnya (Fase B:
      foto "Bagas" ternyata perempuan — cacat nyata, bukan detail)
- [ ] Kontras teks, target sentuh ≥44px, focus terlihat
- [ ] Berat halaman wajar di HP; video/3D punya fallback
- [ ] Tidak ada teks terpotong, header/whitespace berantakan
      (sloppiness adalah cacat, bukan gaya)

## Laporan ke operator
Screenshot + daftar cacat nyata + yang sudah diperbaiki. Skor akhir
tetap milik operator.

## Status bukti
Terbukti di Fase B (15 Des 2026): render desktop+390px tiap ronde,
overflow 0, uji booking terprogram lulus. Satu cacat lolos (foto
Bagas) → checklist identitas foto ditambah di atas.
