---
name: ades-booking-wa
description: Build or fix the booking/order interaction on an ADES custom landing page so a visitor picks a service (or menu items), staff, and time, sees a live summary with the price up front, and sends a structured WhatsApp message. Use when a landing page needs booking, ordering, or a WhatsApp lead form that actually converts instead of a dead-end form.
---

# ADES Booking WA

One mechanism, three modes. The visitor builds their own request by
clicking, watches the summary change, and sends it as a structured
WhatsApp message. This is the feature ADES sells on a landing page:
interaction the owner can see working, ending in a WA chat they can
reply to. No backend, no database, no fake reservation system.

## Modes — pick one per site

- **booking** (scheduled service: barbershop, salon, clinic, studio):
  pick service → pick staff → pick day/time → name → summary → WA.
- **order** (menu/product: coffee shop, food, retail): filter → add
  items with quantity → note → name → summary with total → WA.
- **lead** (consultation/quote): pick need/package → name → short
  description → summary → WA.

Do not mix modes on one page. If the brief has both booking and order,
the primary revenue action wins; the other becomes a plain WA link.

## Non-negotiable facts

- **Price up front.** Every service/item shows its price before it is
  picked, and the summary shows the total. "Harga di depan" is the
  promise that scored. Never hide price behind the WA chat.
- **No fake confirmation.** Without a backend, the WA message is a
  *request*, not a locked slot. Wording: "Kirim permintaan booking",
  never "Booking terkonfirmasi" or "Slot terkunci".
- **No fake availability.** Time choices are the visitor's preference
  unless the brief supplies real availability data. Do not mark times
  "penuh" or "tersisa 2" without real data.
- **No dead end.** The flow must end in a working `wa.me` link. A
  booking section without `wa.me`/`tel:`/Maps is the known failure
  (Pangkas Senja early version) — never ship it.
- **Fictional sites stay labelled** as concept/example, with the
  fictional label visible near the booking section, not buried.
- WhatsApp number comes from the brief, formatted `62…` in the link
  (`https://wa.me/62812…`), displayed human-readable (`0812-…`).

## Interaction rules

1. **Every click visibly changes state.** Selected service/staff/time
   is unmistakable (filled, ring, check) — not a subtle shade change.
   The summary updates in the same beat. Silent state changes read as
   "no interaction" on video and on a phone.
2. **Start from the cards.** Clicking a service card elsewhere on the
   page pre-selects that service in the booking section and scrolls
   there (Arunika pattern). Do not make the visitor pick twice.
3. **Live summary always visible** on desktop (sticky side panel) and
   reachable on mobile (sticky bottom bar with total + CTA that does
   not cover content). Summary lists: service/items, staff, day/time,
   name, total.
4. **Light validation.** Name is the only required field. If the
   visitor taps send with a step missing, highlight and scroll to that
   step — do not show an error wall, and never disable the button into
   a dead grey state without explanation.
5. **Thumb-first mobile.** Tap targets ≥44px, time chips wrap, the
   summary bar respects safe-area insets. Test at 390px, not just
   desktop.
6. **DNA, not template.** Use the site's own colors, fonts, and radius
   tokens. No generic green WhatsApp form pasted onto a designed page;
   the WA green appears only on the send button, if at all.
7. **Semantics.** Choices are real `<button>`s with `aria-pressed`, or
   radio inputs with labels. Focus state visible. The summary is an
   `aria-live="polite"` region.

## WA message format

Structured, scannable, encoded with `encodeURIComponent`:

```
Halo {Business}, saya {Name} mau booking:
• Layanan: {Service} ({Price})
• Barber: {Staff}
• Waktu: {Day}, {Time}
Total: {Total}
Ditunggu konfirmasinya, terima kasih.
```

Order mode lists items with quantities and the note. Lead mode lists
the chosen package/need and the description. Keep it under ~8 lines;
the owner reads it on a phone between customers.

## Build steps

1. Read the brief: mode, services/items with real prices, staff names,
   opening hours (time chips come from real hours), WA number,
   fictional label if any. Missing price or number = ask, do not invent.
2. Start from `templates/booking-wa.html`; replace the `CONFIG` object
   and restyle with the site DNA tokens. Keep the mechanism; change
   the skin.
3. Wire service cards on the page to pre-select + scroll.
4. Verify with `references/qa-rubric.md`: click every step desktop and
   390px mobile, decode the generated WA link and read the message,
   check the total math, check the missing-step highlight.
5. Report: mode chosen, what was verified, anything invented (must be
   nothing) or left as preference-only (times).

## Champions and anti-examples

- **Arunika (8.5)** — click service from card → barber Bimo → 13.00 →
  name Raka → summary "Premium Cut + Bimo + 13.00, total Rp85.000" →
  WA button. The reference flow.
- **Ruang Gerak (8,5 cenderung, Fase B 15 Des 2026)** — uji 390px
  lulus: submit kosong menandai 4 langkah hilang, klik kartu harga
  preselect, ringkasan + pesan wa.me terdecode benar, tanpa klaim
  slot terkunci. Bukti pertama skill ini sebagai kemasan.
- **Kopi Pagi (9)** — order mode: menu filter, add items, order note
  to WA, photos on every card.
- **Anti-example: early Pangkas Senja** — beautiful hero, booking flow
  ended nowhere: no `wa.me`, no `tel:`, no Maps. Design without the
  exit is a poster, not a landing page.
- **Anti-example: generic form** — name/phone/message fields with a
  green button and no prices, no choices, no summary. That is the
  template look ADES exists to beat.

## Scoring

The operator's overall score is the fitness function; this skill only
guards the floor. A booking section passes when a first-time visitor
on a phone completes it without instructions and the owner receives a
message they can act on in one read. If an A/B test (with vs without
this skill) does not move the operator score or completion, revise or
drop the skill — do not stack more skills on top.
