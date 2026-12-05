import Image from "next/image";
import portrait from "@/assets/portrait.jpg";

/** Перший блок сторінки «About me»: заголовок, вступ і портрет на темному фоні. */
export function IntroSection() {
  return (
    <section
      id="about-intro"
      aria-labelledby="about-intro-title"
      className="bg-canvas-dark px-6 py-section text-text-on-dark"
    >
      {/* До md портрет під текстом, від md праворуч, а низ портрета на рівні низу вступу (md:items-end). */}
      <div className="mx-auto flex w-full max-w-page flex-col gap-8 md:grid md:grid-cols-12 md:items-end md:gap-x-6 md:gap-y-0">
        <div className="flex flex-col gap-8 md:col-span-8 lg:col-span-9">
          {/* Виняток лише тут: text-display-m для h1. Від md сходинки: на планшеті менші (колонки 1, 2 і 3 із 8), від lg більші (колонки 1, 3 і 5 із 12). */}
          <h1
            id="about-intro-title"
            className="text-display-m md:grid md:grid-cols-8 md:gap-x-6 lg:grid-cols-12"
          >
            <span className="block md:col-span-full">I like to </span>
            <span className="block md:col-span-7 md:col-start-2 lg:col-span-10 lg:col-start-3">
              understand{" "}
            </span>
            <span className="block md:col-span-6 md:col-start-3 lg:col-span-8 lg:col-start-5">
              before I design
            </span>
          </h1>

          {/* Від md блок вступу зсунутий праворуч: його найдовший рядок закінчується там, де слова «before I design», а самі рядки вирівняні по лівому краю. Невидима копія цих слів задає ширину, а ширший за неї абзац виступає ліворуч. */}
          <div className="md:grid md:grid-cols-8 md:gap-x-6 lg:grid-cols-12">
            <div className="md:col-span-6 md:col-start-3 md:w-max lg:col-span-8 lg:col-start-5">
              <span
                aria-hidden="true"
                className="invisible hidden h-0 text-display-m md:block"
              >
                before I design
              </span>
              <div className="md:flex md:w-0 md:min-w-full md:justify-end">
                <p className="text-body md:w-max md:shrink-0">
                  <span className="md:block">
                    I’m a UI/UX designer who starts with questions and turns{" "}
                  </span>
                  <span className="md:block">
                    what I learn into screens that are useful and enjoyable to
                    use.
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Виняток лише тут: портрет із rounded-image і без тіні. */}
        <div className="grid grid-cols-12 gap-x-6 md:col-span-4 md:block lg:col-span-3">
          <Image
            src={portrait}
            alt="Portrait of Anastasiya Mykhaylovska"
            sizes="(min-width: 1280px) 290px, (min-width: 1024px) 25vw, (min-width: 768px) 30vw, 65vw"
            loading="eager"
            className="col-span-8 col-start-3 h-auto w-full rounded-image"
          />
        </div>
      </div>
    </section>
  );
}
