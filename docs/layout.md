# Shared by all pages

The footer is on every page. The navigation is on every page except the pages of published cases (`/work/[slug]`), which have their own "Back to projects" button (the component `BackToProjects`), see [work.md](work.md). The "not found" page has both. `app/(site)/layout.tsx` includes them, and for unknown addresses `app/global-not-found.tsx`.

Design approved 2026-12-05. 375 has no prefix, 768 is `md:`, 1024 is `lg:`, 1440 is `xl:` (the content stays within `max-w-page`). Side padding is 24 px. Both blocks are dark: background `canvas-dark`.

## Titles and link previews

The title (`title`) and `og:title` are always the same.

| Page | Title |
| --- | --- |
| `/` | Anastasiya Mykhaylovska |
| `/about` | About Anastasiya Mykhaylovska |
| `/contact` | Contact Anastasiya Mykhaylovska |
| `/work`, `/work/[slug]` | see [work.md](work.md) |

- **Description** of all pages except the cases: "I design AI-assisted interfaces. Portfolio of Anastasiya Mykhaylovska."
- **Shared share image:** `public/og-default.jpg`, 1200 × 630, approved 2026-12-14. `canvas-dark` background, "I design AI-assisted interfaces" in steps as in the hero, with the same thin italic, then four dots in the project colours (Miri, Studio, RentFlow, SeMA) and the name in normal case. It is a ready file: if the hero text, the project colours or their order change, it has to be made again.

## Page not found (404)

Approved 2026-12-27 (layout 1 of three). One look for every unknown address and for drafts.

- Heading (`h1`, `text-display-l`): This page doesn’t exist
- Text (`text-step`): The link may be out of date, or the address may contain a typo.
- Buttons: View projects (primary, `/#projects`), Home page (secondary, `/`)
- Browser tab: "Page not found". For an address under `/work/` the tab keeps the site title.

One dark page with the navigation and the footer, at least as tall as the window, with the footer at the bottom. From 768 two halves, as on Contact: the heading on the left, the text and buttons on the right, with the buttons level with the last line of the heading. Below 768 one column. It enters like the Contact intro: heading, text, buttons.

The content is in `app/(site)/NotFoundSection.tsx`. `app/global-not-found.tsx` shows it for addresses the site does not have (an experimental Next.js option, needed because the project has two root layouts), `app/(site)/not-found.tsx` for drafts and unknown cases.

## Navigation (id: nav)

**Visitor question:** Where can I go on this page?

### Content

- **Name:** Anastasiya Mykhaylovska, on two lines at all widths, `text-label`, uppercase. It is a link to `/`. The browser tab title uses the same full name.
- **Links:** Projects (`/#projects`) · About me (`/about`) · Contact (`/contact`)
- **Button:** Discuss your project (`Button`, primary, for a dark background), leads to the contact form on the home page, `/#contact`, from every page.
- **Menu button:** a three-line icon, a cross while the menu is open. No visible word; its name for screen readers is "Menu". Below 1024 only.

The navigation is not sticky.

### Widths

| Width | Top of the page | "Discuss your project" |
| --- | --- | --- |
| 375 | Name on the left, menu button on the right, centred on one middle line. | Not in the navigation and not in the menu. On the home page only, it is lower on the first screen (see below). |
| 768 | Name on the left; button and menu button on the right. All on one line, centred on one middle line. 24 px between the button and the menu button. | In the top line, size `md`. |
| 1024 | One row: name on the left; the three links and the button on the right, level with the first line of the name ("Anastasiya"). No menu button. Each link's tap area is at least 24 px high (4 px around the text, taking no extra room). | At the right end of the row, size `md`. |
| 1440 | As at 1024, within `max-w-page`. | As at 1024. |

**Home page at 375:** the button stands on the first screen under the two hero paragraphs, above the bottom strip: full width, size `lg`, 32 px under the second paragraph. Hidden from 768. Other pages have no such button at 375 (the About page ends with "Get in touch", the Contact page has the form).

On the home page, the navigation and the hero together fill one screen. On a very low screen the first screen may be taller than the window; nothing is squeezed or cut.

