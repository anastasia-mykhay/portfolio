import { pageMetadata } from "../pageMetadata";
import { PageMain } from "../PageMain";
import { IntroSection } from "./IntroSection";
import { InvitationSection } from "./InvitationSection";
import { PerspectiveSection } from "./PerspectiveSection";
import { PhotographySection } from "./PhotographySection";
import { ThinkingSection } from "./ThinkingSection";

export const metadata = pageMetadata({
  title: "About Anastasiya Mykhaylovska",
});

/** Сторінка «About me». Тексти й порядок такі самі, як у docs/about.md. */
export default function About() {
  return (
    <PageMain>
      <IntroSection />
      <ThinkingSection />
      <PerspectiveSection />
      <PhotographySection />
      <InvitationSection />
    </PageMain>
  );
}
