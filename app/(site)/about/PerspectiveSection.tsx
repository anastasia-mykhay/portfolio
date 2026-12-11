/** Другий світлий рядок сторінки «About me». */
export function PerspectiveSection() {
  return (
    <section
      id="about-perspective"
      aria-labelledby="about-perspective-title"
      className="px-6"
    >
      {/* Лінія зверху, по 48 px до неї й після неї. */}
      <div className="mx-auto flex w-full max-w-page flex-col gap-4 border-t border-line py-12 md:grid md:grid-cols-12 md:items-start md:gap-x-6">
        <h2
          id="about-perspective-title"
          className="text-label uppercase md:col-span-4"
        >
          Where my perspective comes from
        </h2>
        <div className="flex flex-col gap-4 text-body md:col-span-8 lg:col-span-6">
          <p>
            I earned a BA in International Relations and Development, where
            research and critical thinking were part of everyday work. Studying
            at an international university showed me that what feels normal in
            one culture may not in another. That’s why I consider different
            points of view before choosing a solution.
          </p>
        </div>
      </div>
    </section>
  );
}
