import { gsap } from "./gsap";

/*
  Як виходить кожен вид елемента: звідки зсувається, скільки триває рух
  і скільки проявляється (с). Проявляється швидше, ніж рухається, щоб було видно сам рух.
*/
const MOTION = {
  line: { x: "-35vw", duration: 0.9, fade: 0.25, ease: "power2.out" }, // рядок заголовка, лише головна
  "line-short": { x: -150, duration: 1, fade: 0.35, ease: "power3.out" }, // те саме, але коротким шляхом
  text: { y: 18, duration: 0.6, fade: 0.6, ease: "power3.out" }, // текст на першому екрані
  row: { y: 24, duration: 0.6, fade: 0.4, ease: "power3.out" }, // малий заголовок, текст або рядок при скролі
  picture: { y: 40, duration: 0.8, fade: 0.8, ease: "power3.out" }, // картинка або картка
  rule: { scaleX: 0, duration: 0.8, fade: 0.1, ease: "power3.out" }, // лінія малюється зліва направо
  fade: { duration: 0.6, fade: 0.6, ease: "power3.out" }, // лише проявляється
};

export type MotionKind = keyof typeof MOTION;

/* Зменшений рух: усе лише проявляється на місці, за однаковий час. */
const REDUCED_FADE = 0.6;

export function isMotionReduced() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Додає в timeline вихід одного елемента, що починається в момент startAt (с). */
export function animateIn(
  timeline: gsap.core.Timeline,
  element: HTMLElement,
  kind: MotionKind,
  startAt: number,
  isReduced: boolean,
) {
  const { duration, fade, ease, ...from } = MOTION[kind];

  timeline.fromTo(
    element,
    { opacity: 0 },
    { opacity: 1, duration: isReduced ? REDUCED_FADE : fade, ease },
    startAt,
  );

  if (isReduced) return;
  timeline.fromTo(
    element,
    { x: 0, y: 0, scaleX: 1, ...from },
    { x: 0, y: 0, scaleX: 1, duration, ease, clearProps: "transform" },
    startAt,
  );
}
