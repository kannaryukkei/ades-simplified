---
name: ades-security-ship
description: Security audit and safe shipping for ADES sites with a backend — auth, input handling, secrets, dependency and deploy checks. Use only when a project reaches the thin-backend stage; static landing pages need only the ship checklist.
---

# 09 Security & Ship

Tahap 9. Kerangka saja sampai roadmap Tahap 3 (backend tipis
Laravel). Bahan registry: `cloudflare-security-audit-skill` (juara),
`security-and-hardening`, `trailofbits-skills` (CC BY-SA, atribusi),
`code-review-and-quality`, `gstack`.

## Ship checklist (berlaku sekarang, situs statis)
- [ ] Push hanya setelah persetujuan operator; verifikasi live
      setelah deploy (Pages bisa lag ±5 menit)
- [ ] Tidak ada secret/API key di repo atau halaman
- [ ] Aset biner diupload operator via GitHub web
- [ ] Branch backend tidak di-merge sendiri

## Saat backend masuk (nanti)
Auth dan sesi, validasi input server-side, rate limit form/WA,
secret di vault bukan repo, backup database, audit dependensi,
review kode pra-merge. Diisi dari bahan registry di atas dan
dibuktikan di proyek backend pertama — bukan ditulis spekulatif
sekarang.

## Status bukti
Kerangka, belum terbukti. Fase B berhenti di tahap 8 (video);
ship/publish Ruang Gerak belum diputuskan operator. Belum ada
backend yang dijual; penawaran sekarang landing page tanpa
backend/database.
