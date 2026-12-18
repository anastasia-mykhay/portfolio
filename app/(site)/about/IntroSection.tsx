import Image from "next/image";
import portrait from "@/assets/portrait.jpg";
import { FirstScreen } from "../FirstScreen";

/** Перший блок сторінки «About me»: заголовок, вступ і портрет на темному фоні. */
export function IntroSection() {
  return (
    <FirstScreen
      id="about-intro"
      aria-labelledby="about-intro-title"
      className="bg-canvas-dark px-6 py-section text-text-on-dark"
    >
      {/* До md портрет під текстом, від md ліворуч, а низ портрета на рівні низу вступу (md:items-end). */}
      <div className="mx-auto flex w-full max-w-page flex-col gap-8 md:grid md:grid-cols-12 md:items-end md:gap-x-6 md:gap-y-0">
        {/* Від md чотири сходинки: три рядки заголовка (колонки 5, 6 і 7 із 12) і вступ (колонка 8). */}
        <div className="flex flex-col gap-8 md:col-span-8 md:col-start-5 md:row-start-1">
          {/* Виняток лише тут: text-display-m для h1. */}
          <h1
            id="about-intro-title"
            className="text-display-m md:grid md:grid-cols-8 md:gap-x-6"
          >
            <span data-enter="line-short" className="block md:col-span-full">
              I like to{" "}
            </span>
            <span
              data-enter="line-short"
              data-enter-at="0.2"
              className="block md:col-span-7 md:col-start-2"
            >
              understand{" "}
            </span>
            <span
              data-enter="line-short"
              data-enter-at="0.4"
              className="block md:col-span-6 md:col-start-3"
            >
              before I design
            </span>
          </h1>

          {/* Два задані рядки лише від xl: вужче вони не вміщаються від своєї колонки, тому текст переноситься сам. */}
          <div className="md:grid md:grid-cols-8 md:gap-x-6">
            <p
              data-enter="text"
              data-enter-at="0.75"
              className="text-body md:col-span-5 md:col-start-4"
            >
              <span className="xl:block">
                I’m a designer who starts with questions and turns what{" "}
              </span>
              <span className="xl:block">
                I learn into screens that are useful and enjoyable to use.
              </span>
            </p>
          </div>
        </div>

        {/* Портрет виходить із 0.55 с: до того рядки заголовка вже проїхали його місце. */}
        {/* Виняток лише тут: портрет із rounded-image і без тіні. */}
        <div
          data-enter="picture"
          data-enter-at="0.55"
          className="grid grid-cols-12 gap-x-6 md:col-span-4 md:col-start-1 md:row-start-1 md:block lg:col-span-3"
        >
          <Image
            src={portrait}
            alt="Portrait of Anastasiya Mykhaylovska"
            sizes="(min-width: 1280px) 290px, (min-width: 1024px) 25vw, (min-width: 768px) 30vw, 65vw"
            loading="eager"
            className="col-span-8 col-start-3 h-auto w-full rounded-image"
          />
        </div>
      </div>
    </FirstScreen>
  );
}
