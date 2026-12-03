import { ContactForm } from "./ContactForm";

/** Блок контактної форми на темному фоні. Ціль пункту меню «Contact» і кнопки в hero. */
export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="bg-canvas-dark px-6 py-section text-text-on-dark"
    >
      {/* Від lg дві колонки: заголовок ліворуч, форма праворуч; lg:mt-6 і xl:mt-3 ставлять низ букв заголовка на рівень низу першого поля. До lg одна колонка. */}
      <div className="mx-auto flex w-full max-w-page flex-col gap-10 lg:grid lg:grid-cols-2 lg:items-start lg:gap-8">
        <h2 id="contact-title" className="text-display-m lg:mt-6 xl:mt-3">
          Contact me
        </h2>
        <ContactForm />
      </div>
    </section>
  );
}
