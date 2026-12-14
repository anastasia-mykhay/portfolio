import { makeRouteHandler } from "@keystatic/next/route-handler";
import config from "@/keystatic.config";

// API Keystatic. Локальний режим: читає й записує кейси у файли проєкту.
// GitHub-режим: вхід через GitHub.

type Handlers = ReturnType<typeof makeRouteHandler>;

let handlers: Handlers | undefined;

/*
  У GitHub-режимі makeRouteHandler кидає помилку, якщо немає ключів Keystatic.
  Тому створюємо його під час першого запиту, а не під час завантаження файлу:
  інакше без ключів не пройшла б збірка всього сайту.
*/
async function handle(method: keyof Handlers, request: Request) {
  try {
    handlers ??= makeRouteHandler({ config });
  } catch (error) {
    // У тексті помилки лише назви змінних, яких бракує, без значень.
    console.error(error);
    return new Response(
      "Keystatic is not connected to GitHub yet: its environment variables are missing.",
      { status: 503 },
    );
  }
  return handlers[method](request);
}

export async function GET(request: Request) {
  return handle("GET", request);
}

export async function POST(request: Request) {
  return handle("POST", request);
}
