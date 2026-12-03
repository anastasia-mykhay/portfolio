"use client";

import { useSyncExternalStore } from "react";

/*
  Захист від простих ботів: адреса лежить у коді частинами і складається вже в браузері.
  Не записуй її тут цілою (також у коментарях) і не зʼєднуй частини шаблонним рядком чи +:
  збірка може склеїти такий запис назад в один рядок.
  ТИМЧАСОВО: це частини адреси-заглушки, справжньої адреси ще немає.
*/
const NAME_PARTS = ["your", "email"];
const DOMAIN_PARTS = ["address", "later"];

/** Адреса сайту, складена з частин. Викликай лише в браузері, щоб вона не потрапила в HTML. */
export function buildAddress() {
  return [NAME_PARTS.join("."), DOMAIN_PARTS.join(".")].join(
    String.fromCharCode(64),
  );
}

const subscribe = () => () => {};

type FooterEmailViewProps = {
  /** Готова адреса. Без неї місце лишається порожнім. */
  address?: string;
};

/** Вигляд обох станів. На сайті бери FooterEmail, а не цей компонент. */
export function FooterEmailView({ address }: FooterEmailViewProps) {
  return (
    // min-h-lh тримає висоту рядка email, щоб футер не стрибав після появи адреси.
    <p className="flex min-h-lh items-center text-email wrap-anywhere">
      {address && (
        <a
          // Поштові програми чекають адресу після mailto: без кодування.
          href={["mailto", address].join(":")}
          className="min-w-0 no-underline hover:text-link-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-text-on-dark"
        >
          {address}
        </a>
      )}
    </p>
  );
}

/** Email у футері. Лише для темного фону canvas-dark. */
export function FooterEmail() {
  // У HTML із сервера (і без JavaScript) значення false, у браузері true.
  const isInBrowser = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

  return <FooterEmailView address={isInBrowser ? buildAddress() : undefined} />;
}
