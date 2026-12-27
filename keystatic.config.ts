import { collection, config, fields } from "@keystatic/core";

// Keystatic: адмінка кейсів на /keystatic. Два режими:
// - GitHub: на живому сайті. Збереження стає комітом у main.
// - локальний: під час npm run dev. Зміни пишуться прямо у файли проєкту.
// NEXT_PUBLIC_KEYSTATIC_GITHUB=1 вмикає GitHub-режим і під час npm run dev.
// Змінна має префікс NEXT_PUBLIC_, бо режим мають однаково бачити сервер і браузер.
//
// Кейси: content/work/<slug>/index.mdoc (поля зверху, текст кейсу під ними).
// Картинки кейсів: public/images/work/<slug>/. Теку з slug Keystatic додає сам.

const IMAGE_DIRECTORY = "public/images/work";
const IMAGE_PUBLIC_PATH = "/images/work/";

const isGitHubMode =
  process.env.NODE_ENV === "production" ||
  process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB === "1";

export default config({
  storage: isGitHubMode
    ? {
        kind: "github",
        repo: "anastasia-mykhay/portfolio",
      }
    : { kind: "local" },
  ui: {
    brand: { name: "Portfolio" },
  },
  collections: {
    work: collection({
      label: "Work",
      path: "content/work/*/",
      slugField: "slug",
      format: { contentField: "content" },
      entryLayout: "content",
      // Кнопка превʼю в адмінці: вмикає режим превʼю й відкриває кейс на сайті,
      // чернетку теж (app/api/preview/start/route.ts).
      previewUrl: "/api/preview/start?slug={slug}",
      columns: ["order", "draft"],
      schema: {
        name: fields.text({
          label: "Name",
          description: "Project name as it appears on the site, e.g. SeMA.",
          validation: { isRequired: true },
        }),
        subtitle: fields.text({
          label: "Subtitle",
          description: "A few words about what the project is, e.g. Museum website redesign.",
        }),
        slug: fields.text({
          label: "Page address (slug)",
          description:
            "The part of the web address that names this project's page. Use only small Latin letters, numbers and hyphens, no spaces, e.g. sema or rent-flow. It also names the project folder and its pictures folder, so better not to change it later.",
          validation: {
            isRequired: true,
            pattern: {
              regex: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
              message:
                "Use only small Latin letters (a–z), numbers and single hyphens between words. No spaces, capitals or other symbols.",
            },
          },
        }),
        role: fields.text({
          label: "Role",
          description: "Your role in the project, e.g. UX/UI designer.",
        }),
        year: fields.integer({
          label: "Year",
          description: "The year of the project, e.g. 2026.",
        }),
        format: fields.text({
          label: "Format",
          description: "What kind of work it was, e.g. Web redesign.",
        }),
        status: fields.select({
          label: "Status",
          description:
            "The first word above the project name. Concept: a concept project. Live: a real, published website or app.",
          options: [
            { label: "Concept", value: "concept" },
            { label: "Live", value: "live" },
          ],
          defaultValue: "concept",
        }),
        tags: fields.array(
          fields.text({ label: "Tag", validation: { isRequired: true } }),
          {
            label: "Tags",
            description: "One or two short tags shown on the project card, e.g. UX audit, Navigation.",
            itemLabel: (props) => props.value || "New tag",
            validation: { length: { min: 1, max: 2 } },
          },
        ),
        question: fields.text({
          label: "Question",
          description: "The main question the project explored. One sentence.",
          multiline: true,
        }),
        decision: fields.text({
          label: "Decision",
          description: "The key design decision you made. One sentence.",
          multiline: true,
        }),
        description: fields.text({
          label: "Short description",
          description: "One or two sentences about the project, for the project card and search results.",
          multiline: true,
        }),
        color: fields.select({
          label: "Project color",
          description: "The color used for this project's dot and card on the site.",
          options: [
            { label: "Miri", value: "miri" },
            { label: "Daylit", value: "studio" },
            { label: "RentFlow", value: "rentflow" },
            { label: "SeMA", value: "sema" },
            { label: "Portfolio", value: "portfolio" },
          ],
          defaultValue: "miri",
        }),
        cover: fields.image({
          label: "Cover image",
          description: "The main picture of the project. Please upload a WebP file.",
          directory: IMAGE_DIRECTORY,
          publicPath: IMAGE_PUBLIC_PATH,
        }),
        coverAlt: fields.text({
          label: "Cover description (alt text)",
          description:
            "Describe what the cover shows, for people who can't see it, e.g. Redesigned SeMA homepage with the historic museum building.",
        }),
        content: fields.markdoc({
          label: "Case text",
          description: "The case story: headings, text and pictures in any order.",
          options: {
            heading: [2, 3],
            image: {
              directory: IMAGE_DIRECTORY,
              publicPath: IMAGE_PUBLIC_PATH,
            },
          },
        }),
        ogImage: fields.image({
          label: "Share image (OG)",
          description:
            "The picture shown when the page link is shared in messengers and social networks. JPG or PNG, exactly 1200 × 630 pixels.",
          directory: IMAGE_DIRECTORY,
          publicPath: IMAGE_PUBLIC_PATH,
        }),
        order: fields.integer({
          label: "Order on the site",
          description:
            "Position of the project in the list: 1 is first. Give each project its own number, don't repeat numbers.",
          validation: { isRequired: true, min: 1 },
        }),
        draft: fields.checkbox({
          label: "Draft (hide from the site)",
          description: "Tick to hide this project from the site while you work on it.",
          defaultValue: false,
        }),
      },
    }),
  },
});
