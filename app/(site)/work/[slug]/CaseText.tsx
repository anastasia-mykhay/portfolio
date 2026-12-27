import Image from "next/image";
import { createElement, type ReactNode } from "react";
import type { CaseImageData, CaseNode } from "../cases";
import { screenClass } from "../screenClass";
import { isPreviewImage } from "../preview";

/* Абзаци й списки вужчі за колонку, щоб рядки легко читалися. Картинки можуть зайняти всю її ширину. */
const textWidth = "md:max-w-5/6 xl:max-w-3/4";

/*
  Розмітка Markdoc стає елементами сторінки.
  Винятки лише тут: text-step і text-body-l для заголовків, підкреслені посилання.
*/
function renderNode(node: CaseNode, key: number): ReactNode {
  if (typeof node === "string") return node;

  const children = node.children.length
    ? node.children.map(renderNode)
    : undefined;

  switch (node.name) {
    case "CaseImage": {
      const { src, alt, width, height, opaque } =
        node.attributes as CaseImageData;
      return (
        <Image
          key={key}
          data-reveal="picture"
          src={src}
          unoptimized={isPreviewImage(src)}
          alt={alt}
          width={width}
          height={height}
          sizes="(min-width: 1280px) 814px, (min-width: 1024px) 66vw, 100vw"
          className={`my-4 h-auto max-w-full ${screenClass(opaque)}`}
        />
      );
    }
    case "h2":
      return (
        <h2 key={key} data-reveal="row" className="mt-8 text-step first:mt-0">
          {children}
        </h2>
      );
    case "h3":
      return (
        <h3
          key={key}
          data-reveal="row"
          className="mt-4 text-body-l first:mt-0"
        >
          {children}
        </h3>
      );
    case "p":
      return (
        <p key={key} data-reveal="row" className={textWidth}>
          {children}
        </p>
      );
    case "blockquote":
      /* Цитата в кейсі це промпт. Лінія, мітка й текст проявляються разом, тому абзаци всередині без своєї появи. */
      return (
        <blockquote
          key={key}
          data-reveal="row"
          className={`flex flex-col gap-3 border-l border-text pl-6 ${textWidth}`}
        >
          <p className="text-label text-text-muted uppercase">Prompt</p>
          {node.children.map((child, index) =>
            typeof child !== "string" && child.name === "p" ? (
              <p key={index}>{child.children.map(renderNode)}</p>
            ) : (
              renderNode(child, index)
            ),
          )}
        </blockquote>
      );
    case "ul":
      return (
        <ul
          key={key}
          className={`flex list-disc flex-col gap-2 pl-6 ${textWidth}`}
        >
          {children}
        </ul>
      );
    case "ol":
      return (
        <ol
          key={key}
          className={`flex list-decimal flex-col gap-2 pl-6 ${textWidth}`}
        >
          {children}
        </ol>
      );
    case "a":
      return (
        <a
          key={key}
          href={String(node.attributes.href)}
          className="underline decoration-1 underline-offset-4 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-text"
        >
          {children}
        </a>
      );
    case "li":
      return (
        <li key={key} data-reveal="row">
          {children}
        </li>
      );
    default:
      /* Решта (strong, em, br та інші) лишається звичайними тегами. */
      return createElement(node.name, { key }, children);
  }
}

/** Текст і картинки кейсу однією колонкою, у тому порядку, що в адмінці. */
export function CaseText({ content }: { content: CaseNode[] }) {
  return (
    <div className="mx-auto w-full max-w-page lg:grid lg:grid-cols-12 lg:gap-x-6">
      <div className="flex flex-col items-start gap-6 lg:col-span-8 lg:col-start-3">
        {content.map(renderNode)}
      </div>
    </div>
  );
}
