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
    <main>
      {/* Темна смуга під меню: без неї кнопка меню звисала б на світлий фон. */}
      <div aria-hidden="true" className="bg-canvas-dark pb-8" />
      <div className="px-6 py-section">
        <div className="mx-auto flex w-full max-w-page flex-col gap-8">
          <div className="border-b border-line pb-6">
            <h1 className="text-display-l">Projects</h1>
          </div>
          {cases.map((project, index) => (
            <CaseCard
              key={project.slug}
              project={project}
              isReversed={index % 2 === 1}
              isFirst={index === 0}
            />
          ))}
        </div>
      </div>
    </main>
  );
}
