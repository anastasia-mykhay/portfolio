"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Найбільший нахил біля краю скріншота, у градусах. */
const MAX_TILT = 3.5;

type ScreenTiltProps = {
  children: ReactNode;
  className?: string;
  /** Картка веде на кейс: при натисканні скріншот ледь стискається. */
  isClickable: boolean;
};

/**
 * Обгортка скріншота в картці кейсу: картинка нахиляється за мишею, коли курсор над нею.
 * Лише для пристроїв з мишею й не при зменшеному русі. Без GSAP: нахил рахує цей код,
 * а плавність дають переходи Tailwind. Картка (article) має клас group.
 */
export function ScreenTilt({
  children,
  className = "",
  isClickable,
}: ScreenTiltProps) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const image = box.current?.querySelector("img");
    /* Слухаємо картку, а не картинку: посилання «View case» накриває всю картку й забирає події миші. */
    const card = box.current?.closest("article");
    if (!image || !card) return;

    const canTilt = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );

    function reset() {
      if (!image) return;
      delete image.dataset.tilting;
      image.style.transform = "";
    }

    function tilt(event: PointerEvent) {
      if (!box.current || !image) return;
      if (event.pointerType !== "mouse" || !canTilt.matches) return reset();

      /* Місце картинки без нахилу: інакше край «тікав» би з-під курсора. */
      const area = box.current.getBoundingClientRect();
      const left = area.left + image.offsetLeft - box.current.offsetLeft;
      const top = area.top + image.offsetTop - box.current.offsetTop;
      const x = (event.clientX - left) / image.offsetWidth;
      const y = (event.clientY - top) / image.offsetHeight;
      if (x < 0 || x > 1 || y < 0 || y > 1) return reset();

      const turnX = (0.5 - y) * 2 * MAX_TILT;
      const turnY = (x - 0.5) * 2 * MAX_TILT;
      image.dataset.tilting = "";
      image.style.transform = `perspective(1100px) rotateX(${turnX.toFixed(2)}deg) rotateY(${turnY.toFixed(2)}deg)`;
    }

    card.addEventListener("pointermove", tilt);
    card.addEventListener("pointerleave", reset);
    return () => {
      card.removeEventListener("pointermove", tilt);
      card.removeEventListener("pointerleave", reset);
      reset();
    };
  }, []);

  return (
    <div
      ref={box}
      className={`*:transition *:duration-500 *:ease-out *:data-tilting:duration-200 motion-reduce:*:transition-none ${
        isClickable
          ? "group-active:*:scale-98 motion-reduce:group-active:*:scale-100"
          : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
