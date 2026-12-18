import type { Metadata } from "next";
import "@/app/globals.css";
import { archivo } from "@/app/fonts";
import { pageMetadata } from "./pageMetadata";
import { PreviewBanner } from "./PreviewBanner";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { getPublishedCases } from "./work/cases";
import { getPreview } from "./work/preview";

/* Ці назва, опис і картинка діють для головної й сторінки «не знайдено». Решта сторінок мають свої. */
export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-green-ten-17.vercel.app"),
  ...pageMetadata({ title: "Anastasiya Mykhaylovska" }),
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const cases = await getPublishedCases();
  // Плашка превʼю лише в режимі превʼю з перевіреним входом у Keystatic.
  const preview = await getPreview();

  return (
    /* viewTransitionName: між сторінками розчиняється весь екран. Без цього React лишає лише <main> (див. PageMain.tsx). */
    <html
      lang="en"
      className={archivo.variable}
      style={{ viewTransitionName: "root" }}
    >
      <body>
        <SiteHeader caseSlugs={cases.map(({ slug }) => slug)} />
        {children}
        <SiteFooter />
        {preview && <PreviewBanner />}
      </body>
    </html>
  );
}

