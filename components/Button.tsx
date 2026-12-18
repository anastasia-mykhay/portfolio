import { useId } from "react";

type ButtonProps = {
  /** Текст кнопки: називає дію, наприклад «Discuss your project». */
  children: string;
  /** primary: заливка accent, головна дія. secondary: без заливки, лише межа. */
  variant?: "primary" | "secondary";
  /** md: звичайний. lg: великий. */
  size?: "md" | "lg";
  /** Фон, на якому стоїть кнопка: від нього залежать кольори, hover і контур фокуса. */
  background?: "light" | "dark";
  /** Адреса. З нею кнопка стає посиланням. */
  href?: string;
  /** Тип кнопки без href. */
  type?: "button" | "submit";
  /** Дія по клацанню. Передається лише з клієнтського компонента. */
  onClick?: () => void;
  /** Вимкнена кнопка: лишається у фокусі (aria-disabled) і показує пояснення. */
  disabled?: boolean;
  /** Пояснення під вимкненою кнопкою: чому вона не працює і що зробити. Порожній рядок прибирає його, коли причину вже називає текст кнопки («Sending…»). */
  disabledHint?: string;
};

const base =
  "inline-flex items-center justify-center rounded-control border text-center uppercase no-underline transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 motion-reduce:transition-none";

/* Натискання: ледь стискається й темнішає одразу, а повертається плавно: так видно й швидкий клік. Вимкнена кнопка цього не робить, зі зменшеним рухом теж. */
const pressed = "active:scale-97 active:duration-0 motion-reduce:active:scale-100";

const sizeClasses = {
  md: "px-4 py-2 text-label",
  lg: "px-6 py-3 text-body",
};

const backgrounds = {
  dark: {
    /* Колір контуру стоїть завжди, тому на фокус контур видно одразу, без переходу. */
    focus: "outline-text-on-dark",
    primary:
      "border-accent bg-accent text-text hover:border-accent-hover hover:bg-accent-hover hover:text-text-on-dark active:border-accent-pressed active:bg-accent-pressed active:text-text-on-dark",
    secondary:
      "border-text-muted-on-dark text-text-on-dark hover:border-accent hover:text-accent",
    disabledPrimary: "border-line-dark bg-line-dark text-text-muted-on-dark",
    disabledSecondary: "border-line-dark text-text-muted-on-dark",
    hint: "text-text-muted-on-dark",
  },
  light: {
    focus: "outline-text",
    primary:
      "border-text-muted bg-accent text-text hover:border-canvas-dark hover:bg-canvas-dark hover:text-text-on-dark",
    secondary: "border-text-muted text-text hover:bg-accent",
    disabledPrimary: "border-line bg-line text-text-muted",
    disabledSecondary: "border-line text-text-muted",
    hint: "text-text-muted",
  },
};

/** Кнопка дизайн-системи: основна або другорядна, для темного й світлого фону. */
export function Button({
  children,
  variant = "primary",
  size = "md",
  background = "light",
  href,
  type = "button",
  onClick,
  disabled = false,
  disabledHint = "This action is not available yet.",
}: ButtonProps) {
  const hintId = useId();
  const colors = backgrounds[background];
  const shared = `${base} ${sizeClasses[size]} ${colors.focus}`;

  /* Вимкнена кнопка завжди <button type="button"> без дії: вона нікуди не веде й нічого не надсилає. */
  if (disabled) {
    const look =
      variant === "primary" ? colors.disabledPrimary : colors.disabledSecondary;
    return (
      <span className="inline-flex flex-col items-center gap-2">
        <button
          type="button"
          aria-disabled="true"
          aria-describedby={disabledHint ? hintId : undefined}
          className={`${shared} ${look} cursor-not-allowed`}
        >
          {children}
        </button>
        {disabledHint && (
          <span id={hintId} className={`text-center text-small ${colors.hint}`}>
            {disabledHint}
          </span>
        )}
      </span>
    );
  }

  const className = `${shared} ${pressed} ${colors[variant]}`;

  if (href) {
    return (
      <a href={href} onClick={onClick} className={className}>
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${className} cursor-pointer`}
    >
      {children}
    </button>
  );
}
