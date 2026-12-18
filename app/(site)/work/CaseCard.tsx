import Image from "next/image";
import { Pill } from "@/components/Pill";
import { RoleItem } from "@/components/RoleItem";
import type { Case } from "./cases";
import { screenClass } from "./screenClass";
import { ScreenTilt } from "./ScreenTilt";
import { isPreviewImage } from "./preview";
import { ViewCaseLink } from "./ViewCaseLink";

type CaseCardProps = {
  project: Case;
  /** Від lg обкладинка ліворуч: на сторінці сторони чергуються. */
  isReversed: boolean;
  /** Перша картка видна одразу, тому її обкладинка вантажиться без затримки. */
  isFirst: boolean;
};

/** Картка кейсу на /work у стилі карток головної. Порожні поля не показуються. */
export function CaseCard({ project, isReversed, isFirst }: CaseCardProps) {
  const { cover } = project;

  return (
    /* До lg одна колонка: текстова обгортка зникає (contents), і теги стають після обкладинки. */
    <article
      className={`group relative flex flex-col gap-8 rounded-card p-6 text-text lg:p-10 ${
        cover ? "lg:grid lg:grid-cols-2" : ""
      } ${project.fill}`}
    >
      <div className="contents lg:flex lg:flex-col lg:justify-between lg:gap-8">
        <p className="flex flex-wrap gap-6 text-label uppercase">
          {project.labels.map((label) => (
            <span key={label}>{label}</span>
          ))}
        </p>
        <h2 className="text-display-m">
          {project.name}
          {project.subtitle && (
            <span className="mt-3 ml-12 block text-display-s lg:ml-8 xl:ml-12">
              {project.subtitle}
            </span>
          )}
        </h2>
        {(project.role || project.description) && (
          <div className="flex flex-col gap-2">
            {project.role && (
              <p className="text-label uppercase">{project.role}</p>
            )}
            {project.description && <p>{project.description}</p>}
          </div>
        )}
        {(project.question || project.decision) && (
          <div className="flex flex-col gap-3 border-t border-text/35 pt-4">
            {project.question && (
              <RoleItem
                marker="hollow"
                title="Question"
                text={project.question}
              />
            )}
            {project.decision && (
              <RoleItem
                marker="filled"
                title="Decision"
                text={project.decision}
              />
            )}
          </div>
        )}
        <div className="flex flex-col gap-6 max-lg:order-2">
          {project.tags.length > 0 && (
            <ul className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <li key={tag}>
                  <Pill>{tag}</Pill>
                </li>
              ))}
            </ul>
          )}
          <ViewCaseLink slug={project.slug} name={project.name} />
        </div>
      </div>

      {cover && (
        <ScreenTilt
          isClickable
          className={`flex items-center justify-center max-lg:order-1 ${
            isReversed ? "lg:order-first" : ""
          }`}
        >
          <Image
            src={cover.src}
            unoptimized={isPreviewImage(cover.src)}
            alt={cover.alt}
            width={cover.width}
            height={cover.height}
            sizes="(min-width: 1280px) 560px, (min-width: 1024px) 45vw, 100vw"
            loading={isFirst ? "eager" : "lazy"}
            className={`h-auto max-w-full ${screenClass(cover.opaque)}`}
          />
        </ScreenTilt>
      )}
    </article>
  );
}
