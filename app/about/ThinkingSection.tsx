/** Перший світлий рядок сторінки «About me». Разом із двома наступними це один блок. */
export function ThinkingSection() {
  return (
    <section
      id="about-thinking"
      aria-labelledby="about-thinking-title"
      className="px-6 pt-section"
    >
      {/* pt-8: внутрішній відступ зверху блоку. pb-12: 48 px до лінії наступного рядка. */}
      <div className="mx-auto flex w-full max-w-page flex-col gap-4 pt-8 pb-12 md:grid md:grid-cols-12 md:items-start md:gap-x-6">
        <h2 id="about-thinking-title" className="text-label uppercase md:col-span-4">
          How I think
        </h2>
        <div className="flex flex-col gap-4 text-body md:col-span-8 lg:col-span-6">
          <p>
            Before designing, I want to understand how a business works, who its
            people are and what problem needs solving. I research the context
            and study the competition to shape a solution that fits. Then I
            bring my ideas to the screen and keep refining them.
          </p>
          <p>
            I enjoy designing interfaces around AI features and making them
            clear and useful for people.
          </p>
        </div>
      </div>
    </section>
  );
}