### Menu button

The icon is 24 px, `text-on-dark`. The tap area is 48 × 48 px (12 px around the icon). The icon's right edge stays level with the right edge of the content. The icon is decorative (`aria-hidden`).

### Open menu (375 and 768)

A dark drop-down under the top line. It lies over the page and does not push it down. It is as wide as the window.

- Background `canvas-dark`, text `text-on-dark`, a 1 px `line-dark` line along its bottom edge. No shadow, no animation, the page behind is not dimmed.
- It starts 16 px under the top line. 24 px side padding, 16 px under the last link.
- Three links, one under the other, left-aligned with the name: Projects, About me, Contact. `text-label`, uppercase. A 1 px `line-dark` line above each.
- Each link's tap area is the full width and at least 44 px high (12 px above and below the text).
- No button inside.

| State | Menu button | List |
| --- | --- | --- |
| Closed | Three lines, `aria-expanded="false"` | Completely hidden: not visible, not reachable with Tab. It stays in the page's code. |
| Open | Cross, `aria-expanded="true"` | Visible over the page. |

Behaviour (disclosure pattern): the button opens and closes the menu (click, Enter, Space) and has `aria-controls` pointing at the list. Tab and Shift+Tab move through the links. Escape closes the menu and returns focus to the button. The menu also closes when the address changes and after pressing any link, including the current page's link and Projects. No `role="menu"`.

### Current page

The link of the current page has a 2 px `accent` line under the word, 8 px offset, and `aria-current="page"`. The words do not move.

| Page | Marked |
| --- | --- |
| `/` | Nothing. The name is never underlined |
| `/work` | Nothing |
| `/about` | About me |
| `/contact` | Contact |

Projects is a section of the home page and is never marked. The same mark is used in the row and in the drop-down. The button is never marked.

### Hover and focus

| Element | Hover | Focus (keyboard) |
| --- | --- | --- |
| Name and links, also the current one | Text `link-hover`; the current line stays | 2 px outline `text-on-dark`, 4 px offset |
| Menu button | Icon `link-hover` | 2 px outline `text-on-dark`, with offset |
| "Discuss your project" | As the `Button` component | As the `Button` component |

Tab order follows what is seen at each width.

## Footer (id: footer)

**Visitor question:** Is there another way to reach this designer?

### Content

- Name: Anastasiya Mykhaylovska, on one line, `text-label`, uppercase, `text-muted-on-dark`. Not a link.
- Links: All projects (`/#projects`) · About me (`/about`) · Contact (`/contact`), looking like the menu links. They have no current-page line.
- The "Back to top" button, unchanged.

No email address for now; it may come back later. The links are in a `nav` named "Footer" for screen readers.

### Widths

A 1 px `line-dark` divider, as wide as the content, is at the top of the footer, with 16 px under it. 24 px under the footer's content.

| Width | Layout |
| --- | --- |
| 375, 768 | First row: the three links one under the other on the left (8 px above and below each text, 8 px between them), "Back to top" on the right, centred on one middle line. Then 16 px, a second 1 px `line-dark` divider, 16 px, and the name on one line, left-aligned. |
| 1024 | One row, centred on one middle line: name on the left; on the right the three links (32 px between them), 48 px, "Back to top". No second divider. |
| 1440 | As at 1024, within `max-w-page`. |

### Hover and focus

Links: hover `link-hover`; focus 2 px outline `text-on-dark`, 4 px offset. Each link is at least 24 px high as a tap area. "Back to top" keeps its own states.

## Approved for building the menu and footer

Only for the places named here. No new tokens, colours, text sizes or design system components.

| Place | Allowed |
| --- | --- |
| Current page link in the navigation | 2 px `accent` underline |
| Menu button | A small icon drawn inside the navigation file in `app/(site)/`; no component, no Storybook story |
| Navigation and footer | `NavLink` may be used in the footer, in the drop-down and for the name, and may get the props this needs; its story and docs are updated |
| Home page first screen at 375 | A second "Discuss your project" `Button` in the page, hidden from 768 |
