# OPERASI.md — Workflow ADES per tahap

Kerja operator hanya: jawab fakta → tempel paket → skor → approve
push/upload. Semua sisanya kerja sistem.

| Tahap | Skill | Input | Output | Gate operator |
|---|---|---|---|---|
| 0 | 01-brief-wawancara | jawaban klien | PRD terisi | fakta benar? |
| 1 | *(paket tuas)* | PRD | DNA terkunci + pool foto + 1 referensi | — |
| 2 | 02-hero-gong | PRD + DNA + foto | hero sebagai adegan | skor hero |
| 3 | 03-section-foto | DNA + foto | section bawah setara hero | skor |
| 4 | 04-copy-wa | PRD | headline, CTA, FAQ | — |
| 5 | 05-booking-wa | harga, staf, jam, WA | interaksi → pesan WA | coba di HP |
| 6 | 06-qa-visual | halaman utuh | screenshot + pagar lolos | skor akhir |
| 7 | 07-seo-lokal | halaman utuh | meta, JSON-LD, Maps/tel | — |
| 8 | 08-marketing-video | situs live | video + cover + caption | upload |
| 9 | 09-security-ship | backend (nanti) | audit + deploy aman | approve push |

## Peran default agent (dari bukti, boleh diganti)

- **Benih design:** DeepSeek (paket ramping → 8,15; satu tembakan ~7)
- **Hero/karakter + poles:** Claude, digilir dari 10+ akun free plan
  operator. Syaratnya tugas sempit dan jelas lingkupnya (satu section,
  output fragment saja) supaya satu akun cukup sampai output jadi.
- **Integrasi GitHub/render/PR:** GPT
- **Paket tuas, kritik, art direction, graft fragment, verifikasi:** Muse
- **Skor keep/revert:** operator. Tidak bisa diganti.
- Antigravity kemungkinan besar tidak dipakai lagi (keputusan
  operator 15 Des 2026); perannya diambil Claude gilir + Muse.

Paket untuk agent lain harus satu file tempel, lingkup satu tugas,
output sekecil yang cukup (fragment, bukan file utuh).

## Aturan ronde

1. Juara berjalan adalah titik mulai; jangan mulai dari nol.
2. Satu design move besar per ronde; laporkan ≤5 baris.
3. Render desktop + 390px sebelum minta skor.
4. Keep bila skor naik; revert bila turun/tetap dengan trade-off.
5. Catat skor + move di PRD proyek dan `ingatan/sejarah-skor.md`.

## Status sistem

Fase A (kerangka 9 skill): selesai 15 Des 2026.
Fase B (satu brief menyusuri semua tahap): selesai 15 Des 2026 —
Ruang Gerak (pilates fiktif) benih 7–7,5 → hero 8 → utuh 8,25–8,5
cenderung 8,5; booking WA lulus uji 390px; video "mantap banget".
Fase C (perbaiki yang gagal, buang yang tidak kepakai): status bukti
tiap skill diperbarui dari Fase B 15 Des 2026 (lihat FASE-C.md).
Yang belum terbukti: wawancara klien nyata, MotionSites, ship/publish,
security backend. Kerja berikutnya jualan, bukan skill baru.
