import type { Metadata } from "next";

const SITE_DESCRIPTION =
  "I design AI-assisted interfaces. Portfolio of Anastasiya Mykhaylovska.";

type ShareImage = { url: string; width: number; height: number };

/** Спільна картинка посилань: public/og-default.jpg. */
const SHARE_IMAGE: ShareImage = {
  url: "/og-default.jpg",
  width: 1200,
  height: 630,
};

type PageMetadata = {
  title: string;
  /** Порожній опис: лишається опис сайту. */
  description?: string;
  /** Немає картинки: береться спільна. */
  image?: ShareImage | null;
};

/**
 * Назва, опис і картинка посилання сторінки. openGraph сторінки повністю замінює
 * openGraph з layout, тому тут він завжди повний: назва, опис і картинка.
 */
export function pageMetadata({
  title,
  description,
  image,
}: PageMetadata): Metadata {
  const text = description || SITE_DESCRIPTION;

  return {
    title,
    description: text,
    openGraph: { title, description: text, images: [image ?? SHARE_IMAGE] },
  };
}
