# About page description

Address: `/about`. The navigation and the footer are shared: see [layout.md](layout.md). The page does not add its own.

## Visitor and goal

- **Main visitor:** a client who wants to know who the designer is and how they think. Employers are welcome too.
- **Action:** get in touch.
- **Language:** English. Texts are used exactly as written here.
- The page does not retell the projects. The full name is not repeated in the page text: it is in the navigation.

## Widths

375 has no prefix, 768 is `md:`, 1024 is `lg:`, 1440 is `xl:` (the content stays within `max-w-page`). "Columns" means a grid of 12 columns with a 24 px gap. Every section has 24 px side padding and its content inside `max-w-page`.

## Page order

1. Intro (`about-intro`), dark
2. How I think (`about-thinking`), light
3. Where my perspective comes from (`about-perspective`), light
4. Looking closely (`about-photography`), light
5. Invitation (`about-cta`), dark

## 1. Intro (id: about-intro)

**Visitor question:** Who is this designer?

Background `canvas-dark`, text `text-on-dark`. It continues the dark navigation with no light strip between them. 64 px (`py-section`) above and below, no extra inner padding. The rule that fits the home hero into one screen (`data-home-hero`) is not used here.

- Heading (page `h1`, `text-display-m`), three lines:
  > I like to
  > understand
  > before I design
- Intro (`text-body`), 32 px under the heading:
  > I'm a UI/UX designer who starts with questions and turns what I learn into screens that are useful and enjoyable to use.
- Portrait: a photo of the designer, prepared as a 4:5 file, shown with `next/image` in that proportion, corners `rounded-image`, no shadow. Alt text: `Portrait of Anastasiya Mykhaylovska`.

No dot or marker beside the intro. No other photo on the page.

| Width | Behaviour |
| --- | --- |
| 375 | Heading lines are left-aligned, no steps. Intro wraps naturally, left-aligned. Portrait under the intro (32 px), columns 3–10, centred. |
| 768 | Heading and intro in columns 1–8. Heading in small steps: line 1 starts at column 1, line 2 at column 2, line 3 at column 3. Intro is two set lines, broken after "and turns". The intro lines are left-aligned, and the block is placed so that its longest line ends level with the end of the words "before I design". Portrait on the right, columns 9–12. The bottom of the portrait is level with the bottom of the intro. |
| 1024 | Heading and intro in columns 1–9, with bigger steps: lines start at columns 1, 3 and 5. Intro as at 768. Portrait on the right, columns 10–12. The bottom of the portrait is level with the bottom of the intro. |
| 1440 | As at 1024, within `max-w-page`. |

## 2–4. Light rows

Background `canvas`. The three sections below form one block with 64 px section padding plus 32 px inner padding above and below. A 1 px `line` divider stands between rows, with 48 px above and below it. There is no divider before the first row or after the last.

Each row: a title (`h2`, `text-label`, uppercase) and text (`text-body`, 16 px between paragraphs).

| Width | Behaviour (same for all three rows) |
| --- | --- |
| 375 | One column: title, 16 px, text. |
| 768 | Title in columns 1–4, text in columns 5–12, tops aligned. |
| 1024 | Title in columns 1–4, text in columns 5–10. |
| 1440 | As at 1024, within `max-w-page`. |

## 2. How I think (id: about-thinking)

**Visitor question:** How does this designer think?

Title: How I think

> Before designing, I want to understand how a business works, who its people are and what problem needs solving. I research the context and study the competition to shape a solution that fits. Then I bring my ideas to the screen and keep refining them.

> I enjoy designing interfaces around AI features and making them clear and useful for people.

## 3. Where my perspective comes from (id: about-perspective)

**Visitor question:** What shaped this designer's point of view?

Title: Where my perspective comes from

> I earned a BA in International Relations and Development, where research and critical thinking were part of everyday work. Studying at an international university showed me that what feels normal in one culture may not in another. That's why I consider different points of view before choosing a solution.

## 4. Looking closely (id: about-photography)

**Visitor question:** What does photography bring to the design work?

Title: Looking closely

> I've been taking photos for over ten years, mostly of nature up close. I like experimenting with angles until a shot feels right. Designing is similar: I explore different layouts to find the one that works best.

## 5. Invitation (id: about-cta)

**Visitor question:** What should I do next?

Background `canvas-dark`, text `text-on-dark`. 64 px section padding plus 32 px inner padding above and below; 32 px between the items. The shared footer follows.

- Heading (`h2`, `text-display-m`):
  > Looking for a designer?
- Text (`text-body`):
  > Whether you need a new website or app, or a designer for your team, I'd be glad to hear from you.
- Button: `Button`, primary, size `lg`, for a dark background: **Get in touch**. It leads to `/#contact` (the form on the home page). When the Contact page exists, it leads to `/contact`.

| Width | Behaviour |
| --- | --- |
| 375 | Text is three set lines of similar length: the second starts with "app", the third with "I'd". Button is full width. |
| 768, 1024, 1440 | Text is two set lines, the second starting with "or a designer". Button is as wide as its text, on the left. |
