import Link from "next/link";
import { RevealSection } from "./RevealSection";

/**
 * Блок «About me» головної сторінки. Тексти такі самі, як у docs/homepage.md.
 * Ціль пункту меню «About me». Від md велика фраза ліворуч, абзаци й посилання праворуч.
 * На планшеті назва блока стоїть вище, а абзаци починаються на рівні слова «Design»; від lg низ колонок на одному рівні.
 */
export function AboutSection() {
  return (
    <RevealSection
      id="about"
      aria-labelledby="about-title"
      className="px-6 py-section"
    >
      {/* py-8 разом із py-section секції: блок стоїть нижче й має більше повітря. */}
      <div className="mx-auto flex w-full max-w-page flex-col gap-8 py-8 md:grid md:grid-cols-12 md:items-start md:gap-x-6 lg:items-end">
        <div className="flex flex-col gap-6 md:col-span-6 lg:col-span-7">
          <h2
            id="about-title"
            data-reveal="row"
            className="text-label uppercase"
          >
            About me
          </h2>
          {/* Три задані рядки. Винятки лише тут: від lg text-display-l, а слово «Design» кольору accent на canvas. */}
          <p
            data-reveal="lines"
            className="text-display-m lg:text-display-l"
          >
            <span className="block text-accent">Design </span>
            <span className="block">starts with </span>
            <span className="block">understanding.</span>
          </p>
        </div>

        <div className="flex flex-col items-start gap-4 md:col-span-6 md:mt-12 lg:col-span-4 lg:col-start-9 lg:mt-0">
          <p data-reveal="row" className="text-body">
            I’m a UI/UX designer with a background in{" "}
            <span className="md:block">
              International Relations and Development.
            </span>
          </p>
          <p data-reveal="row" className="text-body">
            My studies taught me to see different sides of a question, and more
            than ten years of photography trained my eye for detail and
            composition.
          </p>
          {/* Виняток лише тут: підкреслене посилання, на ховер лінія товща й кольору accent. */}
          <Link
            href="/about"
            data-reveal="row"
            className="mt-4 py-1 text-label uppercase underline decoration-1 underline-offset-8 hover:decoration-accent hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-text"
          >
            More about me
          </Link>
        </div>
      </div>
    </RevealSection>
  );
}
