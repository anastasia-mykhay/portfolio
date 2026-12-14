"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { Button } from "@/components/Button";
import { NavLink } from "@/components/NavLink";

const MENU_ID = "site-menu";

/* Projects це розділ головної, тому поточним не позначається. */
const links = [
  { label: "Projects", href: "/#projects" },
  { label: "About me", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/** Іконка кнопки меню: три лінії, а коли меню відкрите, хрестик. */
function MenuIcon({ isOpen }: { isOpen: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className="size-6"
    >
      <path
        d={isOpen ? "M5 5l14 14M19 5L5 19" : "M3 6h18M3 12h18M3 18h18"}
      />
    </svg>
  );
}

type SiteHeaderProps = {
  /** Адреси (slug) опублікованих кейсів: на їхніх сторінках шапка не показується. */
  caseSlugs: string[];
};

function DiscussButton() {
  return (
    <Button href="/#contact" background="dark">
      Discuss your project
    </Button>
  );
}

/**
 * Шапка сайту: імʼя, меню й кнопка. Бічні поля й ширина такі самі, як у hero.
 * Підключає її лише app/(site)/layout.tsx. До lg посилання сховані за кнопкою меню.
 * На сторінках опублікованих кейсів шапки немає, а на «не знайдено» за адресою /work/… вона є.
 * Опис: docs/layout.md.
 */
export function SiteHeader({ caseSlugs }: SiteHeaderProps) {
  const pathname = usePathname();
  const [menu, setMenu] = useState({ pathname, isOpen: false });
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Адреса змінилась: меню закривається.
  if (menu.pathname !== pathname) setMenu({ pathname, isOpen: false });
  const isOpen = menu.isOpen && menu.pathname === pathname;

  useEffect(() => {
    if (!isOpen) return;

    const close = () => setMenu({ pathname, isOpen: false });
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      close();
      menuButtonRef.current?.focus();
    };

    document.addEventListener("keydown", handleKeyDown);
    // «Назад» і «Вперед» у межах однієї сторінки змінюють лише частину після #.
    window.addEventListener("popstate", close);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("popstate", close);
    };
  }, [isOpen, pathname]);

  // Натиск на будь-яке посилання закриває меню, навіть якщо адреса не змінюється.
  function handleClick(event: MouseEvent) {
    if ((event.target as Element).closest("a"))
      setMenu({ pathname, isOpen: false });
  }

  if (caseSlugs.some((slug) => pathname === `/work/${slug}`)) return null;

  return (
    /* relative: від цієї смуги на всю ширину вікна рахується випадне меню. */
    <div className="relative bg-canvas-dark px-6 pt-8 text-text-on-dark">
      <header
        id="nav"
        onClick={handleClick}
        className="mx-auto flex w-full max-w-page items-center justify-between gap-6 lg:items-start"
      >
        {/* Імʼя ніколи не підкреслюється, тому на головній поточний пункт не позначений. */}
        <NavLink href="/">
          <span className="block">Anastasiya</span>{" "}
          <span className="block">Mykhaylovska</span>
        </NavLink>
        <nav aria-label="Main" className="flex items-center gap-6 lg:gap-8">
          {/* Кнопка є двічі, щоб порядок Tab збігався з видимим: тут від md до lg (перед кнопкою меню), нижче від lg (після посилань). */}
          <div className="hidden md:block lg:hidden">
            <DiscussButton />
          </div>
          {/* -mr-3: правий край іконки на рівні правого краю вмісту, а зона натискання 48 px. */}
          <button
            ref={menuButtonRef}
            type="button"
            aria-label="Menu"
            aria-expanded={isOpen}
            aria-controls={MENU_ID}
            onClick={() => setMenu({ pathname, isOpen: !isOpen })}
            className="-mr-3 cursor-pointer p-3 text-text-on-dark hover:text-link-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-on-dark lg:hidden"
          >
            <MenuIcon isOpen={isOpen} />
          </button>
          {/* До lg випадне меню поверх сторінки (pt-4: проміжок під верхнім рядком), від lg посилання в ряд. */}
          <ul
            id={MENU_ID}
            className={`absolute inset-x-0 top-full z-20 border-b border-line-dark bg-canvas-dark px-6 py-4 lg:static lg:flex lg:items-center lg:gap-8 lg:border-b-0 lg:p-0 ${
              isOpen ? "block" : "hidden"
            }`}
          >
            {links.map((link) => (
              <li
                key={link.href}
                className="border-t border-line-dark lg:border-t-0"
              >
                <NavLink
                  href={link.href}
                  current={pathname === link.href}
                  placement="menu"
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
          {/* -my-2: кнопка вища за посилання, але не зсуває меню вниз. */}
          <div className="-my-2 hidden lg:block">
            <DiscussButton />
          </div>
        </nav>
      </header>
    </div>
  );
}
