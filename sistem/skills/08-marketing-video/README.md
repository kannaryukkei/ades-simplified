# ADES Marketing Video skill

Portable skill for producing a smooth ADES landing-page showcase video.

## Contents

- `SKILL.md` — the rules, exact text hierarchy, anti-lag method, and QA gate.
- `templates/frame.html` — 2160×3840 dark centered frame template.
- `scripts/capture-states.mjs` — example deterministic website-state capture; adapt selectors/scroll/interactions per site.
- `scripts/build-video.py` — example 30fps state-based edit with slow zoom and crossfades.
- `references/qa-rubric.md` — scoring rubric and fair agent-test protocol.
- `examples/` — reference frame, cover, and contact sheet.

## Requirements

- Browser automation with Playwright + Chromium.
- Python 3.
- FFmpeg with libx264.
- A sans font with heavy weight; Noto Sans is the reference.

## Prompt to test another agent

```text
Use the attached ades-marketing-video skill to produce a ready-to-post
marketing video from the attached website.

Facts:
- Site name: [name]
- Status: [concept site / real client]
- Hook: [max 3 words]
- Feature to demonstrate: [feature]
- Offer: Website landing page custom mulai 500rb
- WhatsApp: WA 0812-4602-7946
- Link: wa.me/6281246027946
- Scope: landing page only; do not imply backend/database.

Deliver the MP4, cover, bilingual caption, ffprobe result, and contact sheet.
Follow the skill exactly, especially the text hierarchy and anti-lag method.
Do not explain instead of producing the files.
```
