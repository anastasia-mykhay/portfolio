"use client";

import { useRef, type ComponentProps } from "react";
import { gsap, ScrollTrigger, useGSAP } from "./gsap";
import { animateIn, isMotionReduced, type MotionKind } from "./motion";

/* Проміжок між сусідніми елементами, що виходять разом (с). */
const LINE_GAP = 0.2;
const ROW_GAP = 0.12;

/* Що видно одразу після відкриття сторінки, чекає, поки почнеться перший екран (с). */
const OPENING_DELAY = 0.4;

/*
  Коли елемент виходить: його верх піднявся до 88% висоти екрана. Число може бути
  відʼємним: тоді елемент видно одразу, без прокрутки. Блок біля самого низу сторінки
  до 88% не дійде, тому для нього досить догортати до кінця.
*/
function revealStart(self: ScrollTrigger) {
  const top = (self.trigger?.getBoundingClientRect().top ?? 0) + window.scrollY;
  return Math.min(
    top - window.innerHeight * 0.88,
    ScrollTrigger.maxScroll(window) - 1,
  );
}

type RevealSectionProps = ComponentProps<"section"> & { as?: "section" | "div" };

/**
 * Секція, у якій елементи з data-reveal виходять по черзі, коли до них догортали.
 * Значення: вид руху з motion.ts або lines (велика фраза: кожен прямий дочірній
 * рядок виїжджає окремо; якщо рядки не блокові або їх немає, уся фраза разом).
 * Кожен елемент виходить один раз за візит на сторінку. Після повернення грає знову:
 * Next.js ховає сторінку, useGSAP прибирає анімації, а потім запускає їх знову.
 * До виходу елементи ховає правило [data-reveal] у globals.css.
 * Не став data-reveal на елемент із класами translate-*: GSAP їх перезапише.
 */
export function RevealSection({ as = "section", ...props }: RevealSectionProps) {
  const section = useRef<HTMLElement>(null);
  const Tag = as as "section";

  useGSAP(
    (_context, contextSafe) => {
      const root = section.current;
      if (!root || !contextSafe) return;

      const isReduced = isMotionReduced();
      const kinds = new Map<HTMLElement, MotionKind>();

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        // Уже видно (спрацював запасний показ із globals.css): не ховаємо знову.
        if (getComputedStyle(element).opacity === "1") {
          gsap.set(element, { opacity: 1 });
          return;
        }
        if (element.dataset.reveal !== "lines") {
          kinds.set(element, element.dataset.reveal as MotionKind);
          return;
        }
        const lines = gsap.utils.toArray<HTMLElement>(element.children);
        if (!lines.length || getComputedStyle(lines[0]).display === "inline") {
          kinds.set(element, "line-short");
          return;
        }
        gsap.set(lines, { opacity: 0 });
        gsap.set(element, { opacity: 1 });
        lines.forEach((line) => kinds.set(line, "line-short"));
      });

      root.dataset.revealReady = "";

      let delay = OPENING_DELAY;
      const reveal = contextSafe((elements: HTMLElement[]) => {
        const timeline = gsap.timeline({ delay });
        let startAt = 0;

        elements.forEach((element) => {
          // Проскочили (якір, кнопка End, повернення): уже вище екрана, показуємо без руху.
          if (element.getBoundingClientRect().bottom < 0) {
            gsap.set(element, { opacity: 1 });
            return;
          }
          const kind = kinds.get(element) ?? "row";
          animateIn(timeline, element, kind, startAt, isReduced);
          startAt += kind === "line-short" ? LINE_GAP : ROW_GAP;
        });
      });

      // Трохи чекаємо: під час переходу Next.js ще не прокрутив нову сторінку на її місце.
      gsap.delayedCall(
        0.05,
        contextSafe(() => {
          ScrollTrigger.batch([...kinds.keys()], {
            start: revealStart,
            once: true,
            onEnter: (elements) => reveal(elements as HTMLElement[]),
          });
          gsap.delayedCall(0.2, () => {
            delay = 0;
          });
        }),
      );

      return () => {
        delete root.dataset.revealReady;
      };
    },
    { scope: section },
  );

  return <Tag ref={section} {...props} />;
}
