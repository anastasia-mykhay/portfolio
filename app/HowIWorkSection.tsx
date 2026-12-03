/*
  Порядок і тексти такі самі, як у docs/homepage.md. Рядки розбиті за змістом.
  color: повний клас кольору заголовка, щоб Tailwind його побачив. Колір проєкту
  для тексту тут дозволений лише тому, що фон темний.
*/
const steps = [
  {
    title: "Understand",
    lines: ["I start with the topic", "and the people", "I’m designing for."],
    color: "text-project-miri",
  },
  {
    title: "Find the direction",
    lines: ["I turn open questions", "into solutions", "for what to design."],
    color: "text-project-rentflow",
  },
  {
    title: "Explore ideas",
    lines: [
      "I explore different ideas,",
      "question my first assumptions",
      "and choose what works best.",
    ],
    color: "text-project-studio",
  },
  {
    title: "Create",
    lines: [
      "I turn insights into experiences",
      "and refine the details",
      "until they feel clear.",
    ],
    color: "text-project-sema",
  },
];

/** Темний блок «How I work» головної сторінки. Бічні поля й ширина такі самі, як у hero. */
export function HowIWorkSection() {
  return (
    // Блок заввишки щонайменше з екран, як hero, а вміст стоїть посередині по висоті.
    <section
      aria-labelledby="how-i-work-title"
      className="flex min-h-svh flex-col justify-center bg-canvas-dark px-6 py-section text-text-on-dark"
    >
      {/* Назва блоку й велика фраза оформлені так само, як у «About me». */}
      <div className="mx-auto flex w-full max-w-page flex-col gap-16 py-8">
        <div className="flex flex-col gap-6">
          <h2 id="how-i-work-title" className="text-label uppercase">
            How I work
          </h2>
          {/* До md фраза переноситься сама. Від md другий рядок зсунутий на три колонки з 12, а третій притиснутий до правого краю: рядки довші, ніж в «About me», тому сходинки ширші. */}
          <p className="text-display-m text-balance md:grid md:grid-cols-12 md:gap-x-6">
            <span className="md:col-span-full">Every project is different, </span>
            <span className="md:col-span-9 md:col-start-4">
              but these four steps{" "}
            </span>
            <span className="md:col-span-full md:text-right">guide my work.</span>
          </p>
        </div>

        {/* До md одна колонка, від md дві. Від lg ряд: колонки завширшки як їхній текст, тому проміжки між ними візуально однакові. */}
        <ol className="grid gap-12 md:grid-cols-2 md:gap-x-6 md:pt-8 lg:flex lg:justify-between lg:gap-x-6">
          {steps.map((step) => (
            <li key={step.title} className="flex flex-col gap-4">
              <h3 className={`text-step ${step.color}`}>{step.title}</h3>
              <p className="text-body-l text-text-muted-on-dark">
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
    </section>
  );
}
