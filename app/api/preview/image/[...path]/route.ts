import { draftMode } from "next/headers";
import {
  fetchRepoFile,
  PREVIEW_REPO,
  verifiedToken,
} from "@/app/(site)/work/preview";

/*
  Картинки кейсів з GitHub для превʼю: нових файлів ще немає в деплої.
  /api/preview/image/<slug>/<file> віддає public/images/work/<slug>/<file> з гілки main.
  Лише в режимі превʼю з перевіреним входом у Keystatic; усім іншим 404.
*/

const TYPES: Record<string, string> = {
  webp: "image/webp",
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  gif: "image/gif",
  avif: "image/avif",
};

const notFound = () => new Response("Not found.", { status: 404 });

export async function GET(
  _request: Request,
  { params }: RouteContext<"/api/preview/image/[...path]">,
) {
  if (!(await draftMode()).isEnabled || !PREVIEW_REPO) return notFound();
  const token = await verifiedToken();
  if (!token) return notFound();

  const { path } = await params;
  // Лише файли з картинками в теці кейсу, без «..» та інших хитрощів зі шляхом.
  const type = TYPES[path.at(-1)?.split(".").pop()?.toLowerCase() ?? ""];
  if (!type || path.some((part) => part === "" || part.startsWith("."))) {
    return notFound();
  }

  const file = await fetchRepoFile(
    PREVIEW_REPO,
    token,
    `public/images/work/${path.join("/")}`,
  );
  if (!file) return notFound();

  return new Response(new Uint8Array(file), {
    headers: {
      "Content-Type": type,
      "Cache-Control": "private, no-store",
    },
  });
}
