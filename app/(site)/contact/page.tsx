import { pageMetadata } from "../pageMetadata";
import { DrawnLine } from "../DrawnLine";
import { PageMain } from "../PageMain";
import { RevealSection } from "../RevealSection";
import { ChannelsSection } from "./ChannelsSection";
import { FormSection } from "./FormSection";
import { IntroSection } from "./IntroSection";

export const metadata = pageMetadata({
  title: "Contact Anastasiya Mykhaylovska",
});

/** Сторінка «Contact». Тексти й порядок такі самі, як у docs/contact.md. */
export default function Contact() {
  return (
    // Уся сторінка один темний блок: 64 px (py-section) і ще 32 px зверху та знизу.
    <PageMain className="bg-canvas-dark px-6 py-section text-text-on-dark">
      <div className="mx-auto w-full max-w-page py-8">
        <IntroSection />
        {/* Єдина лінія на сторінці, по 48 px над і під нею. Від lg канали в колонках 1–6, форма в 7–12. */}
        <RevealSection
          as="div"
          className="relative mt-12 flex flex-col gap-12 border-t border-transparent pt-12 lg:grid lg:grid-cols-12 lg:items-start lg:gap-x-6"
        >
          <DrawnLine side="top" isOnDark />
          <ChannelsSection />
          <FormSection />
        </RevealSection>
      </div>
    </PageMain>
  );
}
