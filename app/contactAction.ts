"use server";

import {
  TRAP_FIELD,
  initialContactFormState,
  type ContactFormState,
} from "./contactFormState";

const MESSAGE_LIMIT = 1000;
const EMAIL_FORMAT = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Значення поля як рядок. Браузер надсилає переноси рядка як CRLF: рахуємо їх за один символ. */
function read(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.replace(/\r\n/g, "\n") : "";
}

/**
 * Перевіряє контактну форму на сервері.
 * ТИМЧАСОВО: листа ще не надсилає, лише повертає успіх. Надсилання буде наступним кроком.
 */
export async function submitContactForm(
  _previousState: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  const success: ContactFormState = {
    ...initialContactFormState,
    status: "success",
  };

  // Пастку заповнюють лише боти: відповідаємо як на успіх і нічого не робимо.
  if (read(formData, TRAP_FIELD) !== "") return success;

  const values = {
    name: read(formData, "name"),
    email: read(formData, "email"),
    message: read(formData, "message"),
  };
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  const errors: ContactFormState["errors"] = {};
  if (!name) errors.name = "Enter your name";
  if (!email) errors.email = "Enter your email";
  else if (!EMAIL_FORMAT.test(email))
    errors.email = "Enter your email like this: name@example.com";
  if (!message) errors.message = "Enter your message";
  else if (message.length > MESSAGE_LIMIT)
    errors.message = "Keep your message to 1,000 characters or less";

  if (Object.keys(errors).length > 0) {
    return { status: "error", errors, values };
  }

  return success;
}
