# Motion: how the site moves

This file describes what moves on the site and why. Decided and built step by step in December 2026 (homework 7, lectures 13–14). How to make new motion in the same way is in the skill `.claude/skills/site-motion/SKILL.md`. The exact numbers live in the code, `app/(site)/motion.ts`.

Tools: GSAP for the first screens and scroll reveals, Tailwind for hover, focus and press states, `<ViewTransition>` (React) for the crossfade between pages. The admin `/keystatic` has no motion.

## General rules

- Each motion has a job: order, link, feedback or attention. Motion without a job is not added.
- One star per screen. The rest stays quiet. Motion in different directions at the same time only when each direction means something. The home hero will later get a 3D animation (after homework 7), so nothing else in the hero moves by itself.
- Same elements move the same way on every page.
- Things that appear on scroll play once per page visit. Scrolling back does not replay them. Opening the page again (for example through the menu) is a new visit, so they play again.
- Only shift (move a short distance), scale, rotate and fade. Never animate height, width, margins or `top`/`left`.
- Appearing uses ease-out (fast start, soft stop). Something already on screen that moves to a new place uses ease-in-out.
- Nothing moves by itself for more than 5 seconds (WCAG 2.2.2).

## Durations

| What | Duration |
| --- | --- |
| One element appearing (first screen or scroll) | 500–800 ms, clearly noticeable; a title line up to 1 s |
| The whole first screen, first element to last | 1.5 s at most |
| Hover, focus, press | 150–300 ms; the focus outline appears at once |
| Crossfade between pages | about 200 ms |

## First screen (every page)

Plays each time the page opens, also after moving between pages through the menu. Nothing flashes before it starts.

- Titles slide in from the left, line by line, 0.2 s apart. They become visible quickly, so the slide itself can be seen (with a long fade, the words only seemed to appear).
  - **Home, the long slide:** about a third of the screen width (35%), 0.9 s each line, visible in the first 0.25 s. Only Home has it: it is the big entrance.
  - **All other pages, the short slide:** 150 px, 1 s each line, visible in the first 0.35 s. The same direction, so the site feels like one, but calm. The long slide felt too fast on About.
- Text and small lines: rise about 18 px and fade in, 0.6 s.
- Pictures: rise about 40 px and fade in, 0.8 s.
- The header (menu) does not animate.

| Page | Order |
| --- | --- |
| Home | Title lines "I design / AI-assisted / interfaces" → paragraphs → bottom bar. The dots in the bottom bar are static |
| About | Title lines "I like to / understand / before I design" → portrait (0.55 s) → intro (0.75 s) |
| Contact | "Let's talk" as one line (the words share a row and would run over each other) → intro |
| Page not found | Heading as one line → text → buttons |
| `/work` | "Projects" → the first card |
| Case page | "Back to projects" fades in → name → subtitle → cover |

## Scroll reveals (below the first screen)

A part appears when its top reaches 88% of the screen height. Parts that arrive together come one after another: lines of a big phrase 0.2 s apart, everything else 0.12 s apart. What is already on the screen when the page opens follows the first screen after 0.4 s.

- Big phrases: the short slide, line by line (150 px, 1 s), as in the titles.
- Small headings, text and list rows: rise about 24 px, 0.6 s, visible in the first 0.4 s.
- Pictures: rise about 40 px and fade in, 0.8 s.
- Divider lines: draw from left to right, 0.8 s.
- The contact form: rises as one block.

| Page | What moves on scroll |
| --- | --- |
| Home | How I work, About me, the contact section. The word "Projects" and its line are static: the 4 dots are the only motion there |
| About | Only "Looking for a designer?" with its text and button. The three reading rows in the middle are static: motion there felt too much |
| Contact | Line, email, LinkedIn, form: right after the first screen, about 1.5 s for the whole page |
| `/work` | Cards only (see below) |
| Case page | Question and Decision, headings, text, list rows, pictures, "Other projects" |

The footer and the header do not animate.

## Projects block on Home

Only two things move here: the dots and the drop. The word "Projects", its line and the whole card (texts, tags, screenshot) are static and visible at once.

