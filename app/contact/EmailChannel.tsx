"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Button } from "@/components/Button";

type EmailChannelProps = {
  /** Частини адреси до знака равлика, поділені крапками. */
  localParts: string[];
  /** Частини після знака равлика, поділені крапками. */
  domainParts: string[];
};

type CopyState = "idle" | "copied" | "failed";

const copyMessages: Record<CopyState, string> = {
  idle: "",
  copied: "Copied",
  failed: "Couldn’t copy. Please select the address instead.",
};

const subscribe = () => () => {};

/** Email на сторінці «Contact»: адреса складається вже в браузері, поруч кнопка копіювання. */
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
      <p className="flex min-h-lh max-w-full text-body-l">
        {address && (
          <a
            // Поштові програми чекають адресу після mailto: без кодування.
            href={["mailto", address].join(":")}
            className="min-w-0 wrap-anywhere underline underline-offset-4 hover:text-link-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-text-on-dark"
          >
            {address}
          </a>
        )}
      </p>
      {/* Без JavaScript кнопки не видно й вона не в черзі Tab, але місце тримає. */}
      <div className={`mt-2 ${isInBrowser ? "" : "invisible"}`}>
        <Button variant="secondary" background="dark" onClick={copyAddress}>
          {copyState === "copied" ? copyMessages.copied : "Copy email"}
        </Button>
      </div>
      {/* Елемент є завжди, щоб скрінрідер зачитав текст. «Copied» уже видно на кнопці, тому тут воно приховане. w-0 min-w-full: довгий текст переноситься й не розширює колонку. */}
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
