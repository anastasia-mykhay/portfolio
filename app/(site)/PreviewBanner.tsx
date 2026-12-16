"use client";

import { usePathname } from "next/navigation";
import { Button } from "@/components/Button";
import { exitPreview } from "./previewActions";

/**
 * Плашка режиму превʼю: внизу вікна на всіх сторінках, лише в превʼю (її
 * показує layout). Наприкінці сторінки стає під футером і нічого не закриває.
 * «Exit preview» вимикає превʼю й лишає на цій самій сторінці.
 */
export function PreviewBanner() {
  const pathname = usePathname();

  return (
    <aside
      aria-label="Preview mode"
      className="sticky bottom-0 z-20 border-t border-line-dark bg-canvas-dark px-6 py-4 text-text-on-dark"
    >
      <div className="mx-auto flex w-full max-w-page flex-col items-start gap-3 md:flex-row md:items-center md:justify-between md:gap-6">
        <p className="flex flex-col gap-1">
          <span className="text-label uppercase text-text-muted-on-dark">
            Preview
          </span>
          <span>Drafts and unpublished changes are visible only to you.</span>
        </p>
        <form action={exitPreview}>
          <input type="hidden" name="path" value={pathname} />
          <Button type="submit" variant="secondary" background="dark">
            Exit preview
          </Button>
        </form>
      </div>
    </aside>
  );
}
