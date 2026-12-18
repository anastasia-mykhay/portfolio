import { Button } from "@/components/Button";
import { Marker } from "@/components/Marker";
import { AboutSection } from "./AboutSection";
import { ContactSection } from "./ContactSection";
import { FirstScreen } from "./FirstScreen";
import { HowIWorkSection } from "./HowIWorkSection";
import { PageMain } from "./PageMain";
import { ProjectsSection } from "./ProjectsSection";

export default function Home() {
  return (
    <PageMain>
      {/* Перший екран. Бічні поля: 24 px, а вміст не ширший за max-w-page. data-home-hero: разом із шапкою займає один екран (правило в globals.css). */}
      <FirstScreen
        data-home-hero
        className="flex flex-col bg-canvas-dark px-6 pb-6 text-text-on-dark"
      >
        <div className="mx-auto flex w-full max-w-page flex-1 flex-col">
          {/* Абзаци стоять «сходинками»: на мобільному відступами зліва, від md у сітці 12 колонок, від lg ще й у 4 рядки. */}
          <div className="flex flex-1 flex-col justify-center py-8 md:grid md:grid-cols-12 md:content-center md:gap-x-6 lg:grid-rows-4 lg:content-normal">
            <h1 className="mb-10 w-max max-w-full text-display-xl md:col-span-full lg:row-span-4 lg:row-start-1 lg:mb-0 lg:self-center lg:justify-self-start">
              <span data-enter="line" className="block text-right">
                I design
              </span>{" "}
              <em data-enter="line" data-enter-at="0.2" className="block">
                AI-assisted
              </em>{" "}
              <span data-enter="line" data-enter-at="0.4" className="block">
                interfaces
              </span>
            </h1>

            {/* data-enter на крапці й тексті, а не на обгортці: обгортка зсунута класами translate-*. */}
            <div className="relative mt-4 flex items-start gap-6 pr-16 max-lg:text-balance md:col-span-5 md:col-start-5 lg:pr-4 xl:pr-16 lg:col-span-3 lg:col-start-8 lg:row-start-4 lg:mt-0 lg:-translate-x-16 xl:-translate-x-8 lg:-translate-y-16 lg:self-end">
              <span
                data-enter="text"
                data-enter-at="0.75"
                className="flex h-lh shrink-0 items-center text-body"
              >
                <Marker variant="filled" className="text-accent" />
              </span>
              <p data-enter="text" data-enter-at="0.75" className="text-body">
                Turning AI features into screens built around the person using
                them.
              </p>
            </div>

            <div
              data-enter="text"
              data-enter-at="0.83"
              className="relative mt-4 ml-16 flex max-w-xs items-start gap-6 max-md:self-end max-md:pl-4 max-lg:text-balance md:col-span-6 md:col-start-7 md:ml-0 md:justify-self-end lg:justify-self-auto lg:col-span-3 lg:col-start-10 lg:row-start-4 lg:mt-0 lg:self-end"
            >
              <span className="flex h-lh shrink-0 items-center text-body">
                <Marker variant="hollow" className="text-accent" />
              </span>
              <p className="text-body text-text-muted-on-dark">
                Four projects, each shown from the first question to the final
                screens, with the reasoning in between.
              </p>
            </div>

            {/* Лише до md: від md ця кнопка стоїть у шапці. */}
            <div
              data-enter="text"
              data-enter-at="0.87"
              className="mt-8 flex flex-col md:hidden"
            >
              <Button href="/#contact" size="lg" background="dark">
                Discuss your project
              </Button>
            </div>
          </div>

          <div
            data-enter="text"
            data-enter-at="0.9"
            className="flex items-center gap-4 border-t border-line-dark pt-4"
          >
            <span aria-hidden="true" className="flex gap-2">
              <Marker variant="filled" className="text-project-miri" />
              <Marker variant="filled" className="text-project-studio" />
              <Marker variant="filled" className="text-project-rentflow" />
              <Marker variant="filled" className="text-project-sema" />
            </span>
            <p className="text-label uppercase">
              UI/UX designer
              <br />
              Human–AI interaction
            </p>
          </div>
        </div>
      </FirstScreen>

      {/* Одна обгортка потрібна сітці першого екрана (globals.css): hero і решта секцій, рівно два рядки. */}
      <div>
        <ProjectsSection />
        <HowIWorkSection />
        <AboutSection />
        <ContactSection />
      </div>
    </PageMain>
  );
}