- **4 dots next to "Projects"**: half a turn, from 40% size to full size, fade in, 1.1 s. 2 × 2, in the order of the cards: Miri, Daylit, RentFlow, SeMA. The size grows with the title (about 25 px on a large screen, 12 px on a phone; token `size-title-dot`).
- **Question → Decision drop**: a filled dot appears on the Question marker and at once glides down to the Decision marker (0.55 s, soft ease-in-out); the Decision text fades in while the dot is still moving. Readable after about 0.7 s.
- The drop starts when the whole Decision block is on the screen. The rest of the card may still be below the edge.
- Both play once per visit.

Why the card is static: texts and the picture rose up while the drop went down. The upward motion had no meaning and competed with the drop. The screenshots are the work itself, so nobody should wait for them.

## Cards on `/work`

Whole cards rise about 40 px and fade in, 0.8 s, one after another: the first together with the first screen, the others when they come into view. No drop here.

The card in "Other projects" on case pages is static.

## Hover, focus, press (Tailwind)

- **Main buttons**: hover `accent-hover`, press `accent-pressed` with white text, so the button gets darker step by step. The press also shrinks it to 97%. Hover takes 200 ms. The press shows at once and fades back in 200 ms, so a quick click is visible too.
- **Form fields**: on hover the border turns to the usual green, `accent`, 200 ms. The active field (click or Tab) has one 2 px line of the same green on the border, at once, without a gap.
- **Case cards**: on hover the "View case" line gets thicker, 200 ms; on press the screenshot shrinks to 98%. Only cards that lead to a case.
- **Screenshots on the cards** (Home and `/work`): tilt towards the mouse, up to 3.5 degrees, back to flat in 0.5 s. They do not move up: a lift was tried and felt wrong. Only with a mouse.
- **Copy email icon**: green on hover, smaller on press, a check mark for 2 seconds after copying.
- The focus outline always appears at once.
- Older motion, made before homework 7: the ring of `ProjectRail`, the dots of `BackToProjects`, the ring of `BackToTop`.

## Between pages

A simple crossfade, 200 ms: the old page fades out while the new one fades in. No sliding. The whole screen fades as one picture, so no light flash appears between two dark pages. It works on every link, also on links that load the page again ("Projects", "Discuss your project", "Back to projects", "Get in touch"). The browser's Back button does not animate it (React skips it on purpose).

The first screen of the new page waits until the page is visible (about 0.1 s into the crossfade), so the start of the title slide is not lost.

## Reduce motion (`prefers-reduced-motion`)

With "reduce motion" on in the system settings, nothing moves and nothing changes size:

- Removed: every slide and rise, the spin and growing of the 4 dots, the Question → Decision drop, the line drawing, the tilt of the screenshots, the shrinking of pressed buttons and cards, the dots of "Back to projects" moving apart.
- Kept: fades (things fade in where they stand, 0.6 s), soft colour changes on hover, press and focus, the crossfade between pages.
- The rings of `ProjectRail` and `BackToTop` switch to their new place at once, and scrolling from code is instant.

Checked with the Windows 10 switch (Settings → Ease of Access → Display → "Show animations in Windows") on 2026-12-19.

## Speed before and after

PageSpeed Insights, live home page, Mobile tab, the lower block "Diagnose performance issues" (lab test on an emulated Moto G Power).

| | Before (2026-12-16, no new motion) | After (2026-12-19) |
| --- | --- | --- |
| Performance | 92 | 91 |
| LCP (Largest Contentful Paint) | 0.8 s | 0.8 s |
| CLS (Cumulative Layout Shift) | 0 | 0 |
| Accessibility | 96 | 100 |
| Speed Index | 8.0 s | 9.8 s |

What the numbers mean:

- **Performance** is the same: one point is within the normal difference between two runs.
- **LCP** is the same number, but it measures another element. Before, it was the hero word "AI-assisted". Now the title starts hidden, so PageSpeed takes the name in the menu ("Mykhaylovska"), which is visible from the start. The title itself appears later than before: that is the price of the entrance.
- **CLS** stayed 0, because only shift, scale, rotation and opacity are animated.
- **Accessibility** rose, but nothing was fixed. The only contrast problem is the word "Design" in the About me block on the home page, an agreed exception (see CLAUDE.md). That block now waits hidden until someone scrolls to it, so PageSpeed does not see it.
- **Speed Index** was slow before the animations and is a little slower now: PageSpeed sees the first screen filling up step by step. It is not part of homework 7.

## Not on the site

Loading screen, parallax, smooth scrolling, the "stacking deck" of cards, the ring animation over the hero dots, headings word by word, pictures uncovered from top or bottom.
