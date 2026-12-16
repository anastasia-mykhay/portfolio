"use server";

import { draftMode } from "next/headers";
import { redirect } from "next/navigation";

/**
 * «Exit preview»: вимикає режим превʼю й лишає на тій самій сторінці, вже як
 * звичайного відвідувача (чернетка одразу показує «не знайдено»).
 */
export async function exitPreview(formData: FormData) {
  (await draftMode()).disable();
  const path = formData.get("path");
  // Лише адреса цього сайту: починається з «/», але не з «//» чи «/\».
  const safe =
    typeof path === "string" && /^\/(?![/\\])/.test(path) ? path : "/";
  redirect(safe);
}
