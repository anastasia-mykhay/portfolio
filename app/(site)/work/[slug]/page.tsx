import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageMain } from "../../PageMain";
import { pageMetadata } from "../../pageMetadata";
import { RevealSection } from "../../RevealSection";
import { getPublishedCases } from "../cases";
import { CaseHero } from "./CaseHero";
import { CaseText } from "./CaseText";
import { OtherWorks } from "./OtherWorks";
import { QuestionAndDecision } from "./QuestionAndDecision";

/*
  Усі опубліковані кейси готові ще під час збірки. Тимчасовий вигляд на час
  завантаження (Suspense) тут не потрібен, тому перехід може трохи зачекати.
*/
export const instant = false;

/*
  Next.js вимагає хоча б одну адресу. Якщо опублікованих кейсів немає, віддаємо
  таку, якої в адмінці бути не може: вона показує «не знайдено».
*/
export async function generateStaticParams() {
  const cases = await getPublishedCases({ atBuild: true });
  return cases.length > 0
    ? cases.map(({ slug }) => ({ slug }))
    : [{ slug: "_none" }];
}

/** «Name: Subtitle», опис і картинка з адмінки. Для чернеток і невідомих адрес лишаються дані з layout. */
export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const cases = await getPublishedCases();
  const project = cases.find((item) => item.slug === slug);
  if (!project) return {};

  const { name, subtitle, description, shareImage } = project;
  return pageMetadata({
    title: subtitle ? `${name}: ${subtitle}` : name,
    description,
    image: shareImage && {
      url: shareImage.src,
      width: shareImage.width,
      height: shareImage.height,
    },
  });
}

/** Сторінка одного кейсу. Чернетки й невідомі адреси показують «не знайдено». */
export default async function CasePage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const cases = await getPublishedCases();
  const project = cases.find((item) => item.slug === slug);
  if (!project) notFound();

  const otherCases = cases.filter((item) => item !== project);

  return (
    <PageMain>
      <CaseHero project={project} />
      <RevealSection as="div" className="flex flex-col gap-16 px-6 py-section">
        {(project.question || project.decision) && (
          <QuestionAndDecision project={project} />
        )}
        {project.content.length > 0 && <CaseText content={project.content} />}
        {otherCases.length > 0 && <OtherWorks cases={otherCases} />}
      </RevealSection>
    </PageMain>
  );
}
