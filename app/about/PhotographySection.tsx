/** Третій, останній світлий рядок сторінки «About me». */
export function PhotographySection() {
  return (
    <section
      id="about-photography"
      aria-labelledby="about-photography-title"
      className="px-6 pb-section"
    >
      {/* pt-12: 48 px після лінії. pb-8: внутрішній відступ знизу блоку. */}
      <div className="mx-auto flex w-full max-w-page flex-col gap-4 border-t border-line pt-12 pb-8 md:grid md:grid-cols-12 md:items-start md:gap-x-6">
        <h2
          id="about-photography-title"
          className="text-label uppercase md:col-span-4"
        >
          Looking closely
        </h2>
        <div className="flex flex-col gap-4 text-body md:col-span-8 lg:col-span-6">
          <p>
            I’ve been taking photos for over ten years, mostly of nature up
            close. I like experimenting with angles until a shot feels right.
            Designing is similar: I explore different layouts to find the one
            that works best.
          </p>
        </div>
      </div>
    </section>
  );
}
