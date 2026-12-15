---
name: ades-hero-gong
description: Build the hero section as a scene, not a placed photo — one anchor, scale collision, confident negative space, typography as image, product as art object, ~1s entrance choreography, visible interaction. Use when a landing page hero must stop the scroll, with parallax, video, or 3D where the brief earns it.
---

# 02 Hero Gong

Tahap 2. Hero dapat anggaran terbesar: dia adegan, bukan gambar diam
dengan teks di atasnya. Prinsip lengkap di
`references/prinsip-hero-gong.md`.

## Input
PRD + DNA terkunci + pool foto + maksimal satu referensi visual.
Bahan registry: `taste-skill`, `frontend-design`,
`emilkowalski-skills` (prinsip gerak), pola runtime `gsap` +
`scrolltrigger` + `lenis` + `threejs`. Penantang referensi/media:
MotionSites (1 contoh + 1 resep per brief, jangan salin utuh;
contoh/media © MotionSites, boleh di situs hasil, bukan dijual ulang).

## Delapan prinsip
1. Satu jangkar visual dominan.
2. Benturan skala: tipografi raksasa vs metadata mungil.
3. Ruang negatif yang percaya diri.
4. Tipografi sebagai gambar, subjek menimpa/menembus huruf.
5. Produk sebagai objek seni: diagonal, terpotong tepi, berlapis.
6. Koreografi masuk ±1 detik, bukan fade generik.
7. Grid dipecah terkendali, satu pelanggaran yang disengaja.
8. Interaksi terlihat mengubah adegan (geser, scroll, pointer).

Teknik tanpa komposisi terbukti gagal: parallax/3D/video adalah
alat prinsip di atas, bukan penggantinya.

## Langkah
1. Pilih satu mekanisme signature dari momen yang dijual di PRD
   (jam live, slider cahaya, produk berputar) — satu, bukan tiga.
   Mekanisme tidak boleh mengulang champion sebelumnya: jam-cahaya
   Kopi Pagi dipakai lagi di Ruang Gerak terasa mirip dan kurang
   kreatif (skor 8, kritik operator 15 Des 2026). Filter foto per
   state harus wajar; kontras ekstrem terlihat aneh, bukan premium.
   Tapi kepintaran mekanisme kalah dari kejelasan adegan: ronde 2
   carriage-postur yang lebih orisinal skor 7,75, kalah dari ronde 1
   yang lebih gong dan memberi lasting impression, karena operator
   sendiri bingung arah konsepnya. Kalau operator bingung, pengunjung
   juga. Uji mekanisme: bisa dijelaskan dalam satu kalimat yang
   membuat orang ingin mencoba, tanpa perlu label penjelas?
2. Bangun hero saja, desktop + 390px. Mobile bukan versi kecil
   desktop; jangkarnya tetap terbaca dalam 2 detik.
3. Render screenshot, serahkan ke operator untuk skor hero.
4. Keep/revert; jangan sentuh section bawah sebelum hero keep.

## Pagar
- Berat HP: video/3D harus tetap ringan; cap devicePixelRatio,
  turunkan partikel di layar sempit, sediakan poster/fallback.
- Headline + CTA + harga/momen terbaca tanpa menunggu animasi.
- Foto/media terverifikasi isinya dan hak pakainya.

## Status bukti
Prinsip diekstrak dari referensi operator, terintegrasi 14 Des 2026.
Hero Claude di Kopi Pagi dinilai "gila super kuat dan berkarakter".
Kemasan skill terbukti di Fase B (15 Des 2026): hero ronde 1 skor
operator 8 (bisa dijual); ronde 2 mekanisme lebih pintar tapi
membingungkan skor 7,75 → revert. Pelajaran: kejelasan adegan
mengalahkan kepintaran mekanisme; mekanisme signature champion
sebelumnya (jam-cahaya Kopi Pagi) jangan diulang. Uji MotionSites
belum jalan.
