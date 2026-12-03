"use client";

import { useActionState, useEffect, useRef, type Ref } from "react";
import { Button } from "@/components/Button";
import { buildAddress } from "@/components/FooterEmail";
import { FormField } from "@/components/FormField";
import { submitContactForm } from "./contactAction";
import {
  TRAP_FIELD,
  initialContactFormState,
  type ContactFieldName,
} from "./contactFormState";

/* Порядок полів: у такому ж порядку помилки стоять у зведенні. */
const fieldNames: ContactFieldName[] = ["name", "email", "message"];
const fieldId = (name: ContactFieldName) => `contact-${name}`;

/** Повідомлення про збій над формою: лист не надіслався, введене лишається в полях. */
function FailureNotice({
  ref,
  email,
}: {
  ref: Ref<HTMLDivElement>;
  email?: string;
}) {
  // Без CONTACT_EMAIL показуємо адресу з футера. Компонент зʼявляється лише в браузері.
  const address = email || buildAddress();

  return (
    <div
      ref={ref}
      tabIndex={-1}
      aria-labelledby="contact-failure-text"
      role="group"
      className="rounded-field border-2 border-error p-4 text-small text-error focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-on-dark"
    >
      <p id="contact-failure-text" className="wrap-anywhere">
        Your message was not sent. Try again or email me at{" "}
        <a
          href={["mailto", address].join(":")}
          className="underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-on-dark"
        >
          {address}
        </a>
        .
      </p>
    </div>
  );
}

/** Контактна форма: поля, зведення помилок, повідомлення про збій і про успіх. Тексти такі самі, як у docs/homepage.md. */
export function ContactForm() {
  const [state, formAction, isPending] = useActionState(
    submitContactForm,
    initialContactFormState,
  );
  const summaryRef = useRef<HTMLDivElement>(null);
  /* Замок від подвійного надсилання: спрацьовує ще до того, як кнопка стане вимкненою. */
  const isSending = useRef(false);

  // Після відповіді з помилками чи збоєм фокус переходить на повідомлення над формою.
  useEffect(() => {
    isSending.current = false;
    if (state.status === "error" || state.status === "failed")
      summaryRef.current?.focus();
  }, [state]);

  const invalid = fieldNames.filter((name) => state.errors[name]);
  const field = (name: ContactFieldName) => ({
    id: fieldId(name),
    name,
    error: state.errors[name],
    defaultValue: state.values[name],
  });

  /* Форма й повідомлення про успіх лежать в одній клітинці сітки, щоб висота блоку не змінювалась. */
  return (
    <div className="grid">
      {/* Контейнер є на сторінці завжди, щоб скрінрідер зачитав текст, коли той зʼявиться. */}
      <div role="status" className="col-start-1 row-start-1">
        {state.status === "success" && (
          /* Від lg менший розмір, щоб друге речення вмістилося в один рядок колонки: усього два рядки. lg:mt-6 і xl:mt-4 ставлять їх на рівень «Contact me». */
          <p className="flex flex-col gap-2 text-step text-balance lg:mt-6 lg:text-display-s xl:mt-4">
            <span className="block">Thanks for reaching out.</span>{" "}
            <span className="block">
              You’ll hear from me within one business day.
            </span>
          </p>
        )}
      </div>

      {/* Після успіху форма невидима (її не видно, не зачитує скрінрідер і не бере Tab), але тримає висоту. */}
      <form
        action={formAction}
        noValidate
        onSubmit={(event) => {
          if (isSending.current) event.preventDefault();
          else isSending.current = true;
        }}
        className={`col-start-1 row-start-1 flex flex-col gap-6 ${
          state.status === "success" ? "invisible" : ""
        }`}
      >
        {state.status === "failed" && (
          <FailureNotice ref={summaryRef} email={state.contactEmail} />
        )}

        {invalid.length > 0 && (
          <div
            ref={summaryRef}
            tabIndex={-1}
            aria-labelledby="contact-errors-title"
            role="group"
            className="flex flex-col gap-2 rounded-field border-2 border-error p-4 text-small focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-on-dark"
          >
            <p id="contact-errors-title">Check these fields:</p>
            <ul className="flex flex-col gap-1">
              {invalid.map((name) => (
                <li key={name}>
                  <a
                    href={`#${fieldId(name)}`}
                    onClick={(event) => {
                      event.preventDefault();
                      document.getElementById(fieldId(name))?.focus();
                    }}
                    className="text-error underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-on-dark"
                  >
                    {state.errors[name]}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        <FormField {...field("name")} label="Name" autoComplete="name" />
        <FormField
          {...field("email")}
          label="Email"
          type="email"
          autoComplete="email"
        />
        <FormField
          {...field("message")}
          label="Message"
          multiline
          hint="Up to 1,000 characters"
        />

        {/* Поле-пастка для ботів: не видно, без Tab і без скрінрідера. */}
        <div aria-hidden="true" className="sr-only">
          <label htmlFor="contact-check">Do not fill in this field</label>
          <input
            id="contact-check"
            name={TRAP_FIELD}
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <div className="flex flex-col items-start gap-4">
          <Button
            type="submit"
            size="lg"
            background="dark"
            disabled={isPending}
            disabledHint=""
          >
            {isPending ? "Sending…" : "Send message"}
          </Button>
          <p className="text-small text-text-muted-on-dark">
            I reply within one business day.
          </p>
        </div>
      </form>
    </div>
  );
}
