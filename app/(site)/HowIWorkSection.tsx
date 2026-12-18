import { RevealSection } from "./RevealSection";

/*
  Порядок і тексти такі самі, як у docs/homepage.md. Рядки розбиті за змістом.
  color: повний клас кольору заголовка, щоб Tailwind його побачив. Колір проєкту
  для тексту тут дозволений лише тому, що фон темний.
*/
const steps = [
  {
    title: "Understand",
    lines: [
      "I learn how the business",
      "works, who its people are",
      "and what needs solving.",
    ],
    color: "text-project-miri",
  },
  {
    title: "Research",
    lines: [
      "I study context, competitors",
      "and visual references to shape",
      "a solution for your business.",
    ],
    color: "text-project-studio",
  },
  {
    title: "Test the idea",
    lines: [
      "I question each idea first:",
      "does it solve the problem,",
      "or does it only look good?",
    ],
    color: "text-project-rentflow",
  },
  {
    title: "Design and refine",
    lines: [
      "I turn the idea into screens",
      "and keep refining them until",
      "they’re useful and enjoyable.",
    ],
    color: "text-project-sema",
  },
];

/** Темний блок «How I work» головної сторінки. Бічні поля й ширина такі самі, як у hero. */
export function HowIWorkSection() {
  return (
    // Блок заввишки щонайменше з екран, як hero, а вміст стоїть посередині по висоті.
    <RevealSection
      aria-labelledby="how-i-work-title"
      className="flex min-h-svh flex-col justify-center bg-canvas-dark px-6 py-section text-text-on-dark"
    >
      {/* Назва блоку й велика фраза оформлені так само, як у «About me». */}
      <div className="mx-auto flex w-full max-w-page flex-col gap-16 py-8">
        <div className="flex flex-col gap-6">
          <h2
            id="how-i-work-title"
            data-reveal="row"
            className="text-label uppercase"
          >
            How I work
          </h2>
          {/* До md фраза переноситься сама. Від md другий рядок зсунутий на три колонки з 12, а третій притиснутий до правого краю: рядки довші, ніж в «About me», тому сходинки ширші. */}
          <p
            data-reveal="lines"
            className="text-display-m text-balance md:grid md:grid-cols-12 md:gap-x-6"
          >
            <span className="md:col-span-full">Every project is different, </span>
            <span className="md:col-span-9 md:col-start-4">
              but these four steps{" "}
            </span>
            <span className="md:col-span-full md:text-right">guide my work.</span>
          </p>
        </div>

        {/* До md одна колонка. Колонки завширшки як їхній текст. Від md дві колонки з однаковими проміжками ліворуч, посередині й праворуч. Від lg ряд від краю до краю з однаковими проміжками. */}
        <ol className="grid gap-12 md:auto-cols-max md:justify-evenly md:gap-x-6 md:pt-8 lg:flex lg:justify-between">
          {steps.map((step) => (
            <li
              key={step.title}
              data-reveal="row"
              className="flex flex-col gap-4 md:odd:col-start-1 md:even:col-start-2"
            >
              {/* Виняток лише тут: text-body-l для назви кроку. */}
              <h3 className={`text-body-l ${step.color}`}>{step.title}</h3>
              <p className="text-body text-text-muted-on-dark">
                {step.lines.map((line) => (
                  <span key={line} className="block">
                    {line}{" "}
                  </span>
                ))}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </RevealSection>
  );
}
