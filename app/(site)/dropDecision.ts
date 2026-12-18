import { gsap } from "./gsap";

/** Коли текст Decision починає проявлятися після початку падіння (с). */
const TEXT_AT = 0.3;

/**
 * Падіння крапки Question → Decision (лише картки головної). Крапка Decision
 * з'являється на місці крапки Question і одразу м'яко з'їжджає на своє місце,
 * а текст Decision проявляється, поки вона їде. Разом близько 0,7 с, без паузи.
 * question і decision: сусідні обгортки, у кожній один RoleItem.
 */
export function dropDecision(
  timeline: gsap.core.Timeline,
  decision: HTMLElement,
  startAt: number,
) {
  const from = decision.previousElementSibling?.querySelector<HTMLElement>("[aria-hidden]");
  const dot = decision.querySelector<HTMLElement>("[aria-hidden]");
  const text = dot?.parentElement?.nextElementSibling;
  if (!from || !dot || !text) {
    timeline.set(decision, { opacity: 1 }, startAt);
    return;
  }

  const distance =
    from.getBoundingClientRect().top - dot.getBoundingClientRect().top;

  gsap.set([dot, text], { opacity: 0 });
  gsap.set(dot, { y: distance });
  gsap.set(decision, { opacity: 1 });

  timeline
    .to(dot, { opacity: 1, duration: 0.12, ease: "none" }, startAt)
    .to(
      dot,
      { y: 0, duration: 0.55, ease: "sine.inOut", clearProps: "transform" },
      startAt + 0.05,
    )
    .to(
      text,
      { opacity: 1, duration: 0.4, ease: "power1.out" },
      startAt + TEXT_AT,
    );
}
