import { readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { createReader } from "@keystatic/core/reader";
import { createGitHubReader } from "@keystatic/core/reader/github";
import Markdoc, {
  type Config,
  type Node,
  type RenderableTreeNode,
} from "@markdoc/markdoc";
import { cacheLife } from "next/cache";
import { cache } from "react";
import sharp from "sharp";
import keystaticConfig from "@/keystatic.config";
import {
  fetchRepoFile,
  getPreview,
  PREVIEW_BRANCH,
  PREVIEW_IMAGE_PATH,
  type PreviewSource,
} from "./preview";

/*
  Кейси з Keystatic для /work і /work/[slug]. Чернетки відсіюються тут, в одному
  місці: жодна сторінка не отримує їх узагалі.
  Виняток: режим превʼю з перевіреним входом у Keystatic (див. preview.ts).
  Тоді кейси, чернетки теж, читаються без кешу прямо з GitHub (гілка main),
  а під час npm run dev з локальних файлів.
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
  /** Частини верхнього рядка картки: статус (Concept або Live), формат, рік. Порожніх немає, між ними лише проміжок. */
  labels: string[];
  role: string;
  description: string;
  question: string;
  decision: string;
  tags: string[];
  /** Поле «Project color». За ним рейка головної фарбує крапку. */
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
  /* Кейс про цей сайт: колір самого сайту, а не проєкту. Виняток лише для нього. */
  portfolio: "bg-accent",
};

/** Перше слово верхнього рядка картки: поле «Status». */
const statusLabels = {
  concept: "Concept",
  live: "Live",
};

/**
 * Звідки беруться файли картинок кейсів.
 * read: файл за шляхом від теки public/images/work (шлях на диску або байти; немає: null).
 * src: адреса картинки для сторінки.
 */
type ImageFiles = {
  read(path: string): Promise<string | Buffer | null>;
  src(src: string): string;
};

/** Файли сайту з public/images/work. */
const localImages: ImageFiles = {
  read: async (path) => join(IMAGES_DIRECTORY, path),
  src: (src) => src,
};

/**
 * Превʼю з GitHub: файли з репозиторію, бо нових картинок ще немає в деплої.
 * На сторінку вони йдуть через /api/preview/image/, який теж перевіряє вхід.
 */
function gitHubImages(repo: string, token: string): ImageFiles {
  return {
    read: (path) => fetchRepoFile(repo, token, `public/images/work/${path}`),
    src: (src) => PREVIEW_IMAGE_PATH + src.slice(IMAGES_PATH.length),
  };
}

/** Немає адреси або файлу: null, і картинка просто не показується. */
async function readImage(
  src: string | null | undefined,
  alt: string,
  files: ImageFiles,
): Promise<CaseImageData | null> {
  if (!src?.startsWith(IMAGES_PATH)) return null;
  try {
    const file = await files.read(
      decodeURIComponent(src.slice(IMAGES_PATH.length)),
    );
    if (file === null) throw new Error("The file is not in the repository.");
    const image = sharp(file);
    const { autoOrient } = await image.metadata();
    const { isOpaque } = await image.stats();
    return {
      src: files.src(src),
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
async function readContent(
  node: Node,
  files: ImageFiles,
): Promise<CaseNode[]> {
  const images = new Map<string, CaseImageData | null>();
  for (const child of node.walk()) {
    const src = child.type === "image" ? child.attributes.src : null;
    if (src && !images.has(src))
      images.set(src, await readImage(src, "", files));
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

/** Кейси з файлів проєкту. */
const localReader = () => createReader(process.cwd(), keystaticConfig);

/** Читач Keystatic: з файлів проєкту або з GitHub, вигляд даних однаковий. */
type Reader = Pick<ReturnType<typeof localReader>, "collections">;

/**
 * Кейси з адмінки за полем «Order on the site», з розмірами й прозорістю
 * картинок. withDrafts: чернетки теж (лише в превʼю).
 */
async function readCases(
  reader: Reader,
  files: ImageFiles,
  withDrafts: boolean,
): Promise<Case[]> {
  const entries = await reader.collections.work.all();
  const published = entries
    .filter(({ entry }) => withDrafts || !entry.draft)
    .sort(
      (a, b) =>
        a.entry.order - b.entry.order || a.slug.localeCompare(b.slug, "en"),
    );

  return Promise.all(
    published.map(async ({ slug, entry }) => ({
      slug,
      name: entry.name,
      subtitle: entry.subtitle,
      labels: [
        statusLabels[entry.status],
        entry.format,
        String(entry.year ?? ""),
      ].filter(Boolean),
      role: entry.role,
      description: entry.description,
      question: entry.question,
      decision: entry.decision,
      tags: [...entry.tags],
      color: entry.color,
      fill: fills[entry.color],
      cover: await readImage(entry.cover, entry.coverAlt, files),
      shareImage: await readImage(entry.ogImage, "", files),
      content: await readContent(
        // У Keystatic своя версія Markdoc: типи різні, а дерево тексту однакове.
        (await entry.content()).node as unknown as Node,
        files,
      ),
    })),
  );
}

async function readPublishedCases(version: string): Promise<Case[]> {
  "use cache";
  cacheLife("max");
  void version;

  return readCases(
    localReader(),
    localImages,
    false,
  );
}

/** Превʼю: чернетки теж, на кожному запиті свіжі дані без кешу. */
function readPreviewCases(preview: PreviewSource): Promise<Case[]> {
  if (preview.kind === "local") {
    return readCases(
      localReader(),
      localImages,
      true,
    );
  }
  const { repo, token } = preview;
  return readCases(
    createGitHubReader(keystaticConfig, { repo, ref: PREVIEW_BRANCH, token }),
    gitHubImages(repo, token),
    true,
  );
}

/*
  Один запит сторінки звертається до кейсів кілька разів (layout, назва сторінки,
  сама сторінка). У превʼю кешу немає, тому без cache() кейси й картинки
  читалися б з GitHub щоразу заново. cache() читає їх один раз на запит.
*/
const readCasesForRequest = cache(async (atBuild: boolean) => {
  const preview = atBuild ? null : await getPreview();
  if (preview) return readPreviewCases(preview);
  return readPublishedCases(contentVersion());
});

/**
 * Лише опубліковані кейси, за полем «Order on the site».
 * У режимі превʼю з перевіреним входом ще й чернетки, свіжі з GitHub.
 * atBuild: для generateStaticParams. Він працює під час збірки без відвідувача,
 * тож превʼю там немає й перевіряти його не можна (Next.js забороняє draftMode()).
 */
export async function getPublishedCases({
  atBuild = false,
}: { atBuild?: boolean } = {}): Promise<Case[]> {
  return readCasesForRequest(atBuild);
}
