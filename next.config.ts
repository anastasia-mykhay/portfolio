import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Своя сторінка 404 (app/global-not-found.tsx): у проєкті два кореневі layout.
  experimental: { globalNotFound: true },
  // Keystatic у GitHub-режимі локально відкриває адмінку на 127.0.0.1, а не на localhost.
  allowedDevOrigins: ["127.0.0.1"],
  // Storybook лежить у public/storybook. Next.js не відкриває index.html у теці
  // сам, тому /storybook/ ведемо прямо на файл. Саме переадресація, а не rewrite:
  // Storybook шукає свої файли відносно адреси, і їй потрібне /storybook/ на початку.
  async redirects() {
    return [
      {
        source: "/storybook",
        destination: "/storybook/index.html",
        permanent: false,
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
