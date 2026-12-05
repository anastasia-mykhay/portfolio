import { BackToTop } from "@/components/BackToTop";

/**
 * Футер: імʼя та «Back to top». Бічні поля й ширина такі самі, як у hero.
 * Email тут зараз не показуємо. Компонент із захистом від ботів лишається в
 * components/FooterEmail.tsx, щоб його можна було повернути.
 */
export function SiteFooter() {
  return (
    <footer className="bg-canvas-dark px-6 pb-6 text-text-on-dark">
      <div className="mx-auto flex w-full max-w-page flex-wrap items-center justify-between gap-6 border-t border-line-dark pt-4">
        <p className="text-label uppercase text-text-muted-on-dark">
          Anastasiya Mykhaylovska
        </p>
        <BackToTop />
      </div>
    </footer>
  );
}
