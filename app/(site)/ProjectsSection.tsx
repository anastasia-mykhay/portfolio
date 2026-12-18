import Image, { type StaticImageData } from "next/image";
import { Pill } from "@/components/Pill";
import { ProjectRail, type ProjectRailEntry } from "@/components/ProjectRail";
import { RoleItem } from "@/components/RoleItem";
import { getPublishedCases, type CaseImageData } from "./work/cases";
import { isPreviewImage } from "./work/preview";
import { screenClass } from "./work/screenClass";
import { ScreenTilt } from "./work/ScreenTilt";
import { ViewCaseLink } from "./work/ViewCaseLink";
import { ProjectDots } from "./ProjectDots";
import { RevealSection } from "./RevealSection";
import miriHome from "@/assets/miri-home.png";
import rentflowDashboard from "@/assets/rentflow-dashboard.png";
import semaHomepage from "@/assets/sema-homepage.png";

type Project = {
  /** Ключ проєкту: колір крапки в рейці, id картки й пошук кейсу за полем «Project color». */
  key: ProjectRailEntry["project"];
  name: string;
  subtitle: string;
  /** Частини верхнього рядка картки: між ними лише проміжок. */
  labels: string[];
  question: string;
  decision: string;
  tags: string[];
  /** Повний клас заливки, щоб Tailwind його побачив. */
  fill: string;
  /** Без screenshot картка показує заглушку. */
  screenshot?: { src: StaticImageData; alt: string };
};

/*
  Порядок фіксований. Тексти й картинки тут лише для картки без опублікованого
  кейсу. Якщо кейс є, картка бере дані з нього (див. ProjectsSection).
*/
const projects: Project[] = [
  {
    key: "miri",
    name: "Miri",
    subtitle: "AI concierge",
    labels: ["Concept", "mobile app", "2026"],
    question:
      "How should the concierge get to know a guest who doesn’t want to be asked questions?",
    decision:
      "Preferences come from behavior, not questionnaires. It offers one suggestion at a time and declining works as a refinement.",
    tags: ["Human–AI interaction", "Korean service culture", "Design system"],
    fill: "bg-project-miri",
    screenshot: {
      src: miriHome,
      alt: "Miri home screen with a proposed corner table",
    },
  },
  {
    key: "studio",
    name: "Studio",
    subtitle: "AI concept boards",
    labels: ["Web app", "in progress", "2026"],
    question:
      "How can a designer use AI to assemble a concept board and still feel that every choice is theirs?",
    decision:
      "The AI only searches and combines real catalog items. The designer swaps any piece, the budget rebalances, and the client approves.",
    tags: ["Human–AI interaction", "Design tools", "Real product data"],
    fill: "bg-project-studio",
  },
  {
    key: "rentflow",
    name: "RentFlow",
    subtitle: "Property management platform",
    labels: ["Concept", "web app", "2026"],
    question:
      "How should AI speak to an owner, a tenant and a manager about the same property?",
    decision:
      "Each role gets its own dashboard, where AI suggests next to the numbers and the person decides.",
    tags: ["Human–AI interaction", "Information architecture"],
    fill: "bg-project-rentflow",
    screenshot: {
      src: rentflowDashboard,
      alt: "RentFlow owner dashboard with an AI insight about pending payments",
    },
  },
  {
    key: "sema",
    name: "SeMA",
    subtitle: "Museum website redesign",
    labels: ["Concept", "web redesign", "2026"],
    question:
      "What happens when the findings of a UX audit are applied to an existing museum website?",
    decision:
      "The audit set the direction. The redesign followed it through the navigation, the exhibitions and the collection page.",
    tags: ["UX audit", "Navigation redesign", "Visual hierarchy"],
    fill: "bg-project-sema",
    screenshot: { src: semaHomepage, alt: "Redesigned SeMA museum homepage" },
  },
];

/**
 * Блок Projects головної сторінки. Бічні поля й ширина такі самі, як у hero.
 * Якщо в проєкту є опублікований кейс (той самий «Project color»), картка бере
 * з нього назву, підзаголовок, верхній рядок, Question, Decision, теги й
 * обкладинку і веде на сторінку кейсу. Інакше лишаються тексти з коду.
 */
