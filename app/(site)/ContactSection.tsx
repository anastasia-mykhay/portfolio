import Link from "next/link";
import { ContactForm } from "./ContactForm";
import { RevealSection } from "./RevealSection";

/** Блок контактної форми на темному фоні. Ціль кнопки «Discuss your project». */
export function ContactSection() {
  return (
    <RevealSection
      id="contact"
      aria-labelledby="contact-title"
      className="bg-canvas-dark px-6 py-section text-text-on-dark"
    >
      {/* Від lg дві колонки: заголовок ліворуч, форма праворуч; lg:mt-6 і xl:mt-3 ставлять перший рядок заголовка на рівень першого поля. До lg одна колонка. */}
      <div className="mx-auto flex w-full max-w-page flex-col gap-10 lg:grid lg:grid-cols-2 lg:items-start lg:gap-8">
        {/* Три задані рядки. Виняток лише тут: слово «talk» курсивом кольору accent. */}
        <h2
          id="contact-title"
          data-reveal="lines"
          className="text-display-m lg:mt-6 xl:mt-3"
        >
          <span className="block">
            Let’s <em className="text-accent italic">talk</em>{" "}
          </span>
          <span className="block">about your </span>
          <span className="block">project</span>
        </h2>
        {/* Рядок під формою є лише на головній, тому стоїть тут, а не в ContactForm. */}
        <div data-reveal="row" className="flex flex-col gap-2">
          <ContactForm />
          <p className="text-small text-text-muted-on-dark">
            Prefer email or LinkedIn? Visit my{" "}
            <Link
              href="/contact"
              className="text-text-on-dark underline underline-offset-4 hover:text-link-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-text-on-dark"
            >
              Contact page
            </Link>
            .
          </p>
        </div>
      </div>
    </RevealSection>
  );
}
