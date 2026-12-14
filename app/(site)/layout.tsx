import type { Metadata } from "next";
import "@/app/globals.css";
import { archivo } from "@/app/fonts";
import { pageMetadata } from "./pageMetadata";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { getPublishedCases } from "./work/cases";

/* Ці назва, опис і картинка діють для головної й сторінки «не знайдено». Решта сторінок мають свої. */
export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-green-ten-17.vercel.app"),
  ...pageMetadata({ title: "Anastasiya Mykhaylovska" }),
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const cases = await getPublishedCases();

  return (
    <html lang="en" className={archivo.variable}>
      <body>
        <SiteHeader caseSlugs={cases.map(({ slug }) => slug)} />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}

