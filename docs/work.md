# Work: list of cases and case page

Design approved 2026-12-14. 375 has no prefix, 768 is `md:`, 1024 is `lg:`, 1440 is `xl:` (the content stays within `max-w-page`). Side padding is 24 px. The menu and the footer: [layout.md](layout.md).

Both pages take everything from Keystatic (`content/work/<slug>/index.mdoc`). The interface texts are in English: Projects, View case, Back to projects, Question, Decision, Other projects, Concept, Live.

## Data

- Only published cases. A draft (`draft: true`) is never shown: not in the list, not in "Other projects", not among the prepared addresses, and its own address shows "not found". All of this is decided in one place, `app/(site)/work/cases.ts`. The only exception is the preview (see below), which only the signed-in editor can open.
- Order: the field "Order on the site".
- The home page shows one card for every published case, in the same order (see [homepage.md](homepage.md)). The fields "Role" and "Short description" are not on the home page cards.
- The field "Status" gives the first word above the name: Concept (the default) or Live, for a real published website or app.
- The line above the name is Status, format, year, as on the home page cards: only a 24 px gap (`gap-6`) between them, no dots. Empty parts are left out.
- The field "Project color": four project colours, and "Portfolio" for the case about this website. It uses the site's own `accent` (approved 2026-12-27 only for this case).
- An empty field disappears together with its line, dot or block.
- Pictures keep their own proportions: width and height are read from the file. A picture whose file is missing is not shown.
- Pictures get rounded corners (`rounded-image`) and a shadow (`shadow-screen`) only if the file has no transparency. A picture with transparent pixels (for example the Miri phones, whose corners and shadow are drawn in the file) is shown without them, so no rectangle appears around it. This applies to the cards on `/work` and on the home page, the cover at the top of the case, the pictures in the case text and "Other projects". It is read from the file together with the size, nothing to set in the admin.
- The text and the pictures of the case go in the same order as in the admin.
- A paragraph in the case text that holds only pictures becomes just those pictures, so they take the whole column. This works even if the pictures are wrapped in bold, italic or strikethrough in the admin (`**![alt](src)**`); the wrapping is dropped. A paragraph with any text stays a paragraph. Decided in `app/(site)/work/cases.ts`, the case files are not changed.

## Titles and link previews

`og:title` is the same as the page title, `og:description` the same as the description.

| Page | Title | Description | Share image |
| --- | --- | --- | --- |
| `/work` | Projects by Anastasiya Mykhaylovska | The site description | The shared one, `public/og-default.jpg` |
| `/work/[slug]` | "Name: Subtitle", or only the name if there is no subtitle | The field "Short description"; if empty, the site description | The field "Share image (OG)"; if empty, the shared one |

A draft and an unknown address have the title, description and image of the home page. The other pages: [layout.md](layout.md).

## `/work`

No link on the site leads to this page for now: "Projects" in the menu, "All projects" in the footer and "Back to projects" all lead to the section on the home page (`/#projects`). The page opens by its address.

A dark strip under the menu (32 px, so that the menu button does not hang over the light background), then the heading "Projects" (`h1`, `text-display-l`) with a `line` under it, as on the home page. No rail and no numbers.

Each case is a card filled with its project colour.

| Width | Card |
| --- | --- |
| 375, 768 | One column: Status, format, year, name, subtitle, role, short description, Question, Decision, cover, tags, "View case". |
| 1024, 1440 | Two columns: text and cover. The side of the cover alternates. Without a cover, one column. |

The whole card is one link, "View case". Hover: its line gets thicker. Focus: a 2 px `text` outline around the card, 4 px offset.

## `/work/[slug]`

These pages have no site navigation; the footer stays. The "not found" page (drafts and unknown addresses) keeps the navigation.

1. **Top.** It starts at the very top of the window. Two halves: the dark one with the "Back to projects" button (see below), the name (`h1`, `text-display-l`) and the subtitle (`text-step`, moved to the right); the other in the project colour with the cover. Format, status, year, tags and role are not shown here, only on the cards.

   | Width | Top |
   | --- | --- |
   | 375, 768 | The halves stand one under the other, as tall as their content. Without a cover there is no coloured half. |
   | 1024, 1440 | The halves stand side by side and reach the window edges. The top is at least as tall as the window (`min-h-svh`) and grows if the content is taller. The name with the subtitle is in the middle of the height; its left edge is level with the text below. The cover is in the centre of the coloured half, both ways, so on wide screens it grows with the window. Without a cover the coloured half stays. |

   **"Back to projects"** (component `BackToProjects`, a link to `/#projects`) stands 24 px from the top and left edges of the window at all widths, so on wide screens it is further left than the text. The name starts about 40 px under it or lower. A pill with a thin `text-on-dark` border at 35% and no fill; four dots in the project colours (Miri, Studio, RentFlow, SeMA), then the words. On hover and keyboard focus the fill and border become `canvas` and the text `text` (450 ms), and the dots move apart from 8 to 12 px (500 ms), so the words shift a little to the right. Focus adds a light outline. With reduced motion there are no transitions.
