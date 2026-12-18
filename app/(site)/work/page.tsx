import { FirstScreen } from "../FirstScreen";
import { PageMain } from "../PageMain";
import { RevealSection } from "../RevealSection";
import { pageMetadata } from "../pageMetadata";
import { CaseCard } from "./CaseCard";
import { getPublishedCases } from "./cases";

export const metadata = pageMetadata({
  title: "Projects by Anastasiya Mykhaylovska",
});

/** Список кейсів із Keystatic. Бічні поля, ширина й заголовок такі самі, як у блоці Projects головної. */
export default async function Work() {
  const cases = await getPublishedCases();

  return (
    <PageMain>
      {/* Темна смуга під меню: без неї кнопка меню звисала б на світлий фон. */}
      <div aria-hidden="true" className="bg-canvas-dark pb-8" />
      <FirstScreen className="px-6 py-section">
        <RevealSection
          as="div"
          className="mx-auto flex w-full max-w-page flex-col gap-8"
        >
          <div className="border-b border-line pb-6">
            <h1 data-enter="line-short" className="text-display-l">Projects</h1>
          </div>
          {/* Перша картка виходить разом із першим екраном, решта одна за одною, коли до них догортали. */}
          {cases.map((project, index) => (
            <div
              key={project.slug}
              {...(index === 0
                ? { "data-enter": "picture", "data-enter-at": "0.25" }
                : { "data-reveal": "picture" })}
            >
              <CaseCard
                project={project}
                isReversed={index % 2 === 1}
                isFirst={index === 0}
              />
            </div>
          ))}
        </RevealSection>
      </FirstScreen>
    </PageMain>
  );
}
