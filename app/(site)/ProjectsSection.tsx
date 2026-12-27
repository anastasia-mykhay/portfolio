import Image from "next/image";
import { Pill } from "@/components/Pill";
import { ProjectRail, type ProjectRailEntry } from "@/components/ProjectRail";
import { RoleItem } from "@/components/RoleItem";
import { getPublishedCases } from "./work/cases";
import { isPreviewImage } from "./work/preview";
import { screenClass } from "./work/screenClass";
import { ScreenTilt } from "./work/ScreenTilt";
import { ViewCaseLink } from "./work/ViewCaseLink";
import { ProjectDots } from "./ProjectDots";
import { RevealSection } from "./RevealSection";

/**
 * Блок Projects головної сторінки. Бічні поля й ширина такі самі, як у hero.
 * Картки: опубліковані кейси з Keystatic за полем «Order on the site».
 * Усі тексти й обкладинка з кейсу, а вся картка веде на його сторінку.
 */
export async function ProjectsSection() {
  const cases = await getPublishedCases();
  /* id рахуємо тут, щоб рейка й картки завжди збігалися. */
  const cards = cases.map((project) => ({
    ...project,
    targetId: `project-${project.slug}`,
  }));

  const railItems: ProjectRailEntry[] = cards.map((card, index) => ({
    number: index + 1,
    project: card.color,
    label: `Go to project ${String(index + 1).padStart(2, "0")}, ${card.name}`,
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
                className={`group relative flex scroll-mt-16 flex-col gap-8 rounded-card p-6 text-text lg:grid lg:scroll-mt-6 lg:grid-cols-2 lg:p-10 ${project.fill}`}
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
                    {project.subtitle && (
                      <span className="mt-3 ml-12 block text-display-s lg:ml-8 xl:ml-12">
                        {project.subtitle}
                      </span>
                    )}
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
                    <ViewCaseLink slug={project.slug} name={project.name} />
                  </div>
                </div>

                {/* На компʼютері сторона скріншота чергується. */}
                {project.cover && (
                  <ScreenTilt
                    isClickable
                    className={`flex items-center justify-center max-lg:order-1 ${
                      index % 2 ? "lg:order-first" : ""
                    }`}
                  >
                    {/* Рамка й тінь лише для непрозорого файлу, як на /work. */}
                    <Image
                      src={project.cover.src}
                      unoptimized={isPreviewImage(project.cover.src)}
                      alt={project.cover.alt}
                      width={project.cover.width}
                      height={project.cover.height}
                      sizes="(min-width: 1280px) 560px, (min-width: 1024px) 45vw, 100vw"
                      className={`h-auto max-w-full ${screenClass(project.cover.opaque)}`}
                    />
                  </ScreenTilt>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </RevealSection>
  );
}
