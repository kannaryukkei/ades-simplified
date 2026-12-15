# AGENTS.md — Aturan permanen studio ADES

Dibaca setiap agent di awal proyek. Pendek dengan sengaja.

1. **Skor operator adalah fitness function.** Agent dilarang self-score.
   Anchor: Pangkas Senja 9 · Kopi Pagi 9 · Arunika 8,5 · Sekar Pagi
   8,15 · Kalimas 6,35 · Roda Pagi 5. Baseline bisa dijual 7,5/8.
2. **Tidak mengarang fakta.** Klien, testimoni, harga, ketersediaan,
   kredensial: dari brief atau tidak ada. Fiktif wajib berlabel
   "Contoh — ilustrasi, bukan klien nyata" di halaman.
3. **Satu ronde, satu design move besar, 1–2 skill.** Jangan panggil
   semua skill sekaligus; instruksi tabrakan, konteks habis.
4. **Gate adalah render visual, bukan board konsep.** Nilai bentuk
   keseluruhan yang terlihat, desktop dan 390px mobile.
5. **Estafet antar-agent.** Juara berjalan diserahkan agent ke agent,
   laporan ≤5 baris, operator skor keep/revert. Peran default dari
   bukti (OPERASI.md), boleh diganti; skill menyebut kemampuan yang
   dibutuhkan, bukan agent wajib.
6. **Paket kirim ramping.** AGENTS.md + PRD/DNA proyek + 1–2 SKILL.md
   relevan + contoh juara + pool foto. Bukan dump repo.
7. **Push hanya setelah persetujuan operator.** Aset biner diupload
   operator via GitHub web. Jangan merge branch backend sendiri.
8. **Produk yang dijual sekarang:** website landing page custom mulai
   500rb, WA 0812-4602-7946. Belum ada backend/database di penawaran
   ini; jangan menjanjikannya. Harga dolar belum diputuskan.
9. **Skill yang tidak menaikkan skor atau menghemat kerja operator
   dibuang**, bukan ditumpuk. Status bukti tiap skill ditulis jujur.
10. **Output agent berupa file**, minimal `.md` (atau `.html` untuk
    halaman utuh) yang bisa diunduh operator. Jangan suruh operator
    copas blok kode dari chat.