2. **Question and Decision**, a little larger than the main text (`text-body-l`, 18–20 px): one under the other at all widths, 40 px apart, as wide as the paragraphs of the case text. From 1024 they stand in the same column as the case text.
3. **Case text**, one column. From 1024 it is 8 of 12 grid columns, in the middle. Pictures may take the whole column, paragraphs are narrower. Heading 2 is `text-step`, Heading 3 is `text-body-l`. A quote (the Quote button in the admin, `>` in the file) is always a prompt: a 1 px `text` line on the left, 24 px of space, and the label "Prompt" (`text-label`, uppercase, `text-muted`) 12 px above the text. The label is in the code, so do not use quotes for anything else (approved 2026-12-27).
4. **Other projects**: all other published cases as cards with the colour, status, format, year, name, subtitle, cover and "View case". One column, from 768 two in a row. Without other cases there is no such block.

No other animations.

## Preview of drafts

Approved 2026-12-16. In the Keystatic admin each case has a "Preview" button (the icon next to "Save"). It opens the case on the site in preview mode, drafts included.

- **Who sees it.** Only the person signed in to the admin. On the live site the preview checks, on every request, the cookie `keystatic-gh-access-token` that Keystatic sets after signing in through GitHub, and asks GitHub whether that sign-in may write to the repository. No separate GitHub token. Without a verified sign-in the site shows only published cases, as to any visitor. In local mode (`npm run dev`) there is no sign-in, so the preview opens without it.
- **What it shows.** All cases, drafts too, everywhere on the site: home cards, `/work`, case pages, "Other projects", the header's list of case addresses. The order, picture sizes and transparency work as usual.
- **Fresh data.** On the live site the preview reads the cases straight from GitHub (`main`), so a change saved in the admin is visible before the new deploy finishes. Pictures that are not in the deploy yet come from GitHub through `/api/preview/image/…`. That path answers only in preview with a verified sign-in; for anyone else it answers "Not found" (404). If GitHub does not answer within 10 seconds, the case or picture is skipped.
- **Speed.** In preview nothing is cached, so pages open more slowly (a few seconds), especially with large pictures.
- **Sign-in expiry.** Keystatic's sign-in lasts about 8 hours. After that the preview shows only published cases and the banner disappears; open the admin again to sign in.

### Preview banner

Not part of the main design; made only from existing tokens and the `Button` component. It is shown on every page of the site, only in preview.

- A dark strip (`canvas-dark`) with a `line-dark` line on top, pinned to the bottom of the window while scrolling. At the end of the page it stands under the footer and covers nothing.
- Inside, within `max-w-page` with 24 px side padding: "PREVIEW" (`text-label`, uppercase, `text-muted-on-dark`) and under it "Drafts and unpublished changes are visible only to you." (`text-body`, `text-on-dark`); on the right the button "Exit preview" (`Button`, `secondary`, `md`, dark background).
- 375: the text, then the button under it, on the left. From 768: the text on the left, the button on the right, in one row.
- "Exit preview" turns the preview off and keeps the same address, now as an ordinary visitor: a draft shows "not found" at once.

## Approved exceptions to the design rules

Only for the places named here.

| Place | Exception |
| --- | --- |
| Case name, `h1` at the top of `/work/[slug]` | `text-display-l` |
| Subtitle at the top of `/work/[slug]` | `text-step` |
| `/work/[slug]`: Heading 2 in the case text, the heading "Other projects" | `text-step` |
| `/work/[slug]`: Question and Decision texts, Heading 3 in the case text | `text-body-l` |
| The dots in "Back to projects" | the `ease-ring` curve |
| "View case" in the cards and links inside the case text | underlined, the line is thicker on hover |
| The preview banner (`app/(site)/PreviewBanner.tsx`) | an element outside the main design, only in preview mode |

## Later

- The "not found" page is the standard Next.js one, without its own design.
