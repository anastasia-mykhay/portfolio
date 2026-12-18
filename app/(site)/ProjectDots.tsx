/* Порядок такий самий, як у карток. */
const dots = [
  "bg-project-miri",
  "bg-project-studio",
  "bg-project-rentflow",
  "bg-project-sema",
];

/**
 * Чотири крапки кольорів проєктів (2 × 2) перед словом «Projects» на головній.
 * Декоративні. Лише для цього місця й лише всередині RevealSection: роблять пів
 * оберту й ростуть, коли до них догортали. Розмір росте разом із заголовком.
 */
export function ProjectDots() {
  return (
    <span
      aria-hidden="true"
      data-reveal="spin"
      className="grid shrink-0 grid-cols-2 gap-1"
    >
      {dots.map((dot) => (
        <span key={dot} className={`size-title-dot rounded-control ${dot}`} />
      ))}
    </span>
  );
}
