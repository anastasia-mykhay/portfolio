import { Button } from "@/components/Button";
import { RevealSection } from "../RevealSection";

/** Запрошення написати, останній блок сторінки «About me». */
export function InvitationSection() {
  return (
    <RevealSection
      id="about-cta"
      aria-labelledby="about-cta-title"
      className="bg-canvas-dark px-6 py-section text-text-on-dark"
    >
      <div className="mx-auto flex w-full max-w-page flex-col gap-8 py-8">
        {/* Виняток лише тут: text-display-m для цього заголовка. */}
        <h2
          id="about-cta-title"
          data-reveal="lines"
          className="text-display-m"
        >
          Looking for a designer?
        </h2>
        {/* До md три рівні рядки, від md два. */}
        <p data-reveal="row" className="text-body">
          Whether you need a new website or <br className="md:hidden" />
          app, <br className="max-md:hidden" />
          or a designer for your team, <br className="md:hidden" />
          I’d be glad to hear from you.
        </p>
        {/* До md кнопка на всю ширину, від md завширшки як її текст. */}
        <div data-reveal="row" className="flex flex-col md:items-start">
          <Button href="/contact" size="lg" background="dark">
            Get in touch
          </Button>
        </div>
      </div>
    </RevealSection>
  );
}
