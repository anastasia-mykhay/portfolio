import { Marker } from "@/components/Marker";

/**
 * Блок «About me» головної сторінки. Тексти такі самі, як у docs/homepage.md.
 * Ціль пункту меню «About me». Велика фраза й абзаци стоять «сходинками», як у hero.
 */
export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-title" className="px-6 py-section">
      {/* py-8 разом із py-section секції: блок стоїть нижче й має більше повітря. */}
      <div className="mx-auto flex w-full max-w-page flex-col gap-12 py-8">
        <div className="flex flex-col gap-6">
          <h2 id="about-title" className="text-label uppercase">
            About me
          </h2>
          {/* До md фраза переноситься сама, від md кожен рядок зсунутий на дві колонки з 12. */}
          <p className="text-display-m text-balance md:grid md:grid-cols-12 md:gap-x-6">
            <span className="md:col-span-full">Design is where </span>
            <span className="md:col-span-10 md:col-start-3">both of those </span>
            <span className="md:col-span-8 md:col-start-5">
              instincts converge.
            </span>
          </p>
        </div>

        {/* Абзаци «сходинками»: на мобільному другий зсунутий вправо, від md у сітці 12 колонок ще й нижче. */}
        <div className="flex flex-col gap-8 md:grid md:grid-cols-12 md:items-start md:gap-x-6">
          {/* Виняток лише тут: крапка кольору accent на canvas. Вона декоративна (aria-hidden). */}
          <div className="flex items-start gap-6 md:col-span-5 md:col-start-2">
            <span className="flex h-lh shrink-0 items-center text-body">
              <Marker variant="filled" className="text-accent" />
            </span>
            <p className="text-body">
              I studied how people, systems and cultures connect, earning a BA
              in International Relations and Development. Years of photography
              as a hobby shaped how I see composition, detail and balance.
            </p>
          </div>

          <div className="flex items-start gap-6 max-md:ml-12 md:col-span-5 md:col-start-7 md:mt-16">
            <span className="flex h-lh shrink-0 items-center text-body">
              <Marker variant="hollow" />
            </span>
            <p className="text-body">
              Today I’m drawn to designing around AI, where the rules are still
              taking shape. I enjoy asking careful questions and turning new
              possibilities into products people love to use.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
