import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense, type ReactNode } from "react";
import { KeystaticApp } from "./KeystaticApp";

// Окремий кореневий layout адмінки Keystatic (/keystatic): на весь екран,
// без шапки, футера, шрифтів і стилів сайту. Сайт має свій: app/(site)/layout.tsx.

export const metadata: Metadata = {
  title: "Keystatic",
  robots: { index: false, follow: false },
};

// Адмінка залежить від запиту, тому рендериться лише під час запиту, а не при збірці.
async function Admin() {
  await connection();
  return <KeystaticApp />;
}

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Suspense>
          <Admin />
        </Suspense>
        {/* Сторінка порожня (null), але Next.js вимагає її показати. */}
        {children}
      </body>
    </html>
  );
}
