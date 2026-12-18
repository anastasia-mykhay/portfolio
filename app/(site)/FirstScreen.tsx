"use client";

import { useRef, type ComponentProps } from "react";
import { gsap, useGSAP } from "./gsap";

/*
  Як виходить кожен вид елемента: звідки зсувається, скільки триває рух
  і скільки проявляється (с). Рядок заголовка проявляється швидко, щоб було видно сам рух.
*/
const MOTION = {
  line: { x: "-35vw", y: 0, duration: 0.9, fade: 0.25, ease: "power2.out" }, // рядок заголовка
  "line-short": { x: -150, y: 0, duration: 1, fade: 0.35, ease: "power3.out" }, // те саме, але коротким шляхом
  text: { x: 0, y: 18, duration: 0.6, fade: 0.6, ease: "power3.out" }, // текст і дрібні рядки
  picture: { x: 0, y: 40, duration: 0.8, fade: 0.8, ease: "power3.out" }, // картинка або картка
  fade: { x: 0, y: 0, duration: 0.6, fade: 0.6, ease: "power3.out" }, // лише проявляється
};

/* Зменшений рух: усе лише проявляється, за однаковий час. */
const REDUCED_FADE = 0.6;

/**
 * Перший екран сторінки: секція, у якій елементи з data-enter виходять по черзі.
 * data-enter: вид руху (line, line-short, text, picture, fade); data-enter-at: коли починати, у секундах.
 * Увесь вихід до 1,5 с. Грає щоразу, коли сторінку відкрито, також після повернення:
 * Next.js ховає сторінку, useGSAP прибирає анімації, а потім запускає їх знову.
 * До початку елементи ховає правило [data-enter] у globals.css.
 * Не став data-enter на елемент із класами translate-*: GSAP їх перезапише.
 */
export function FirstScreen(props: ComponentProps<"section">) {
  const section = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // Зменшений рух: елементи проявляються на місці, без зсуву.
      const isReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      const timeline = gsap.timeline();

      gsap.utils.toArray<HTMLElement>("[data-enter]").forEach((element) => {
        const { x, y, duration, fade, ease } =
          MOTION[element.dataset.enter as keyof typeof MOTION];
        const startAt = Number(element.dataset.enterAt ?? 0);

        timeline.fromTo(
          element,
          { opacity: 0 },
          { opacity: 1, duration: isReduced ? REDUCED_FADE : fade, ease },
          startAt,
        );

        if (!isReduced) {
          timeline.fromTo(
            element,
            { x, y },
            { x: 0, y: 0, duration, ease, clearProps: "transform" },
            startAt,
          );
        }
      });
    },
    { scope: section },
  );

  return <section ref={section} {...props} />;
}
