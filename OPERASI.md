# Operasi ADES — Bukti, Skor, Peran

Melengkapi ADES.md dengan bukti produksi 11–14 Des 2026.

## Fitness function
Skor overall operator /10 ber-anchor (Senja 9 · Arunika 8,5 · jual
7,5/8 · Roda Pagi 5) adalah satu-satunya ukuran kualitas. Agent
dilarang self-score; skor internal agent terbukti terinflasi.
Keep/revert per ronde berdasarkan skor operator.

## Gate visual, bukan board
Arah dinilai dari render kasar bentuk keseluruhan (hero + section awal,
konten/foto nyata), bukan dokumen spesifikasi. Benih design dibuat dulu,
operator menilai hasilnya.

## Ronde
Tidak ada batas 2 ronde. Section lemah dibangun ulang terpisah melawan
DNA terkunci; satu design move besar per ronde; hero anggaran terbesar.
Daftar perbaikan teknis hanya menghasilkan konsolidasi.

## Peran default terbukti (rekomendasi, bukan kewajiban)
DeepSeek tangan design · Muse art director/paket tuas/kritik/verifikasi
· GPT integrator GitHub/render/PR · operator skor. Prinsip tetap
agent-agnostic; peran mengikuti bukti selera, ditinjau tiap proyek.

## Konvensi proyek
proyek/<nama>/: PRD.md, DNA.md, PAKET-TUAS.md, FOTO.md, ronde-*.html,
SKOR.md. Skor akhir masuk ingatan/sejarah-skor.md.
