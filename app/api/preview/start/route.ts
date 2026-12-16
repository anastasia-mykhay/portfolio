import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import keystaticConfig from "@/keystatic.config";
import { verifiedToken } from "@/app/(site)/work/preview";

/*
  Вмикає превʼю кейсу. Посилання дає адмінка Keystatic (previewUrl колекції Work):
  /api/preview/start?slug=<slug>. Лише з перевіреним входом у Keystatic: cookie
  keystatic-gh-access-token з правом запису в репозиторій. У локальному режимі
  (npm run dev) входу немає, тож превʼю вмикається й так.
*/

/** Такий самий формат, як перевіряє поле «Page address (slug)». */
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export async function GET(request: Request) {
  const slug = new URL(request.url).searchParams.get("slug");
  if (!slug || !SLUG.test(slug)) {
    return new Response("Unknown case address.", { status: 400 });
  }

  const isLocal = keystaticConfig.storage.kind === "local";
  const allowed = isLocal
    ? process.env.NODE_ENV !== "production"
    : (await verifiedToken()) !== null;
  if (!allowed) {
    return new Response(
      "Preview is available only after signing in to the Keystatic admin.",
      { status: 401 },
    );
  }

  (await draftMode()).enable();
  // Адресу складаємо самі з перевіреного slug, тому вона не веде на чужий сайт.
  redirect(`/work/${slug}`);
}
