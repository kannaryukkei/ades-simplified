---
name: ades-marketing-video
description: Produce a smooth vertical Ultra HD marketing video for an ADES custom landing-page website, with a minimal dark centered frame, clear Indonesian offer text, deterministic website-state capture, and verified output. Use when asked to make, revise, or test an ADES showcase/TikTok/Reels video from a website.
---

# ADES Marketing Video

Produce one ready-to-post video. The website is the hero; the frame is only a quiet gallery border. Do not turn the frame into a second poster.

## Non-negotiable facts

- Product wording: **Website landing page custom**. Do not say only “website custom”: ADES does not yet provide backend/database in this offer.
- Current entry price: **mulai 500rb**, unless the user supplies a newer price.
- WhatsApp shown in frame: **WA 0812-4602-7946**
- Link shown in frame: **wa.me/6281246027946**
- Fictional/concept sites must be labelled as concept, never presented as a real client.
- Never invent clients, testimonials, results, backend/database capability, or a dollar price.

## Output spec

- Master canvas: **2880×5120**, **60fps**, H.264 MP4, faststart.
- **Always also deliver an upload version: 1080×1920, 60fps, H.264 High profile level 4.2, yuv420p limited range, faststart.** The 2880×5120 master exceeds many phones' H.264 decoder limits (level 6.0, dimension >4096) and may not play on the user's phone at all; file-size compression alone does not fix that. The 1080p60 version is the one the user uploads.
- Duration: normally **20–26 seconds** when desktop and mobile both get a full pass.
- Silent AAC track is acceptable so the user can add a trending sound in TikTok.
- Website panel: **2880×2880** at `y=773` (frame geometry below is authored at 2160×3840 and scaled ×4/3), desktop layout shown full-width. Do not crop the website into a phone frame.
- Frame background: warm dark brown gradient, approximately `#2b1d13 → #1d130d → #150e09`. Never use a white/cream high-contrast frame for a dark website.
- All frame text is centered. Never hug the left edge.
- Frame language: Indonesian only. Caption may be bilingual. If targeting global viewers, make a separate full-English version; do not mix two languages in one frame.

## Exact text hierarchy

Only six text elements. Four perceived size tiers. Do not add subtitles, pills, badges, trust lines, progress bars, decorative suns/grids/grain, or numbered feature labels.

| Element | Size at 2160×3840 | Weight | Y | Color |
|---|---:|---:|---:|---|
| Meta: `ADES. · {SITE} — SITUS KONSEP` | 36px | 700, letter-spacing .24em | 92 | muted cream `#b8a58e` |
| Hook, max 3 words | 156px | 900 | 190 | cream `#f3e7d3`, one accent word orange |
| Feature label, one short sentence | 44px | 700 | 438 | orange `#e06a24` |
| Offer: `Website landing page custom mulai 500rb` | 80px | 900 | 2910 | cream, `500rb` orange |
| `WA 0812-4602-7946` | 84px | 900 | 3050 | cream |
| `wa.me/6281246027946` | 40px | 600 | 3170 | muted cream |

Rules:

- Keep text width ≤1700px and centered, clear of TikTok side buttons.
- Bottom information must end by about `y=3230`, above the caption zone.
- Hook names the visible interaction or moment, e.g. `Jamnya live.`
- Feature labels are plain sentences without numbers, e.g. `Geser jamnya, cahayanya berubah`.
- Offer, price, WA, and link stay visible for the whole video.

Use `templates/frame.html`; replace only the placeholders. Keep the geometry and sizes unless the user explicitly changes the spec.

## Smooth-motion method — anti-lag

Do **not** rely on a heavy live screen recording, and never hide lag with an extreme speed-ramp. Lag is a fatal defect.

1. Capture deterministic website states as stills:
   - Desktop viewport, normally `1600×1600`.
   - Embed or preload photos so no section is blank.
   - Force reveal-on-scroll elements visible before capture.
   - For an interactive control, capture 17–25 evenly eased states across its range.
   - Capture each section and each meaningful interaction state separately.
   - Capture one native-resolution full-page image (viewport ×1.8 = 2880 wide) for scroll pans.
   - Adapt `scripts/capture-states.mjs`; edit its `CONFIG` for the site. Do not assume another site's selectors or scroll positions.
2. Edit states into motion at 60fps:
   - Scroll: pan a square crop window over the full-page capture with an easeInOutQuad expression — true 60fps scroll motion, no screen-record lag.
   - Interaction sequence: motion-interpolate captured states to 60fps (interpolate at ≤2160 wide to bound memory, then upscale).
   - Pause briefly on each section; swap in the interaction-result state during its pause.
   - Mobile gets an equal full pass, not a fleeting glimpse: same hero interaction, scroll through sections, menu/feature interaction, and location hold as desktop. Never repeat the opening as filler.
   - Render segments sequentially, then concat and composite the frame; one giant filter graph OOMs at 2880×5120.
3. Composite the transparent frame overlay and centered feature labels last.

Typical timeline: desktop pass ~12s (hero hold → interaction → scroll pans with section holds → menu interaction → location hold), then an equal mobile pass ~12s with the same beats. Trim to the site; do not pad.

## Caption

Write a ready-to-paste bilingual caption unless the user asks otherwise. It must include:

- One-line hook in Indonesian and English.
- Concept/fictional label when applicable.
- `Website landing page custom mulai 500rb` / `Custom landing-page website from IDR 500K`.
- Scope honesty: landing page; do not imply backend/database.
- WhatsApp number and `wa.me/6281246027946`.
- Mixed local/global hashtags.

## Verification — required before delivery

Inspect actual frames, not only encode logs:

