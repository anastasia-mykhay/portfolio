import Link from "next/link";
import type { ReactNode } from "react";

type NavLinkProps = {
  /** Текст посилання. Імʼя в меню передають двома рядками (два span із класом block). */
  children: ReactNode;
  /** Адреса, куди веде посилання, наприклад «/about». */
  href: string;
  /** Поточна сторінка: лінія кольору accent під словом і aria-current="page". */
  current?: boolean;
  /** Де стоїть посилання, від цього залежить зона натискання. inline: без полів. menu: до lg на всю ширину з полями 12 px зверху й знизу, від lg поля 4 px з усіх боків, які не зсувають сусідів. footer: поля 8 px. */
  placement?: "inline" | "menu" | "footer";
};

const placementClasses = {
  inline: "",
  /* Від lg: поле p-1 робить зону натискання не нижчою за 24 px, -m-1 повертає
     місце, а контур фокуса без відступу лишається там, де був. */
  menu: "block py-3 lg:-m-1 lg:p-1 lg:focus-visible:outline-offset-0",
  footer: "block py-2",
};

/** Посилання меню в шапці й футері сайту. Лише для темного фону canvas-dark. */
export function NavLink({
  children,
  href,
  current = false,
  placement = "inline",
}: NavLinkProps) {
  /*
    Для якорів («#…» і «/#…») беремо звичайний <a>. Link прокручує лише тоді,
    коли частина адреси після # змінюється, тому повторний клік нічого не робив.
  */
  const Anchor = /^\/?#/.test(href) ? "a" : Link;

  return (
    <Anchor
      href={href}
      aria-current={current ? "page" : undefined}
      className={`text-label uppercase text-text-on-dark hover:text-link-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-text-on-dark ${
        current
          ? "underline decoration-accent decoration-2 underline-offset-8"
          : "no-underline"
      } ${placementClasses[placement]}`}
    >
      {children}
    </Anchor>
  );
}
