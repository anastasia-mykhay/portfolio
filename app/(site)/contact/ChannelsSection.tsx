import { EmailChannel } from "./EmailChannel";

/*
  Адреса зі змінної CONTACT_EMAIL, порізана на частини: у браузер вона не йде цілою.
  Читається під час збірки. Без змінної (або без одного знака равлика) повертає null.
*/
function emailParts() {
  const halves = process.env.CONTACT_EMAIL?.trim().split(
    String.fromCharCode(64),
  );
  if (halves?.length !== 2 || !halves[0] || !halves[1]) return null;
  return { localParts: halves[0].split("."), domainParts: halves[1].split(".") };
}

/** Інші способи написати: email і LinkedIn. Новий канал додається ще одним пунктом списку. */
export function ChannelsSection() {
  const email = emailParts();

  return (
    <section id="contact-channels" className="lg:col-span-6">
      {/* До md один під одним, від md поруч у рядок, від lg знову стовпчиком. */}
      <ul className="flex flex-col gap-8 md:flex-row md:flex-wrap md:gap-x-16 lg:flex-col">
        {email && (
          <li data-reveal="row" className="max-w-full lg:self-start">
            <EmailChannel {...email} />
          </li>
        )}
        <li
          data-reveal="row"
          className="flex max-w-full flex-col items-start gap-2 lg:self-start"
        >
          <h2 className="text-label text-text-muted-on-dark uppercase">
            LinkedIn
          </h2>
          {/* Виняток лише тут: text-body-l. */}
          <a
            href="https://www.linkedin.com/in/anastasiya-mykhaylovska"
            className="text-body-l underline underline-offset-4 hover:text-link-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-text-on-dark"
          >
            View my profile
          </a>
        </li>
      </ul>
    </section>
  );
}