1. `ffprobe` confirms 2880×5120, 60fps, expected duration.
2. Contact sheet at 2-second intervals: no blank section, no missing photo, no wrong state.
3. First, middle, and last frames: hook, offer, price, WA, and link readable; text centered; no overlap with panel.
4. Feature labels match the scene and contain no numbering.
5. Motion check: no frozen scroll, no jump from speed-ramping, no duplicated stutter segment.
6. Facts check: product wording, 500rb, WA, link, concept label.
7. Deliver upload video (1080p60) + master + cover + caption together. State duration/resolution plainly. Do not claim the user posted it.

## Scoring another agent

Use `references/qa-rubric.md`. Give every agent the same website, facts, hook constraint, and output spec. Score the delivered video, not the agent's explanation.

## Lessons learned (hard-won, do not relearn)

1. **Bilingual frame = clutter.** Two languages in the frame double the text and destroy hierarchy. Frame Indonesian only; caption bilingual; separate full-English version for global targeting.
2. **Typography tiers multiply silently.** Ten text elements at seven sizes read as a staircase. Cap at six elements / four size tiers; merge label+price into one offer sentence; move trust lines to the caption.
3. **White frame on a dark site clashes; left-hugging text looks broken.** Warm dark frame that merges with the site, everything centered.
4. **Lag is fatal and usually structural.** Heavy live screen-record + extreme speed-ramp = stutter. Also: an interaction shown as ~14 state-changes/sec still feels laggy at 30fps. Fix with deterministic states, motion interpolation to 60fps, and full-page crop pans for scroll.
5. **Resolution without compatibility is useless.** A 2880×5120 H.264 level 6.0 master would not play on the user's phone via WhatsApp, Drive, or after file-size compression. Always deliver the 1080×1920 60fps High@4.2 upload version as the primary file; master is archive only.
6. **Mobile is not a garnish.** A 3-second mobile glimpse at the end reads as an afterthought. Mobile gets an equal full pass: same interaction, scroll, and section beats as desktop.
7. **No filler endings.** Repeating the opening for the last seconds wastes the highest-retention slot. Every segment must add information.
8. **Render in segments.** One giant filter graph at 2880×5120 OOMs. Render panel segments sequentially (ultrafast, bounded threads), concat, then composite frame/labels, then downscale to upload version.
9. **Keep work assets in persistent storage**, not /tmp — a VM restart wipes /tmp mid-render.
10. **Verify on the phone spec, not just ffprobe.** Check profile/level/pixel format, not only resolution/fps.
11. **Lazy-loaded photos are blank in a naive full-page capture.** Scroll step-by-step through the whole page first (trigger lazy load + reveals), then capture full-page. Verify gallery sections visually — blank cards passed every automated check.
12. **Segment order must follow page order.** If the booking section sits after the gallery, the booking interaction segment comes after the gallery pan — never jump to the form and then pan back to it.
13. **Tempo: sections must dwell, not flash.** ~1.5s beats with slide transitions and internal pan read as flashing/glitching (up-down jitter). Each section holds 2.6-2.8s static, gentle 0.35s crossfade only, no slide, no internal pan/zoom.
14. **Interaction must be visible, not implied.** State changes alone read as "no interaction". Show a cursor + highlight ring on the element being clicked, stage each click as its own beat (service -> barber -> time -> filled summary), and fill name/date so the summary visibly completes.
15. **Full-page pan is not scroll.** Reveal-on-scroll and pinned sections never trigger in a crop pan; content goes missing and pinned heroes look broken. Capture per-section viewport states after real scrolling and waiting for reveals.
16. **No crossfade between sections — slow real scroll.** Crossfade stills read as slideshow. Record the real page (Playwright recordVideo) with eased smooth-scroll between sections (2.2-2.6s per scroll), visible cursor moving to each control, real clicks, real typing. Interpolate 25fps recording to 60fps with minterpolate. A ~60s total is acceptable when the showcase is genuinely filled; do not compress tempo to hit 25s.
17. **Mobile controls below the fold:** scroll the control into view first, then move cursor and click; clicking offscreen coordinates silently does nothing.
18. **Scroll slower than feels necessary.** 2.2-2.6s eased scrolls still read fast; use 3.4-4s per section scroll. Slower scroll also hides recording stutter: at 25fps capture, fast scroll = large per-frame displacement = visible judder that minterpolate cannot fully repair. Prefer mi_mode=blend for scroll footage.
19. **Never minterpolate at 2880.** Motion interpolation at master resolution took >1h for one panel. Build the upload version directly at 1080x1920 (panel 1080x1080) and interpolate there; master is optional archive, rendered only if asked.
20. **Stutter diagnosis:** 25fps screen recording + heavy page (pin/reveal animations) is the ceiling. Mitigations in order: slower scroll, blend interpolation, fewer simultaneous animations. Do not promise native-60 capture from recordVideo.
21. **Desktop pass lags more than mobile — pixel count, not tempo.** Desktop records at 1600×1600 (2.56M px/frame) vs mobile 390×844 (0.33M), ~7.8× the paint area, on a CPU-rendered headless browser; big photos, clip-paths, and filter transitions drop frames unevenly at 25fps capture, and blend interpolation cannot repair dropped frames. Mobile looks smooth because it is small. Fixes in order: (a) record desktop at final panel size 1080×1080, not 1600 — same full-width composition, ~54% fewer pixels; verify typography still reads. (b) For guaranteed smoothness, deterministic frame-stepped capture: screenshot at fixed scroll positions at 60fps offline and assemble — no real-time frame drops possible, slower to render. (c) Cut paint cost during recording: pause breathe/filter animations, serve panel-sized images. (d) Match desktop scroll duration to mobile so per-frame displacement is equal. (Ruang Gerak verdict 15 Dec 2026: "mantap banget", desktop visibly laggier than mobile.)
