import { Button } from "@/components/Button";
import { NavLink } from "@/components/NavLink";

/**
 * Шапка сайту: імʼя, меню й кнопка. Бічні поля й ширина такі самі, як у hero.
 * Підключає її лише app/layout.tsx. Посилання пишемо як «/#…», щоб вони
 * працювали з будь-якої сторінки.
 */
export function SiteHeader() {
  return (
    <div className="bg-canvas-dark px-6 pt-8 text-text-on-dark">
      {/* Якщо меню не вміщується поруч з імʼям, воно лишається зверху, а імʼя переходить нижче (wrap-reverse, тому items-end вирівнює по верху). */}
      <header className="mx-auto flex w-full max-w-page flex-wrap-reverse items-end justify-between gap-6">
        <p className="flex flex-col text-label uppercase">
          <span>Anastasiya</span>
          <span>Mykhaylovska</span>
        </p>
        <nav
          aria-label="Main"
          className="ml-auto flex flex-wrap items-center justify-end gap-x-8 gap-y-6"
        >
          <NavLink href="/#projects">Projects</NavLink>
          <NavLink href="/#about">About me</NavLink>
          <NavLink href="/#contact">Contact</NavLink>
          {/* -my-2: кнопка вища за посилання, але не зсуває меню вниз. */}
          <div className="-my-2">
            <Button href="/#contact" background="dark">
              Discuss your project
            </Button>
          </div>
        </nav>
      </header>
    </div>
  );
}
