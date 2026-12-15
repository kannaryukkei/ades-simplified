## 7. Room-first hero + italic second-clause headline (Phase 4, rank 5)

**Status:** SOURCE-LEVEL — added 2026-12-05 (ADES consolidation Phase 4,
rank 5, ledger B5). The three demonstrations below were read via GitHub
MCP at the named SHAs and quoted verbatim; none was rendered in a browser
for this entry. A rendered check on a Phase 4 generation is owed (see the
first-viewport rule below).

**Provenance:** `NARA-OBJECTS-WEBSITE` @ `1d780131` (`index.html`);
`sela-botanika-website` @ `93a80f2a` (`index.html`);
`ades-marketing-web` @ `cdff0286856b` (`site/index.html`).
What was taken is the headline device only — patterns, not the sites.
Do not copy the NARA CSS cascade (stale FAQ selector families — see
`reference/nara-objects/PROVENANCE.md`).

### The device

A house headline pattern: a plain statement, then an emphatic italic
resolution in `<em>` — "statement. *Resolution.*" The first clause states
the value; the second clause, in italics, resolves it. It appears
independently in three sites, which is the evidence: the pattern is the
value, not any one site.

**Example 1 — NARA Objects (furniture, room-first).**
H1: "Ruangmu punya cerita. *Furnitur mengikuti.*"
The same device runs through its H2s: "Yang tepat bukan selalu yang paling
besar. *Tapi yang paling memahami ruang.*"; "Kebutuhan yang
*berbeda-beda.*"; "Keindahan terasa. *Ketepatan juga.*"; "Beberapa hal
*sebelum mulai.*"

**Example 2 — Sela Botanika (botanical, room-first).**
H1: "Mulai dari ruang. *Bukan dari nama.*"
H2s in the same shape: "Bukan sekadar menambah hijau. *Menemukan
tempatnya.*"; "Tiga hal untuk *mulai membaca.*"

**Example 3 — ADES Marketing Web (marketing, general form).**
H1: "Buat *sinyal* bisnis Anda *berarti.*" (In the source the headline
breaks across lines and "berarti." carries an underline span; the italic
device is on "sinyal", and the H2s carry the `<em>` resolution.)
H2s: "Informasi yang jelas mengubah cara orang *memahami bisnis.*";
"Satu halaman. *Satu tujuan.*"

### The room-first variant

In NARA and Sela the device is specifically room-first: the first clause
states a room truth ("Ruangmu punya cerita", "Mulai dari ruang"), and the
italic second clause is the brand's response to that room ("Furnitur
mengikuti", "Bukan dari nama"). Use this variant when the brief's value is
a place truth — the visitor's room, shop, or site comes first and the
offer answers it. The AMW example is the general form: same shape, but
the value is the business's own signal, not a room. Do not force the
room-first variant onto a brief whose value is not a place truth; use the
general form only when the statement is genuinely the offer, not
decoration.

### When NOT to use it

- **Premise first (B1).** A headline device does not fix a weak hero on
  its own. If the direction fails the template-likeness gate, or the hero
  has no premise, no signature device, and no real visual, an italic
  second clause is slop with emphasis — fix the premise first.
- **Not on every heading.** Reserve the `<em>` resolution for the H1 and
  at most the section H2s that carry a claim. Never on body copy, buttons,
  labels, or prices — emphasis everywhere is emphasis nowhere.
- **One resolving clause only.** The `<em>` holds the resolution, not the
  whole headline. If both clauses need italics, the sentence is not
  written as statement + resolution yet — rewrite the sentence, do not
  restyle it.
- **Do not invent the room truth.** The first clause must be true of the
  visitor's actual room or situation (from the brief), not a poetic claim
  about a room the business has never seen.

### Rule — signature device in the first viewport at 1440px (NEW)

**Exact wording:** "The build's signature device — the one visual element
the direction names as the thing a visitor will remember — must be visible
without scrolling at 1440×900, or the contract records an explicit
exception with its reason. Check on the render, not the code."

**Why this rule exists:** in the Phase 3 after-run the annotated bicycle
plate — the signature device of that build — started around 700px down at
1440px and was mostly below the first viewport, while the H1, live-status
pill, evidence line, and both CTAs sat inside it. The H1 stated the offer
without scrolling, so the precommitment prediction survived, but the
thing a visitor would remember was not visible until they scrolled. The
governance documents as written did not force the plate into the first
viewport. This rule closes that gap.

**Status of this rule:** NEW — recorded 2026-12-05. It has NOT been
tested on a new generation. It is a rule to be exercised in the Phase 4
after-run, not a claim about any existing build. An exception is allowed
only as a recorded exception with a reason (for example: the device needs
the full first viewport at 390px and the trade-off was approved by the
operator) — never as silence.

---

## 7. Hero yang gong — prinsip teruji lapangan (2026-12-14)

Diekstrak dari tiga referensi hero yang diberikan operator dan diuji pada
brief nyata (toko e-bike fiktif): hero lemah menahan skor halaman di ±7,
hero diperbaiki mengangkatnya ke 7,5 sendirian. Prinsip ini berlaku
lintas bisnis; yang berubah per proyek adalah jangkar dan motifnya.

1. **Satu jangkar visual.** Satu objek/adegan dominan yang diingat —
   produk melayang, subjek raksasa terpotong tepi, lengkung bercahaya.
   Banyak elemen sama besar = tidak ada yang diingat.
2. **Benturan skala.** Tipografi raksasa × metadata mungil; produk
   oversize × teks didemosi ke sudut. Kontras skala adalah keberanian.
3. **Ruang negatif percaya diri.** Kekosongan sebagai pernyataan, bukan
   karena janji/harga disembunyikan di balik scroll.
4. **Tipografi sebagai gambar.** Kata membentang selebar layar, subjek
   menimpa/ditimpa huruf, pengungkapan kata sebagai koreografi.
5. **Produk sebagai objek seni.** Diagonal, terpotong tepi frame,
   lapisan depan-belakang memberi kedalaman parallax.
6. **Koreografi masuk ±1 detik.** Jangkar masuk → kata terungkap →
   angka/proof → harga + CTA menyusul. Janji terbaca sejak frame
   pertama; scroll tidak boleh menjadi syarat memahami website.
7. **Grid dipecah terkendali.** Satu pelanggaran (mask diagonal, kolase
   asimetris, strip melengkung), sisanya disiplin.
8. **Interaksi yang terlihat.** Gerak pengunjung mengubah adegan secara
   nyata; animasi dekoratif yang berjalan sendiri bukan interaksi.

Kegagalan yang sudah terbukti: foto bagus ditaruh di kotak di samping
headline; subjek kecil kalah oleh latar; headline disembunyikan di balik
scroll-scrub; panel kontrol menempel di foto. Teknik (parallax/3D/video)
tanpa komposisi tidak menaikkan skor.
