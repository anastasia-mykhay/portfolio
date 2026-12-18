"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

type EmailChannelProps = {
  /** Частини адреси до знака равлика, поділені крапками. */
  localParts: string[];
  /** Частини після знака равлика, поділені крапками. */
  domainParts: string[];
};

type CopyState = "idle" | "copied" | "failed";

/** Іконка лише для цієї кнопки: два аркуші, а після копіювання галочка. */
function CopyIcon({ isCopied }: { isCopied: boolean }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
      className="size-6"
    >
      {isCopied ? (
        <path d="M4 10.5l4 4 8-9" />
      ) : (
        <>
          <rect x="7" y="7" width="10" height="10" rx="2" />
          <path d="M13 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
        </>
      )}
    </svg>
  );
}

const copyMessages: Record<CopyState, string> = {
  idle: "",
  copied: "Copied",
  failed: "Couldn’t copy. Please select the address instead.",
};

const subscribe = () => () => {};

/** Email на сторінці «Contact»: адреса складається вже в браузері, поруч іконка копіювання. */
export function EmailChannel({ localParts, domainParts }: EmailChannelProps) {
  // У HTML із сервера (і без JavaScript) значення false, у браузері true.
  const isInBrowser = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  // Не зʼєднуй частини шаблонним рядком чи +: тоді адреса може опинитися в коді цілою.
  const address = isInBrowser
    ? [localParts.join("."), domainParts.join(".")].join(
        String.fromCharCode(64),
      )
    : undefined;

  const [copyState, setCopyState] = useState<CopyState>("idle");
  const timer = useRef<number>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copyAddress() {
    if (!address) return;
    window.clearTimeout(timer.current);
    // Спершу очищаємо повідомлення, щоб скрінрідер зачитав його й удруге.
    setCopyState("idle");
    try {
      await navigator.clipboard.writeText(address);
      setCopyState("copied");
      timer.current = window.setTimeout(() => setCopyState("idle"), 2000);
    } catch {
      setCopyState("failed");
    }
  }

  return (
    <div className="flex flex-col items-start gap-2">
      <h2 className="text-label text-text-muted-on-dark uppercase">Email</h2>
      {/* Виняток лише тут: text-body-l. min-h-lh тримає висоту рядка до появи адреси. */}
      <div className="relative flex min-h-lh max-w-full text-body-l">
        {address && (
          <a
            // Поштові програми чекають адресу після mailto: без кодування.
            href={["mailto", address].join(":")}
            className="min-w-0 wrap-anywhere underline underline-offset-4 hover:text-link-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-text-on-dark"
          >
            {address}
          </a>
        )}
        {/* Іконка 24 px праворуч угорі біля адреси, зона натискання 32 × 40 px, тому й на 320 px сторінка не ширша за екран. Стоїть поза рядком, щоб не звужувати адресу. */}
        {address && (
          <>
            <button
              type="button"
              aria-label="Copy email"
              onClick={copyAddress}
              className="peer absolute top-0 left-full -mt-3 -ml-1 flex h-10 w-8 cursor-pointer items-center justify-end rounded-control text-text-on-dark outline-text-on-dark transition duration-200 hover:text-link-hover focus-visible:outline-2 active:scale-90 motion-reduce:transition-none motion-reduce:active:scale-100"
            >
              <CopyIcon isCopied={copyState === "copied"} />
            </button>
            {/* Підпис над іконкою: на наведення й фокус, а після копіювання «Copied». Скрінрідер читає назву кнопки й role="status". */}
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute right-0 bottom-full mb-2 text-small whitespace-nowrap text-text-muted-on-dark transition-opacity duration-200 peer-hover:opacity-100 peer-focus-visible:opacity-100 motion-reduce:transition-none ${
                copyState === "copied" ? "opacity-100" : "opacity-0"
              }`}
            >
              {copyState === "copied" ? copyMessages.copied : "Copy email"}
            </span>
          </>
        )}
      </div>
      {/* Елемент є завжди, щоб скрінрідер зачитав текст. «Copied» уже видно над іконкою, тому тут воно приховане. w-0 min-w-full: довгий текст переноситься й не розширює колонку. */}
      <p
        role="status"
        className={
          copyState === "failed" ? "w-0 min-w-full text-small" : "sr-only"
        }
      >
        {copyMessages[copyState]}
      </p>
    </div>
  );
}
