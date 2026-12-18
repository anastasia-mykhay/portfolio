type DrawnLineProps = {
  /** Край блоку, на якому стоїть лінія. Блок має relative і прозору межу border-transparent з того самого боку. */
  side: "top" | "bottom";
  /** Темний фон canvas-dark. */
  isOnDark?: boolean;
};

/** Розділювач 1 px, який малюється зліва направо, коли до нього догортали. Лише всередині RevealSection. */
export function DrawnLine({ side, isOnDark = false }: DrawnLineProps) {
  return (
    <span
      aria-hidden="true"
      data-reveal="rule"
      className={`absolute inset-x-0 h-px origin-left ${
        side === "top" ? "bottom-full" : "top-full"
      } ${isOnDark ? "bg-line-dark" : "bg-line"}`}
    />
  );
}
