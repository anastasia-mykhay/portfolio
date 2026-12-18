"use client";

import { useRef, type ComponentProps } from "react";
import { gsap, useGSAP } from "./gsap";
import {
  animateIn,
  isMotionReduced,
  onPageShown,
  type MotionKind,
} from "./motion";

/**
 * Перший екран сторінки: секція, у якій елементи з data-enter виходять по черзі.
 * data-enter: вид руху з motion.ts; data-enter-at: коли починати, у секундах.
 * Увесь вихід до 1,5 с. Грає щоразу, коли сторінку відкрито, також після повернення:
 * Next.js ховає сторінку, useGSAP прибирає анімації, а потім запускає їх знову.
 * До початку елементи ховає правило [data-enter] у globals.css.
 * Не став data-enter на елемент із класами translate-*: GSAP їх перезапише.
 */
export function FirstScreen(props: ComponentProps<"section">) {
  const section = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const isReduced = isMotionReduced();
      const timeline = gsap.timeline({ paused: true });

      gsap.utils.toArray<HTMLElement>("[data-enter]").forEach((element) => {
        animateIn(
          timeline,
          element,
          element.dataset.enter as MotionKind,
          Number(element.dataset.enterAt ?? 0),
          isReduced,
        );
      });

      return onPageShown(() => timeline.play());
    },
    { scope: section },
  );

  return <section ref={section} {...props} />;
}
