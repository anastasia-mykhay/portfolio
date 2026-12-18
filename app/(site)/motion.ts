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
  spin: { rotation: -180, scale: 0.4, duration: 1.1, fade: 1.1, ease: "power3.out" }, // чотири крапки біля «Projects»
  rule: { scaleX: 0, scaleY: 1, duration: 0.8, fade: 0.1, ease: "power3.out" }, // лінія малюється зліва направо
  fade: { duration: 0.6, fade: 0.6, ease: "power3.out" }, // лише проявляється
};

export type MotionKind = keyof typeof MOTION;

/* Місце, де кожен рух закінчується. */
const REST = { x: 0, y: 0, rotation: 0, scale: 1 };

/* Зменшений рух: усе лише проявляється на місці, за однаковий час. */
const REDUCED_FADE = 0.6;

/* Після переходу з іншої сторінки рух чекає, поки crossfade майже проявить нову (с). */
const CROSSFADE_WAIT = 0.1;

/* Чи показували вже якусь сторінку від завантаження вкладки: перша відкривається без crossfade. */
let hasShownPage = false;

/**
 * Запускає рух сторінки, лише коли її справді видно. Під час переходу браузер ненадовго
 * не малює кадри, а час GSAP іде далі: без цього початок виїзду заголовка губиться.
 * Повертає функцію, яка скасовує запуск.
 */
export function onPageShown(start: () => void) {
  const wait = hasShownPage ? CROSSFADE_WAIT : 0;
  let delayed: gsap.core.Tween | undefined;
  let frame = requestAnimationFrame(() => {
    frame = requestAnimationFrame(() => {
      hasShownPage = true;
      delayed = gsap.delayedCall(wait, start);
    });
  });

  return () => {
    cancelAnimationFrame(frame);
    delayed?.kill();
  };
}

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
    { ...REST, ...from },
    { ...REST, duration, ease, clearProps: "transform" },
    startAt,
  );
}
