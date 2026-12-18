/* Порядок крапок із макета. */
const dots = [
  "bg-project-miri",
  "bg-project-studio",
  "bg-project-rentflow",
  "bg-project-sema",
];

/* Адреса з якорем: потрібен звичайний <a>, а не Link, щоб сторінка завжди прокручувалась до секції. */
const href = "/#projects";

/** Посилання-плашка «Back to projects» на секцію проєктів головної. Лише для темного фону canvas-dark. */
export function BackToProjects() {
  return (
    <a
      href={href}
      className="group inline-flex items-center gap-3 rounded-control border border-text-on-dark/35 px-4 py-2 text-label uppercase text-text-on-dark outline-text-on-dark transition-colors duration-450 hover:border-canvas hover:bg-canvas hover:text-text focus-visible:border-canvas focus-visible:bg-canvas focus-visible:text-text focus-visible:outline-2 focus-visible:outline-offset-4"
    >
      {/* Змінюється лише проміжок: крапки розсуваються, а текст зсувається за ними. Зі зменшеним рухом вони стоять. */}
      <span
        aria-hidden="true"
        className="flex gap-2 transition-all duration-500 ease-ring group-hover:gap-3 group-focus-visible:gap-3 motion-reduce:transition-none motion-reduce:group-hover:gap-2 motion-reduce:group-focus-visible:gap-2"
      >
        {dots.map((dot) => (
          <span key={dot} className={`size-dot rounded-control ${dot}`} />
        ))}
      </span>
      <span>Back to projects</span>
    </a>
  );
}
