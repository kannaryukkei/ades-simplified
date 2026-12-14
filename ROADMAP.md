# Roadmap ADES — Naik Kelas Hanya Dengan Bukti

Prinsip: tiap tahap punya gerbang skor/test. Gagal gerbang, tidak naik.
Tidak membangun tahap berikutnya sebelum tahap ini terbukti.

## Tahap 0 — Buktikan pintu ini bekerja
Satu brief baru jalan penuh lewat ades-simplified + CLI ades.mjs.
Gerbang: skor operator >=8.

## Tahap 1 — Landing berulang (Astro)
Tiga brief berbeda skor >=8 berulang, sentuhan operator sedikit.
Benih vanilla satu file, rakit akhir Astro.

## Tahap 2 — Konten dinamis ringan
Katalog/blog CMS/content collections, form ke WA/email/sheet.
Gerbang: klien ubah konten tanpa operator.

## Tahap 3 — Backend tipis (Laravel+Blade+Tailwind)
Form -> database -> admin: booking/order/lead. DeepSeek permukaan,
skema/otorisasi/test diverifikasi terpisah.
Gerbang: test kritis lolos, validasi server, backup jalan.
Skor visual dan lolos test dicatat terpisah.

## Tahap 4 — Web app penuh
Auth multi-role, pembayaran, dashboard, notifikasi.
Gerbang: keamanan teruji, transaksi idempoten, migrasi aman, monitoring.

## Selalu
Ingatan selera tumbuh tiap proyek. CLI tumbuh seperlunya.
Profil stack bertambah hanya bila proyek nyata membutuhkan.
Dilarang: mengotomasi skor, menambah resource tanpa proyek.
