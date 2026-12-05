import type { Metadata } from "next";
import "./globals.css";
import { archivo } from "./fonts";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

export const metadata: Metadata = {
  title: "Anastasiya Mykhaylovska — UI/UX designer",
  description: "I design AI-assisted interfaces. Portfolio of Anastasiya Mykhaylovska.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={archivo.variable}>
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}

