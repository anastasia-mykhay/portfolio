# Portfolio website plan (draft)

Anastasiya M. · UI/UX designer, Human–AI interaction · job-seeking portfolio

## 1.Positioning

I design AI-assisted interfaces, turning AI features into screens built around the person using them.

This started as an academic portfolio. I decided to follow my course and make a job-seeking portfolio instead.

Audience: mainly a client, meaning a business that needs a UI/UX designer for a project or ongoing work. Startups are of interest, but not the only option. Employers are welcome too. The site's job is to show my work, say how I work and who I am, and lead the visitor to get in touch.

## 2.Pages

| Page | Address | Purpose | Description |
| --- | --- | --- | --- |
| Home | `/` | Shows what I design and my four projects, and invites a client to send a message. | [homepage.md](homepage.md) |
| About | `/about` | Shows who I am and how I think, and invites the visitor to get in touch. | [about.md](about.md) |
| Contact | `/contact` | Lets the visitor write through the form, by email or on LinkedIn. | [contact.md](contact.md) |
| Projects | `/work` | Lists the published cases from Keystatic. | [work.md](work.md) |
| Case pages, one per project (SeMA is published; Miri, RentFlow and Studio: **later**) | `/work/[slug]` | Show each case from the first question to the final screens, with the reasoning in between. | [work.md](work.md) |

The menu and the footer are shared by all pages: [layout.md](layout.md).

**Where things live.** Site pages are in `app/(site)/` (the folder name in brackets is not part of the address). Case content is edited in the Keystatic admin at `/keystatic` (local mode for now, GitHub later): config in `keystatic.config.ts`, each case in its own folder, `content/work/<slug>/index.mdoc`, the case images in `public/images/work/<slug>/`. Other site images stay in `assets/`.

- **Menu:** my name (leads to `/`), Projects (`/#projects`), About me (`/about`), Contact (`/contact`) and the button "Discuss your project" (leads to the form on the home page). Below 1024 px the links are behind a menu button. Below 768 px the "Discuss your project" button is only on the first screen of the home page. Case pages have no menu, only "Back to projects".
- **Footer:** my name, links to All projects (`/#projects`), About me and Contact, and "Back to top". No email address for now.

## 3.Home page blocks

The menu is above these blocks and the footer is below them. Full texts: [homepage.md](homepage.md).

1. ### Hero

   The headline "I design AI-assisted interfaces", two short lines below it, the button "Discuss your project" (in the menu from 768 px, on the first screen below that), and "UI/UX designer · Human–AI interaction" with four dots in the project colors. **What it says:** what I design and that AI is the focus.
2. ### Projects

   Four case blocks in a fixed order, with a rail to jump between them (on the left from 1024 px, in a row at the top below that). Each block has a number, format, status and year, the name, a Question and a Decision, topic tags and a screenshot. A block with a published case is a link to its case page ("View case"). The screenshot size follows the project's format: a tall mobile screen, a wide dashboard, a full web page. **What it says:** the first three cases build the AI anchor, and the fourth shows UX audit and redesign skills.
   - **01 Miri, AI concierge.** Mobile app · Concept · 2026. Solo, self-initiated. How should the concierge get to know a guest who doesn't want to be asked questions?
   - **02 RentFlow, property management platform.** Web app · Concept · 2026. Team project, so the case page (later) will say who did what. How should AI speak to an owner, a tenant and a manager about the same property?
   - **03 Studio, AI concept boards.** Web app · In progress · 2026. Solo, self-initiated. It has a placeholder for now and will be finished by the time the site is final. How can a designer use AI to assemble a concept board and still feel that every choice is theirs?
   - **04 SeMA, museum website redesign** (Seoul Museum of Art). Web redesign · Concept · 2026. Solo, self-initiated. What happens when the findings of a UX audit are applied to an existing museum website?
3. ### How I work

   Four steps: Understand, Research, Test the idea, Design and refine. **What it says:** how I would approach a client's product.
4. ### About me

   The statement "Design starts with understanding", two short paragraphs about my background and the link "More about me" to the About page. **What it says:** who I am.
5. ### Contact

   The heading "Let's talk about your project" and a form with Name, Email and Message. Under the form there is a link to the Contact page for email or LinkedIn. **What it says:** send me a message about your project.

Still to add: high-quality screenshots for every project to replace the temporary ones.

## 4.Questions to me

1. Who is the site for?

   **My answer:** mainly a client who needs a UI/UX designer. Employers are welcome too.
2. Which pages does the site need?

   **My answer:** Home, About and Contact, plus a separate page for each project (later).
3. In what order are the projects shown, and why?

   **My answer:** Miri, RentFlow, Studio, SeMA. The order shows my AI anchor in design. Later I might swap RentFlow and Studio.
4. Will Studio be ready?

   **My answer:** it is in progress, so for now it has a placeholder. It will be finished by the time the site is final, and then all four projects will be complete.
5. What was your role in each project?

   **My answer:** RentFlow is a team project, and I will describe that on its case page. On Miri, Studio and SeMA I was the only designer. All four are self-initiated, with no real client.
6. Did you test the designs with real users?

   **My answer:** no, none of the four were tested with real users. Each case page will cover the details.
7. Do you have testimonials, or work under NDA?

   **My answer:** no testimonials, so there is no testimonials block. Nothing is under NDA, so all four cases are shown.
8. How should people contact you?

   **My answer:** mainly through the contact form, which is on the home page and on the Contact page. The Contact page also shows my work email, with a "Copy email" button and protection from simple bots, and a link to my LinkedIn.
9. Why are the screenshots different sizes?

   **My answer:** each project is a different format (mobile, dashboard, web page), so the image adapts to the case. The current images are temporary, and I will provide high-quality ones for each project.
10. Which language should the site be in?

    **My answer:** English only.
11. Should all four case pages follow the same structure, and which sections should it have?

    **Later:** I will decide this when I work on each case page.
