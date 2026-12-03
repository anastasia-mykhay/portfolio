"use server";

import { Resend } from "resend";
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

/** Текст помилки для логів без ключа: деякі помилки повторюють у собі заголовок із ключем. */
function describe(error: unknown) {
  const { name, message } = (error ?? {}) as { name?: string; message?: string };
  const text = `${name ?? "Error"}: ${message ?? String(error)}`;
  const key = process.env.RESEND_API_KEY?.trim();
  return (key ? text.replaceAll(key, "[key]") : text).replace(
    /re_[A-Za-z0-9_]+/g,
    "[key]",
  );
}

/** Надсилає заявку листом через Resend. Будь-яка невдача кидає помилку. */
async function sendLetter(name: string, email: string, message: string) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_EMAIL;
  if (!apiKey) throw new Error("RESEND_API_KEY is not set");
  if (!to) throw new Error("CONTACT_EMAIL is not set");

  // Клієнт створюється тут, а не на рівні файлу: без ключа збірка не падає.
  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from: "Портфоліо <onboarding@resend.dev>",
    to,
    replyTo: email,
    // Тема в один рядок, навіть якщо в імені прийшли переноси.
    subject: `Заявка з сайту від ${name.replace(/\s+/g, " ")}`,
    text: `Імʼя: ${name}\nПошта: ${email}\n\nПовідомлення:\n${message}`,
  });
  if (error) throw error;
}

/** Перевіряє контактну форму на сервері й надсилає заявку листом. */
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

  try {
    await sendLetter(name, email, message);
  } catch (error) {
    console.error("Contact form: sending failed.", describe(error));
    return {
      status: "failed",
      errors: {},
      values,
      contactEmail: process.env.CONTACT_EMAIL?.trim(),
    };
  }

  return success;
}
