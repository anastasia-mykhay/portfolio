import { readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { createReader } from "@keystatic/core/reader";
import Markdoc, {
  type Config,
  type Node,
  type RenderableTreeNode,
} from "@markdoc/markdoc";
import { cacheLife } from "next/cache";
import sharp from "sharp";
import keystaticConfig from "@/keystatic.config";

/*
  Кейси з Keystatic для /work і /work/[slug]. Чернетки відсіюються тут, в одному
  місці: жодна сторінка не отримує їх узагалі.
*/

const CONTENT_DIRECTORY = join(process.cwd(), "content/work");
const IMAGES_DIRECTORY = join(process.cwd(), "public/images/work");
const IMAGES_PATH = "/images/work/";

/** Картинка зі справжніми розмірами файлу, тому next/image її не обрізає. */
export type CaseImageData = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /**
   * false, якщо у файлі є прозорі пікселі: заокруглення й тінь уже намальовані
   * в самій картинці, тому сайт своїх не додає (див. screenClass).
   */
  opaque: boolean;
};

/** Вузол тексту кейсу: рядок або елемент (тег чи CaseImage). */
export type CaseNode =
  | string
  | {
      name: string;
      attributes: Record<string, unknown>;
      children: CaseNode[];
    };

export type Case = {
  slug: string;
  name: string;
  subtitle: string;
  /** Частини верхнього рядка картки: Concept, формат, рік. Порожніх немає, між ними лише проміжок. */
  labels: string[];
  role: string;
  description: string;
  question: string;
  decision: string;
  tags: string[];
  /** Поле «Project color». За ним картка головної знаходить свій кейс. */
  color: keyof typeof fills;
  /** Повний клас заливки, щоб Tailwind його побачив. */
  fill: string;
  cover: CaseImageData | null;
  /** Поле «Share image (OG)»: картинка посилання на кейс. */
  shareImage: CaseImageData | null;
  /** Текст і картинки кейсу в порядку з адмінки. Порожній текст: порожній масив. */
  content: CaseNode[];
};

const fills = {
  miri: "bg-project-miri",
  rentflow: "bg-project-rentflow",
  studio: "bg-project-studio",
  sema: "bg-project-sema",
};

/** Немає адреси або файлу: null, і картинка просто не показується. */
async function readImage(
  src: string | null | undefined,
  alt: string,
): Promise<CaseImageData | null> {
  if (!src?.startsWith(IMAGES_PATH)) return null;
  try {
    const file = join(
      IMAGES_DIRECTORY,
      decodeURIComponent(src.slice(IMAGES_PATH.length)),
    );
    const image = sharp(file);
    const { autoOrient } = await image.metadata();
    const { isOpaque } = await image.stats();
    return {
      src,
      alt,
      width: autoOrient.width,
      height: autoOrient.height,
      opaque: isOpaque,
    };
  } catch (error) {
    console.error(`Case image is missing or broken: ${src}`, error);
    return null;
  }
}

/** Обгортки, які можуть стояти навколо картинки: жирний, курсив, закреслений. */
const IMAGE_WRAPPERS = new Set(["strong", "em", "s"]);

/**
 * Лише картинки (навіть загорнуті в жирний чи курсив), переноси й пробіли:
 * самі картинки без обгорток. Є хоч якийсь текст: null.
 */
function onlyImages(
  children: RenderableTreeNode[],
): RenderableTreeNode[] | null {
  const images: RenderableTreeNode[] = [];
  for (const child of children) {
    if (child === null) continue;
    if (typeof child === "string") {
      if (child.trim() !== "") return null;
      continue;
    }
    if (!Markdoc.Tag.isTag(child)) return null;
    if (child.name === "CaseImage") images.push(child);
    else if (child.name === "br") continue;
    else if (IMAGE_WRAPPERS.has(child.name)) {
      const inner = onlyImages(child.children);
      if (!inner) return null;
      images.push(...inner);
    } else return null;
  }
  return images;
}

/** Розмітка тексту кейсу: картинки отримують розміри, а абзац лише з картинок стає самими картинками. */
async function readContent(node: Node): Promise<CaseNode[]> {
  const images = new Map<string, CaseImageData | null>();
  for (const child of node.walk()) {
    const src = child.type === "image" ? child.attributes.src : null;
    if (src && !images.has(src)) images.set(src, await readImage(src, ""));
  }

  const config: Config = {
    nodes: {
      document: { render: "article" },
      image: {
        transform(image) {
          const data = images.get(image.attributes.src);
          if (!data) return null;
          const alt = image.attributes.alt ?? "";
          return new Markdoc.Tag("CaseImage", { ...data, alt });
        },
      },
      paragraph: {
        transform(paragraph, transformConfig) {
          const children = paragraph
            .transformChildren(transformConfig)
            .filter((child) => child !== null);
          const images = onlyImages(children);
          if (images) return images;
          return new Markdoc.Tag("p", {}, children);
        },
      },
    },
  };

  const tree = Markdoc.transform(node, config);
  if (!Markdoc.Tag.isTag(tree)) return [];
  // Кеш приймає лише прості обʼєкти, а не екземпляри класу Tag.
  return JSON.parse(JSON.stringify(tree.children));
}

/*
  Час останньої зміни файлів. Це частина ключа кешу: після збереження
  в адмінці сторінка одразу показує нові дані.
*/
function contentVersion() {
  return [CONTENT_DIRECTORY, IMAGES_DIRECTORY]
    .flatMap((directory) =>
      readdirSync(directory, { recursive: true, encoding: "utf8" }).map(
        (file) => `${file}:${statSync(join(directory, file)).mtimeMs}`,
      ),
    )
    .join("|");
}

async function readPublishedCases(version: string): Promise<Case[]> {
  "use cache";
  cacheLife("max");
  void version;

  const reader = createReader(process.cwd(), keystaticConfig);
  const entries = await reader.collections.work.all();
  const published = entries
    .filter(({ entry }) => !entry.draft)
    .sort(
      (a, b) =>
        a.entry.order - b.entry.order || a.slug.localeCompare(b.slug, "en"),
    );

  return Promise.all(
    published.map(async ({ slug, entry }) => ({
      slug,
      name: entry.name,
      subtitle: entry.subtitle,
      labels: ["Concept", entry.format, String(entry.year ?? "")].filter(
        Boolean,
      ),
      role: entry.role,
      description: entry.description,
      question: entry.question,
      decision: entry.decision,
      tags: [...entry.tags],
      color: entry.color,
      fill: fills[entry.color],
      cover: await readImage(entry.cover, entry.coverAlt),
      shareImage: await readImage(entry.ogImage, ""),
      content: await readContent(
        // У Keystatic своя версія Markdoc: типи різні, а дерево тексту однакове.
        (await entry.content()).node as unknown as Node,
      ),
    })),
  );
}

/** Лише опубліковані кейси, за полем «Order on the site». */
export async function getPublishedCases(): Promise<Case[]> {
  return readPublishedCases(contentVersion());
}
