import { FirstScreen } from "../FirstScreen";

/** Перший блок сторінки «Contact»: заголовок і вступ. */
export function IntroSection() {
  return (
    // Від md дві половини, а базова лінія заголовка на рівні останнього рядка вступу.
    <FirstScreen
      id="contact-intro"
      aria-labelledby="contact-intro-title"
      className="flex flex-col gap-8 md:grid md:grid-cols-12 md:items-baseline-last md:gap-x-6"
    >
      {/* Виняток лише тут: text-display-l для h1 і слово «talk» курсивом кольору accent. */}
      <h1
        id="contact-intro-title"
        data-enter="line-short"
        className="text-display-l md:col-span-6"
      >
        Let’s <em className="text-accent italic">talk</em>
      </h1>
      {/* Виняток лише тут: text-step. До md два рівні рядки, від md задані два. */}
      <p
        data-enter="text"
        data-enter-at="0.4"
        className="text-step text-balance md:col-span-6"
      >
        A short message about your <br className="max-md:hidden" />
        project is enough to start.
      </p>
    </FirstScreen>
  );
}
