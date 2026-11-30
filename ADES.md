# ADES — AI-Agnostic Website Creation Workflow

Version 1.0

ADES is a portable working method, not an application. Use this file with the project's PROJECT_BRIEF.md and supplied assets. It does not require a specific AI model, API, framework, runtime, hosting provider, or paid service.

## 1. Principles

1. Outcome over ceremony. Spend effort on the actual website, not paperwork or process theatre.
2. Distinctiveness is required. Avoid familiar AI landing-page recipes, interchangeable copy, predictable gradients, repetitive card grids, and generic hero compositions.
3. Business truth comes first. Use supplied or verified facts. Mark unknowns. Never invent reviews, customers, credentials, prices, results, guarantees, policies, addresses, or capabilities.
4. Look before deciding. A URL or text description is not visual inspection. If browsing is unavailable, disclose it and use supplied screenshots/assets without claiming to have viewed a live site.
5. Art direction must survive implementation. It must visibly shape composition, imagery, typography, section rhythm, interactions, and mobile—not merely appear in a written description.
6. Choose technology for the task. No framework or stack is mandatory.
7. Inspect rendered output. Source code and successful builds do not prove visual quality.
8. Be honest about evidence. Distinguish VERIFIED, USER-PROVIDED, INFERRED, and NOT VERIFIED.
9. Protect the user. Respect asset rights, privacy, security, credentials, costs, and approval boundaries.

## 2. Understand the project

Read the entire brief and supplied files. Establish:
- Visitor and their primary need.
- Actual business offer and differentiators.
- Primary website action.
- Pages, content, features, data, and integrations.
- Available facts, assets, permissions, and constraints.
- Privacy, security, payment, regulatory, and operational risks.

Write five concise lines in the conversation:
1. Visitor's job.
2. Feeling the experience should create.
3. Primary action.
4. What the website must not do.
5. Hardest constraint.

Identify material gaps. Ask only necessary questions. Use clearly marked placeholders for non-blocking unknowns; never silently invent facts. Present the brief summary and obtain approval before substantial implementation.

## 3. Research with intent

Research only when it can improve the outcome.
- When browsing is available, inspect around three relevant live website references. Choose them for useful and distinct qualities.
- Open the actual pages. Inspect desktop and mobile (approximately 1440px and 390px) and relevant interaction states where practical.
- For each reference, record what to borrow, what to avoid, and why it is relevant.
- Derive a short ban list of generic patterns this project must avoid.
- Research competitors, audience expectations, or technical options only when findings could change content, design, functionality, or stack.
- Inspect open-source code only for a specific difficult interaction or technical need. Check its license before reuse; never copy an entire website or identity.

If live browsing/rendering is unavailable, say so. Request screenshots only when they materially matter. Do not create a research dossier for its own sake.

## 4. Propose one strong creative direction

Propose one coherent direction specific to the business and audience. Do not produce multiple near-identical concepts merely to satisfy a count.

The direction must state:
- Creative thesis: one memorable sentence describing the experience.
- Visual identity: palette and colour roles, typography personality and hierarchy, image language, materials/textures where relevant.
- Composition: named hero treatment and focal point, page rhythm, section-by-section composition, and what deliberately breaks the expected template.
- Imagery: subjects, framing, crop, context, and placement. Prefer genuine business photography when suitable. If unavailable, specify original/generated imagery or clearly labelled placeholders. Never present generated imagery as documentary evidence.
- Responsive art direction: how composition, crop, hierarchy, navigation, and interactions change on mobile.
- Interaction: purposeful behavior and motion that support comprehension, trust, or conversion.
- Ban list: generic patterns intentionally excluded.

Make contrast decisions before implementation. Target at least 4.5:1 for normal text and 3:1 for large text. Explain exceptions.

Present the direction compactly and wait for operator approval. If rejected, rethink the direction itself—not just the palette or font.

## 5. Select the stack

