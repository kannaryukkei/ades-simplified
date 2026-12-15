# QA Rubric — ades-booking-wa

Semua harus lolos sebelum dinyatakan beres. Cek di desktop dan 390px.

## Mekanisme
- [ ] Klik layanan → terpilih jelas (bukan beda tipis), ringkasan berubah di beat yang sama
- [ ] Klik staf dan jam → ringkasan ikut berubah
- [ ] Ketik nama → muncul di ringkasan
- [ ] Total = harga layanan (booking) / jumlah item × qty (order), format Rp benar
- [ ] Kartu layanan di section lain mengklik → layanan ter-preselect + scroll ke booking
- [ ] Kirim dengan langkah kosong → langkah itu ter-highlight + ter-scroll, bukan error wall, bukan tombol mati tanpa penjelasan

## Pesan WA
- [ ] Link `wa.me/62…` benar, nomor dari brief (bukan karangan)
- [ ] Pesan ter-decode terbaca rapi ≤8 baris: nama, layanan+ harga, staf, jam, total
- [ ] Wording "permintaan booking", tidak ada klaim slot terkunci/terkonfirmasi
- [ ] Tidak ada jam "penuh"/"tersisa" tanpa data nyata

## Harga & fakta
- [ ] Harga tampil sebelum dipilih, di kartu dan di pilihan
- [ ] Semua harga/nama staf/jam buka dari brief; yang fiktif berlabel contoh/konsep dekat section booking
- [ ] Ada jalan keluar lain: `tel:` dan/atau Maps

## Mobile & akses
- [ ] 390px: target sentuh ≥44px, chip jam wrap rapi, ringkasan/CTA tidak menutup konten
- [ ] Pilihan berupa button/radio berlabel, `aria-pressed` benar, focus terlihat
- [ ] Warna/font dari DNA situs, bukan template WA hijau generik

## Skor operator
- [ ] A/B dengan vs tanpa skill di satu brief; skor operator keep/revert dicatat
- [ ] Pengunjung pertama kali di HP bisa selesai tanpa instruksi