export async function ProjectsSection() {
  const cases = await getPublishedCases();
  /* Номер (для рейки) і id рахуємо тут, щоб рейка й картки завжди збігалися. */
  const cards = projects.map((project, index) => {
    const card = {
      ...project,
      number: `0${index + 1}`,
      targetId: `project-${project.key}`,
      caseSlug: undefined as string | undefined,
      cover: null as CaseImageData | null,
    };
    const projectCase = cases.find(({ color }) => color === project.key);
    if (!projectCase) return card;
    return {
      ...card,
      name: projectCase.name,
      subtitle: projectCase.subtitle,
      labels: projectCase.labels,
      question: projectCase.question,
      decision: projectCase.decision,
      tags: projectCase.tags,
      caseSlug: projectCase.slug,
      cover: projectCase.cover,
      /* Без обкладинки в кейсі картка показує заглушку, а не стару картинку з коду. */
      screenshot: undefined,
    };
  });

  const railItems: ProjectRailEntry[] = cards.map((card, index) => ({
    number: index + 1,
    project: card.key,
    label: `Go to project ${card.number}, ${card.name}`,
    targetId: card.targetId,
  }));

  return (
    <RevealSection
      id="projects"
      aria-labelledby="projects-title"
      className="px-6 py-section"
    >
      <div className="mx-auto flex w-full max-w-page flex-col gap-8">
        <div className="border-b border-line pb-6">
          {/* Слово й лінія не рухаються: тут грають лише крапки. */}
          <h2
            id="projects-title"
            className="flex items-center gap-3 text-display-l md:gap-4 lg:gap-6"
          >
            <ProjectDots />
            Projects
          </h2>
        </div>

        {/* Обгортка обмежує sticky: рейка не виходить за блок із картками. */}
        <div className="flex flex-col gap-4 lg:flex-row lg:gap-6">
          {/* До lg ряд на всю ширину екрана (поля повертає px-6), від lg стовпчик ліворуч. */}
          <ProjectRail
            items={railItems}
            className="sticky top-0 z-10 max-lg:-mx-6 max-lg:px-6 lg:top-6 lg:w-rail lg:shrink-0 lg:self-start"
          />
          {/* Від lg усі картки заввишки як найвища: auto-rows-fr робить ряди рівними. */}
          <div className="flex min-w-0 flex-1 flex-col gap-8 lg:grid lg:auto-rows-fr">
            {cards.map((project, index) => (
              /* До lg одна колонка: текстова обгортка зникає (contents), і плашки стають після скріншота. */
              <article
                key={project.targetId}
                id={project.targetId}
                className={`flex scroll-mt-16 flex-col gap-8 rounded-card p-6 text-text lg:grid lg:scroll-mt-6 lg:grid-cols-2 lg:p-10 ${project.caseSlug ? "group relative" : ""} ${project.fill}`}
              >
                <div className="contents lg:flex lg:flex-col lg:justify-between lg:gap-8">
                  <p className="flex flex-wrap gap-6 text-label uppercase">
                    {project.labels.map((label) => (
                      <span key={label}>{label}</span>
                    ))}
                  </p>
                  <h3 className="text-display-m">
                    {project.name}
                    {/* На 1024–1279 px колонка найвужча, тому відступ 32 px, інакше довгий підзаголовок переноситься. */}
                    <span className="mt-3 ml-12 block text-display-s lg:ml-8 xl:ml-12">
                      {project.subtitle}
                    </span>
                  </h3>
                  {/* lg:mt-8 разом із gap-8 колонки дає 64 px після підзаголовка. */}
                  <div className="flex flex-col gap-3 border-t border-text/35 pt-4 lg:mt-8">
                    {/* Картка стоїть на місці, рухається лише крапка Question → Decision. Дві сусідні обгортки потрібні їй (dropDecision.ts). */}
                    <div>
                      <RoleItem
                        marker="hollow"
                        title="Question"
                        text={project.question}
                      />
                    </div>
                    <div data-reveal="drop">
                      <RoleItem
                        marker="filled"
                        title="Decision"
                        text={project.decision}
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-6 max-lg:order-2">
                    <ul className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <li key={tag}>
                          <Pill>{tag}</Pill>
                        </li>
                      ))}
                    </ul>
                    {project.caseSlug && (
                      <ViewCaseLink
                        slug={project.caseSlug}
                        name={project.name}
                      />
                    )}
                  </div>
                </div>

                {/* На компʼютері сторона скріншота чергується. */}
                <ScreenTilt
                  isClickable={Boolean(project.caseSlug)}
                  className={`flex items-center justify-center max-lg:order-1 ${
                    index % 2 ? "lg:order-first" : ""
                  }`}
                >
                  {project.cover ? (
                    /* Обкладинка кейсу: рамка й тінь лише для непрозорого файлу, як на /work. */
                    <Image
                      src={project.cover.src}
                      unoptimized={isPreviewImage(project.cover.src)}
                      alt={project.cover.alt}
                      width={project.cover.width}
                      height={project.cover.height}
                      sizes="(min-width: 1280px) 560px, (min-width: 1024px) 45vw, 100vw"
                      className={`h-auto max-w-full ${screenClass(project.cover.opaque)}`}
                    />
                  ) : project.screenshot ? (
                    /* Не більше за власний розмір файлу: тому телефон вузький, а дашборд широкий. */
                    <Image
                      src={project.screenshot.src}
                      alt={project.screenshot.alt}
                      unoptimized
                      className="h-auto max-w-full rounded-image shadow-screen"
                    />
                  ) : (
                    <p className="w-full rounded-image border border-dashed border-text/35 px-4 py-16 text-center text-small">
                      Screens in progress
                    </p>
                  )}
                </ScreenTilt>
              </article>
            ))}
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
