import type { Metadata } from "next";
import "@/app/globals.css";
import { archivo } from "@/app/fonts";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { getPublishedCases } from "./work/cases";

export const metadata: Metadata = {
  title: "Anastasiya Mykhaylovska",
  description: "I design AI-assisted interfaces. Portfolio of Anastasiya Mykhaylovska.",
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

