# QA and agent-test rubric

Score the delivered video only. Total 100.

| Criterion | Points | Pass condition |
|---|---:|---|
| Smoothness | 25 | 60fps motion throughout; no lag, frozen scroll, stutter, or extreme speed-ramp. Interaction state change is readable. |
| Hierarchy and composition | 20 | Six text elements max, four size tiers, centered, dark warm frame, website is the hero, no decoration competing with the site. |
| Information clarity | 20 | In one glance: hook, `Website landing page custom mulai 500rb`, WA number, and link are readable for the whole video. |
| Website presentation | 15 | Desktop full-width, large panel, photos loaded, sections not blank, interaction actually demonstrated. |
| Facts and honesty | 10 | Landing-page scope only, no backend/database implication, concept label when fictional, correct price/WA/link, no invented client/testimonial. |
| Technical output | 10 | 2880×5120, 60fps, H.264, faststart, sensible duration, cover and caption delivered. |

Automatic fail:

- Laggy or visibly stuttering motion.
- Final seconds repeating the opening instead of adding information.
- White/cream frame clashing with a dark website, or all frame text hugging the left.
- Mixed Indonesian/English frame text.
- Wrong price, WA, or link.
- Fictional site presented as a real client.
- Blank section or missing hero photo.
- “Website custom” without “landing page”, implying a broader product than offered.

## Fair agent test

Give each agent the same:

1. Website file or URL and its real facts.
2. Hook constraint and feature to demonstrate.
3. Price, WA, link, and concept/client status.
4. This skill folder.
5. Required deliverables: MP4, cover, caption, ffprobe result, contact sheet.

Do not give one agent extra design direction. The operator scores blind where practical, then compares smoothness first, hierarchy second, information clarity third.
