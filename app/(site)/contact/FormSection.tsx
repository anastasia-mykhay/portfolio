import { ContactForm } from "../ContactForm";

/** Та сама контактна форма, що й на головній. */
export function FormSection() {
  return (
    <section id="contact-form" className="lg:col-span-6">
      <ContactForm />
    </section>
  );
}
