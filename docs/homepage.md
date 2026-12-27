# Home page description (draft)

## Visitor and goal

- **Main visitor:** a client, meaning a business that needs a UI/UX designer for a project or ongoing work. Startups are of interest, but not the only option.
- **Action:** send a message through the form.
- **Language of the site:** English.

## Page order

1. Navigation
2. Hero with a call-to-action button
3. Projects
4. How I work
5. About me
6. Contact form
7. Footer

## 1. Navigation

Shared by all pages: moved to [layout.md](layout.md).

## 2. Hero

**Visitor question:** What does this designer do?

- Headline: I design AI-assisted interfaces
- Line 1: Turning AI features into screens built around the person using them.
- Line 2: Each project is shown from the first question to the final screens, with the reasoning in between.
- Label: UI/UX designer · Human–AI interaction
- Button: Discuss your project, in the top menu from 768; at 375 on the first screen, under the two lines (see [layout.md](layout.md))

The text stays as it is. Only the button is new.

## 3. Projects

**Visitor question:** What has this designer made?

One card for every published case in Keystatic, in the order of the field "Order on the site" (changed 2026-12-27; planned: Miri, Daylit, Portfolio). A draft has no card. Nothing about the cards is written in the code.

A card takes from its case: the name, the subtitle, the top line (Status, format, year), Question, Decision, the tags and the cover with its alt text. The name and the dot colour on the rail come from the case too. The cover gets `rounded-image` and `shadow-screen` only if the file has no transparency, as on `/work`. Without a cover the card has only the text.

The top line of a card has three parts side by side, all on the left, 24 px apart, with no number, dot or other sign between them: the status (Concept or Live), the format and the year, `text-label`, uppercase. The numbers are only on the rail.

Every card leads to its case page: it has the link "View case" under the tags, and the whole card is the link, with the same look, hover and focus as on `/work` (see [work.md](work.md)).

The four dots next to "Projects" and in other places are the site's signature. They keep the four project colours (Miri, Daylit, RentFlow, SeMA) and do not depend on the number of cards. The Portfolio case has the colour of the site itself (`accent`), so it has no dot of its own there.

## 4. How I work

**Visitor question:** How would this designer approach my product?

Heading: How I work

Intro:
> Every project is different, but these four steps guide my work.

Each step is exactly three set lines, shown here with " / ".

1. **Understand**
   > I learn how the business / works, who its people are / and what needs solving.
2. **Research**
   > I study context, competitors / and visual references to shape / a solution for your business.
3. **Test the idea**
   > I question each idea first: / does it solve the problem, / or does it only look good?
4. **Design and refine**
   > I turn the idea into screens / and keep refining them until / they're useful and enjoyable.

Look: dark background, the intro as a staircase from 768. Step names are small (`text-body-l`), each in its project colour.

| Width | Steps |
| --- | --- |
| 375 | One column. |
| 768 | Two columns, as wide as their text, with equal space on the left, between them and on the right. |
| 1024, 1440 | One row, columns as wide as their text with equal gaps: the first starts where "Every" starts, the last ends where "work." ends. |

## 5. About me

**Visitor question:** Who is this person?

Heading: About me (section id: `about`)

Large statement, three set lines:
> Design / starts with / understanding.

Two paragraphs:
> I'm a UI/UX designer with a background in / International Relations and Development.

From 768 the second line of this paragraph starts with "International".

> My studies taught me to see different sides of a question, and more than ten years of photography trained my eye for detail and composition.

Link: **More about me**, to `/about`.

Look: light background, no dots. The label and the statement on the left, the paragraphs and the link on the right. At 768 the label starts higher than the texts, which begin level with the word "Design" (48 px lower). From 1024 the bottoms of the two sides are aligned. The statement is `text-display-m` below 1024 and `text-display-l` from 1024. Only the word "Design" is in `accent` (approved although its contrast on the light background is low, about 2 : 1). The link is uppercase `text-label`, underlined, dark; on hover the underline is thicker and in `accent`.

| Width | Columns (of 12) |
| --- | --- |
| 375 | One column: statement, 32 px, texts. |
| 768 | Statement in columns 1–6, texts in 7–12. |
| 1024, 1440 | Statement in columns 1–7, texts in 9–12. |

## 6. Contact form

**Visitor question:** How do I get in touch?

- Section id: `contact`
- Heading, three set lines at all widths: Let’s talk / about your / project. The word "talk" is italic in `accent`.
- Fields: Name, Email, Message
- Under the message field: Up to 1,000 characters
- Button: Send message (while sending: Sending…)
- Under the button: I reply within one business day.
- Under the form, only on the home page (not part of the form component): Prefer email or LinkedIn? Visit my Contact page. Only "Contact page" is a link, to `/contact` (underlined, hover `link-hover`, visible focus outline).
- Error summary above the form: Check these fields:
- Errors:
  - Enter your name
  - Enter your email
  - Enter your email like this: name@example.com
  - Enter your message
  - Keep your message to 1,000 characters or less
- Success: Thanks for reaching out. You'll hear from me within one business day.
- Sending fails: Your message was not sent. Try again or email me at [email].

## 7. Footer

Shared by all pages: moved to [layout.md](layout.md).
