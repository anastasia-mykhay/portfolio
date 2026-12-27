import type { Metadata } from "next";
import "@/app/globals.css";
import { NotFoundSection } from "./(site)/NotFoundSection";
import { pageMetadata } from "./(site)/pageMetadata";
import { SiteFooter } from "./(site)/SiteFooter";
import { SiteHeader } from "./(site)/SiteHeader";
import { archivo } from "./fonts";

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-green-ten-17.vercel.app"),
  ...pageMetadata({ title: "Page not found" }),
};

/**
 * Адреса, якої на сайті немає. У проєкті два кореневі layout, тому Next.js не знає,
 * який узяти, і показує цей файл: він сам підключає стилі, шрифт, шапку й футер.
 * Вмикає його experimental.globalNotFound у next.config.ts.
 */
export default function GlobalNotFound() {
  return (
    <html lang="en" className={archivo.variable}>
      <body>
        {/* Адреси кейсів не потрібні: опублікований кейс сюди не потрапляє. */}
        <SiteHeader caseSlugs={[]} />
        <NotFoundSection />
        <SiteFooter />
      </body>
    </html>
  );
}