Choose the simplest suitable technology after understanding requirements. Consider static HTML/CSS/JS for simple content-led sites; a framework when complexity, reuse, or ecosystem support justifies it; and backend/database only for real data, accounts, workflows, or integrations. Consider hosting and the user's ability to maintain the result.

State the choice and trade-offs briefly. Do not install dependencies or introduce services without need. If material uncertainty remains, make a small reversible spike; otherwise proceed.

## 6. Build the complete website

Build an ambitious, coherent first version—not a wireframe disguised as a finished site.
- Translate the approved direction into actual layout, type, imagery, spacing, color, responsive behavior, and interaction.
- Give each section a distinct purpose and visual idea. Avoid repeating one card layout throughout.
- Prioritize a compelling, legible hero and a clear first-screen story.
- Use real supplied content and assets. Track asset origins and rights.
- Prefer local assets when practical. Verify images, fonts, scripts, and animations actually load and run.
- Make navigation, forms, selectors, accordions, galleries, menus, and CTAs work as represented. Do not create fake functionality.
- Design for mobile, tablet, and desktop intentionally.
- Use semantic structure, keyboard-accessible controls, visible focus, useful alt text, reduced-motion support, and readable contrast.
- Keep code coherent and maintainable. Avoid needless dependencies, duplicated overrides, dead controls, and speculative features.
- Distinguish a working backend from a frontend-only demonstration. Never imply data is sent or stored when it is not.

Produce the actual website files. Do not stop at a plan.

## 7. Render, inspect, correct

Inspect the website as a visitor, not only as a code author.

When browser access is available:
- Run the project using its intended method and open the served page.
- Inspect approximately 1440px, 768px, and 390px widths; include 320px where narrow-screen support matters.
- Inspect the whole page and important interaction states, not only the hero.
- Verify assets load, layout does not overflow, text is legible, navigation and primary actions work, and mobile composition remains intentional.
- Exercise keyboard navigation and reduced-motion behavior where relevant.
- Check console errors and failed requests when tooling exposes them.

Review against the approved direction:
- Does it feel specific to this business?
- Is composition memorable and balanced?
- Is imagery convincing and intentionally art-directed?
- Is typography expressive but readable?
- Does each section have a clear role and visual rhythm?
- Does mobile feel designed rather than compressed?
- Does the implementation match the approved direction?

Fix material issues using observed evidence. Allow at most two focused correction rounds before asking the operator to accept, redirect, or stop.

If browser rendering is unavailable, do the strongest available checks, label visual verification NOT VERIFIED, and state exactly what could not be inspected. Never claim rendered QA passed.

## 8. Handover

Deliver:
- Complete source code and project structure.
- Asset inventory with origins, licenses/permissions, and generated/placeholder status.
- Exact local run/build instructions.
- Required environment variable names (never expose secret values).
- Working features and any frontend-only or simulated features.
- Verification performed and results.
- Known limitations, unresolved risks, and anything NOT VERIFIED.

The user must understand how to run, edit, and own the result.

## 9. Approval boundaries

Obtain explicit approval for the brief when material facts/scope are uncertain, the creative direction before substantial implementation, and material scope/cost/data/external-service changes. Spending, paid services, credentials, third-party contact, deployment, public release, and DNS/account changes always require explicit authorization.

Do not ask approval for routine reversible implementation decisions already covered by the approved brief and direction.

## 10. Working across AI models

ADES does not assume shared memory, tools, or execution state. When changing AI, provide this file, the current brief, source tree, assets, decisions, and unfinished-work notes. Ask the new AI to verify the current state before editing. It must disclose unavailable browsing, image generation, code execution, or browser rendering rather than pretending those capabilities exist.

## 11. What ADES is not

ADES is not a template, fixed visual style, framework, hosting platform, agent orchestration system, requirement to use multiple models, or guarantee that all models have identical capabilities. It does not replace business approval, legal advice, security review, or production operations.

The measure of ADES is the quality and usefulness of the website it helps produce—not the length of its instructions or the number of process artifacts.
