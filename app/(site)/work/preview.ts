import { cookies, draftMode } from "next/headers";
import { cache } from "react";
import keystaticConfig from "@/keystatic.config";

/*
  Превʼю кейсів: з адмінки Keystatic відкриваю кейс на сайті й бачу чернетки та
  зміни, яких ще немає в деплої. Відвідувачі цього не бачать.

  Режим превʼю = draft mode Next.js (cookie __prerender_bypass) + вхід у Keystatic.
  Вхід перевіряємо на кожному запиті: cookie keystatic-gh-access-token, яку
  Keystatic ставить після входу через GitHub, і право запису в репозиторій.
  Без перевіреного входу сайт показує лише опубліковане, як звичайному відвідувачу.
*/

const storage = keystaticConfig.storage;

/** Репозиторій кейсів і гілка, з якої превʼю читає дані. Гілок ми не створюємо. */
export const PREVIEW_REPO: `${string}/${string}` | null =
  storage.kind !== "github"
    ? null
    : typeof storage.repo === "string"
      ? storage.repo
      : `${storage.repo.owner}/${storage.repo.name}`;
export const PREVIEW_BRANCH = "main";

/** Адреса, через яку в превʼю показуються картинки з GitHub. */
export const PREVIEW_IMAGE_PATH = "/api/preview/image/";

/**
 * Картинка превʼю з GitHub. next/image не може оптимізувати її сам: він бере
 * файл без cookie входу. Тому для неї unoptimized.
 */
export function isPreviewImage(src: string) {
  return src.startsWith(PREVIEW_IMAGE_PATH);
}

const TOKEN_COOKIE = "keystatic-gh-access-token";

/** Чи має цей токен GitHub право запису в репозиторій кейсів. */
export async function canEditRepo(token: string | undefined) {
  if (!token || !PREVIEW_REPO) return false;
  try {
    const response = await fetch(
      `https://api.github.com/repos/${PREVIEW_REPO}`,
      {
        headers: {
          Accept: "application/vnd.github+json",
          Authorization: `Bearer ${token}`,
        },
        cache: "no-store",
        // Якщо GitHub не відповідає, не тримаємо сторінку довше 10 секунд.
        signal: AbortSignal.timeout(10_000),
      },
    );
    if (!response.ok) return false;
    const repo: { permissions?: { push?: boolean } } = await response.json();
    return repo.permissions?.push === true;
  } catch (error) {
    console.error("Could not check the Keystatic sign-in with GitHub.", error);
    return false;
  }
}

/**
 * Файл із репозиторію (гілка main) як байти, або null, якщо його немає.
 * path: шлях від кореня репозиторію, наприклад public/images/work/miri/cover.webp.
 */
export async function fetchRepoFile(
  repo: string,
  token: string,
  path: string,
): Promise<Buffer | null> {
  const encoded = path.split("/").map(encodeURIComponent).join("/");
  const response = await fetch(
    `https://api.github.com/repos/${repo}/contents/${encoded}?ref=${PREVIEW_BRANCH}`,
    {
      headers: {
        Accept: "application/vnd.github.raw",
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
      // Якщо GitHub не відповідає, не тримаємо сторінку довше 10 секунд.
      signal: AbortSignal.timeout(10_000),
    },
  );
  if (!response.ok) return null;
  return Buffer.from(await response.arrayBuffer());
}

/** Токен із cookie Keystatic, якщо він дає право запису в репозиторій. Інакше null. */
export async function verifiedToken() {
  const token = (await cookies()).get(TOKEN_COOKIE)?.value;
  return (await canEditRepo(token)) ? token! : null;
}

/** Звідки превʼю читає кейси. */
export type PreviewSource =
  | { kind: "github"; repo: `${string}/${string}`; token: string }
  | { kind: "local" };

/**
 * Режим превʼю для цього запиту або null.
 * GitHub-режим Keystatic (живий сайт): лише з перевіреним входом.
 * Локальний режим (npm run dev): входу немає, тож достатньо draft mode.
 * cookies() читаємо лише після draftMode(): так звичайні сторінки лишаються
 * підготовленими заздалегідь.
 */
export const getPreview = cache(async (): Promise<PreviewSource | null> => {
  if (!(await draftMode()).isEnabled) return null;
  if (storage.kind === "local") {
    return process.env.NODE_ENV === "production" ? null : { kind: "local" };
  }
  const token = await verifiedToken();
  return token && PREVIEW_REPO
    ? { kind: "github", repo: PREVIEW_REPO, token }
    : null;
});
