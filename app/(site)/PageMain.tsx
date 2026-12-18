import { ViewTransition, type ComponentProps } from "react";

/**
 * <main> сторінки сайту разом із плавним переходом між сторінками (crossfade, 200 мс).
 * Кожна нова сторінка бере цей компонент замість звичайного <main>: інакше перехід на неї різкий.
 * ViewTransition лише запускає перехід. Розчиняється весь екран одним знімком: так між двома
 * темними сторінками не блимає світлий фон, а шапка стоїть на місці. Це налаштовано
 * в globals.css («Перехід між сторінками») і viewTransitionName в layout.tsx.
 */
export function PageMain(props: ComponentProps<"main">) {
  return (
    <ViewTransition enter="auto" exit="auto" default="none">
      <main {...props} />
    </ViewTransition>
  );
}
