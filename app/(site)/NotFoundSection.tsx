import { Button } from "@/components/Button";
import { FirstScreen } from "./FirstScreen";
import { PageMain } from "./PageMain";

/**
 * Вміст сторінки «не знайдено» (404). Його показують два файли: app/global-not-found.tsx
 * (адреса, якої на сайті немає) і not-found.tsx (чернетка або невідомий кейс у /work/…).
 * data-fill-window: сторінка заввишки щонайменше як вікно, футер унизу (globals.css).
 */
export function NotFoundSection() {
  return (
    <PageMain
      data-fill-window
      className="flex items-center bg-canvas-dark px-6 py-section text-text-on-dark"
    >
      {/* Від md дві половини, як на Contact: базова лінія кнопок на рівні останнього рядка заголовка. */}
      <FirstScreen
        aria-labelledby="not-found-title"
        className="mx-auto flex w-full max-w-page flex-col gap-8 md:grid md:grid-cols-12 md:items-baseline-last md:gap-x-6"
      >
        {/* Винятки лише тут: text-display-l для h1 і text-step для тексту. */}
        <h1
          id="not-found-title"
          data-enter="line-short"
          className="text-display-l text-balance md:col-span-6"
        >
          This page doesn’t exist
        </h1>
        <div className="flex flex-col gap-8 md:col-span-6">
          <p data-enter="text" data-enter-at="0.4" className="text-step text-balance">
            The link may be out of date, or the address may contain a typo.
          </p>
          <div
            data-enter="text"
            data-enter-at="0.5"
            className="flex flex-wrap gap-4"
          >
            <Button href="/#projects" background="dark">
              View projects
            </Button>
            <Button href="/" variant="secondary" background="dark">
              Home page
            </Button>
          </div>
        </div>
      </FirstScreen>
    </PageMain>
  );
}
