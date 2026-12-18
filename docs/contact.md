# Contact page description

Address: `/contact`. The navigation and the footer are shared: see [layout.md](layout.md). The page does not add its own. The menu item keeps the name "Contact".

## Visitor and goal

- **Main visitor:** a client who wants to get in touch. Employers are welcome too.
- **Action:** send a message through the form, or write by email or LinkedIn.
- **Language:** English. Texts are used exactly as written here.
- No real client work is stated or implied.

## Widths

375 has no prefix, 768 is `md:`, 1024 is `lg:`, 1440 is `xl:` (the content stays within `max-w-page`). "Columns" means a grid of 12 columns with a 24 px column gap.

## Page order and shared look

1. Intro (`contact-intro`)
2. Channels (`contact-channels`)
3. Form (`contact-form`)

The whole page is one dark block: background `canvas-dark`, text `text-on-dark`, continuing the dark navigation and running into the dark footer. No light strips. 24 px side padding, content inside `max-w-page`, 64 px (`py-section`) plus 32 px inner padding above and below.

Under the intro there is **one** divider: 1 px `line-dark`, full content width, 48 px above and 48 px below it. There are no other lines on the page. Under the line are the channels and the form.

| Width | Channels and form |
| --- | --- |
| 375 | One column: email with its button, 32 px, LinkedIn, 48 px, form. |
| 768 | Email and LinkedIn side by side in one row (64 px between them; they may wrap), 48 px, form at full width. |
| 1024 | Channels in columns 1–6, one under the other (32 px between them). Form in columns 7–12. Tops aligned. |
| 1440 | As at 1024, within `max-w-page`. |

## 1. Intro (id: contact-intro)

**Visitor question:** Is this the place to get in touch?

- Heading (page `h1`, `text-display-l`): **Let’s talk**. The word "talk" is italic (`em`, same weight as the heading) in `accent`.
- Intro (`text-step`):
  > A short message about your project is enough to start.

| Width | Behaviour |
| --- | --- |
| 375 | Heading, 32 px, intro. The intro wraps naturally in two balanced lines. |
| 768, 1024, 1440 | Heading in columns 1–6, intro in columns 7–12. The baseline of the heading is level with the baseline of the intro's **last** line. The intro is two set lines, the second starting with "project is". |

## 2. Channels (id: contact-channels)

**Visitor question:** How else can I reach this designer?

A list. Each channel is a title (`h2`, `text-label`, uppercase, `text-muted-on-dark`), 8 px, and a link (`text-body-l`). Links are underlined, `text-on-dark`, hover `link-hover`, with a visible focus outline (`outline-text-on-dark`, with offset). No dividers. The only button and the only icon in the list is "Copy email". A new channel (for example a CV) is added as one more item; nothing is shown for channels that do not exist yet.

1. **Email.** The address is visible as text; the link is `mailto:`. At its top right, the "Copy email" icon (see below).
2. **LinkedIn.** Link text: **View my profile**. Opens in the same tab. The profile address is provided by the designer.

The email must stay on one line at all four widths for an address of 29 characters (3 of them dots). If a longer line does not fit, it wraps instead of causing horizontal scroll.

### "Copy email" button

Required by the homework. It is an icon without a border: two sheets, 24 px, raised at the top right of the address, like a footnote mark. The area to click is 32 × 40 px. Its name for screen readers is "Copy email". It is drawn only for this place (`app/(site)/contact/EmailChannel.tsx`).

| State | What the visitor sees | What a screen reader hears |
| --- | --- | --- |
| Default | The icon, `text-on-dark` | "Copy email, button" |
| Hover, focus | The icon is `link-hover` on hover; above it, on the right, the small label **Copy email** (`text-small`, `text-muted-on-dark`). Focus: the usual outline, at once | |
| Pressed | The icon gets slightly smaller | |
| Copied | A check mark and the label **Copied** for 2 seconds, then the two sheets again | "Copied" |
| Copying failed | The icon stays. Under the address, 8 px: **Couldn’t copy. Please select the address instead.** (`text-small`, `text-on-dark`). It stays until the next click and wraps within the width of the email item | The same sentence |

Both messages are announced through a live region (`role="status"`) that is always on the page.

### Email address and bot protection

- The address comes from the environment variable `CONTACT_EMAIL`, the same one the form already uses. Nothing new has to be added locally or on Vercel.
- The address is **never written in the repository**: not in code, comments, stories, docs or examples.
- The server must not send the whole address to the browser. It passes it in pieces (no piece or serialized value contains a complete address), and the browser joins them, as `components/FooterEmail.tsx` does. So the page's HTML and data do not contain the address as one string.
- This stops simple bots. It does not hide the address from visitors or from bots that run JavaScript.
- Without JavaScript the address and the button do not appear. Their space keeps its height, so nothing jumps when they appear.
- If `CONTACT_EMAIL` is missing, the whole email item is left out, with its button. No placeholder.
- The value is read when the site is built: after changing it, the site has to be published again.
- Changing `CONTACT_EMAIL` also changes where form messages go. With the test sender, Resend delivers only to the Resend account's own address.
- The form's sending does not change. `components/FooterEmail.tsx` and its placeholder stay as they are.

## 3. Form (id: contact-form)

**Visitor question:** Can I write right here?

The same `ContactForm` component as on the home page, not a copy: same fields, texts, errors, success and failure messages and sending. All texts are in [homepage.md](homepage.md), section 6. The section id stays on the page; the component has none.

"I reply within one business day." appears only once on the page: under the send button, as part of the form. There is no heading above or beside the form.

## Changes on other pages, in the same step

The "Get in touch" button on the About page (`about-cta`) leads to `/contact` instead of `/#contact`. Update [about.md](about.md).

## Approved exceptions to the design rules

Only for the places named here.

| Place | Exception |
| --- | --- |
| `/contact` heading `h1` | `text-display-l` |
| `/contact` intro | `text-step` |
| `/contact` email and LinkedIn links | `text-body-l` |
| The word "talk" in the `/contact` heading and in the home contact heading | italic, colour `accent` |

## Later: home page step (not part of building `/contact`)

Done, after `/contact` was built. Texts are in [homepage.md](homepage.md).

- The home contact section (`id="contact"`) heading changed from "Contact me" to **Let’s talk about your project**. No extra line near the heading.
- `text-display-m` as before, three set lines at all widths: "Let’s talk" / "about your" / "project". "talk" is italic in `accent`.
- Under the form, only on the home page and outside `ContactForm`: "Prefer email or LinkedIn? Visit my Contact page." with "Contact page" linking to `/contact`.
- Everything else in the section stays: layout, position of the heading, form.

## Later: menu step

Done with the menu (see [layout.md](layout.md)). The menu's "Contact" link leads to `/contact`; the "Discuss your project" button still leads to `/#contact`. How page changes work:

- **Without reloading the whole site:** the name, "About me" and "Contact" in the navigation, "About me" and "Contact" in the footer, "View case" in the project cards, "More about me" on the home page, and the "Contact page" link under the home form.
- **With a full reload:** "Projects" and "All projects" from another page, and "Back to projects" on a case page (links to a home page section are plain links), and the buttons that lead to another page: "Discuss your project" from any page except home, and "Get in touch" on `/about`. On the home page, "Projects", "All projects" and "Discuss your project" only scroll.

After a change without a reload, the previous page stays hidden in the code. So the form on `/` and `/contact` has to be checked one after the other: both use the same field ids.
