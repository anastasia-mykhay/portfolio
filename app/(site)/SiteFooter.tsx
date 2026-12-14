import { BackToTop } from "@/components/BackToTop";
import { NavLink } from "@/components/NavLink";

/**
 * Футер: імʼя, посилання та «Back to top». Бічні поля й ширина такі самі, як у hero.
 * Email тут зараз не показуємо. Компонент із захистом від ботів лишається в
 * components/FooterEmail.tsx, щоб його можна було повернути.
 */
export function SiteFooter() {
  return (
    <footer id="footer" className="bg-canvas-dark px-6 pb-6 text-text-on-dark">
      {/* До lg два ряди (імʼя знизу під другою лінією), від lg один ряд з імʼям ліворуч. */}
      <div className="mx-auto flex w-full max-w-page flex-col-reverse gap-4 border-t border-line-dark pt-4 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
        <p className="border-t border-line-dark pt-4 text-label uppercase text-text-muted-on-dark lg:border-t-0 lg:pt-0">
          Anastasiya Mykhaylovska
        </p>
        <div className="flex items-center justify-between gap-12">
          <nav aria-label="Footer">
            <ul className="flex flex-col items-start gap-2 lg:flex-row lg:gap-8">
              <li>
                <NavLink href="/#projects" placement="footer">
                  All projects
                </NavLink>
              </li>
              <li>
                <NavLink href="/about" placement="footer">
                  About me
                </NavLink>
              </li>
              <li>
                <NavLink href="/contact" placement="footer">
                  Contact
                </NavLink>
              </li>
            </ul>
          </nav>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
