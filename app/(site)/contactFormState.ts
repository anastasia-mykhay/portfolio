/** Спільні типи й константи контактної форми: їх беруть і серверна функція, і форма. */

export type ContactFieldName = "name" | "email" | "message";

export type ContactFormState = {
  /** error: поля не пройшли перевірку. failed: лист не надіслався. */
  status: "idle" | "error" | "failed" | "success";
  /** Тексти помилок за назвою поля. */
  errors: Partial<Record<ContactFieldName, string>>;
  /** Введене, щоб повернути його в поля після помилки. */
  values: Record<ContactFieldName, string>;
  /** Адреса для повідомлення про збій. Є лише зі status «failed» і заданою CONTACT_EMAIL. */
  contactEmail?: string;
};

export const initialContactFormState: ContactFormState = {
  status: "idle",
  errors: {},
  values: { name: "", email: "", message: "" },
};

/** Назва поля-пастки: нейтральна, щоб браузер не заповнив його сам. */
export const TRAP_FIELD = "form_check";
