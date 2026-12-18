import Image from "next/image";
import { DrawnLine } from "../../DrawnLine";
import type { Case } from "../cases";
import { screenClass } from "../screenClass";
import { isPreviewImage } from "../preview";
import { ViewCaseLink } from "../ViewCaseLink";

/** Інші опубліковані кейси внизу сторінки. Якщо їх немає, сторінка цей блок не показує. */
export function OtherWorks({ cases }: { cases: Case[] }) {
  return (
    <section
      aria-labelledby="other-works-title"
      className="mx-auto flex w-full max-w-page flex-col gap-8"
    >
      {/* Виняток лише тут: text-step. */}
      <h2
        id="other-works-title"
        data-reveal="row"
        className="relative border-b border-transparent pb-6 text-step"
      >
        Other projects
        <DrawnLine side="bottom" />
      </h2>
      <ul className="grid gap-8 md:grid-cols-2">
        {cases.map((project) => (
          <li
            key={project.slug}
            className={`group relative flex flex-col gap-8 rounded-card p-6 text-text ${project.fill}`}
          >
            <p className="flex flex-wrap gap-6 text-label uppercase">
              {project.labels.map((label) => (
                <span key={label}>{label}</span>
              ))}
            </p>
            <h3 className="text-display-m">
              {project.name}
              {project.subtitle && (
                <span className="mt-3 ml-12 block text-display-s md:ml-8 xl:ml-12">
                  {project.subtitle}
                </span>
              )}
            </h3>
            {project.cover && (
              <div className="flex flex-1 items-center justify-center">
                <Image
                  src={project.cover.src}
                  unoptimized={isPreviewImage(project.cover.src)}
                  alt={project.cover.alt}
                  width={project.cover.width}
                  height={project.cover.height}
                  sizes="(min-width: 1280px) 552px, (min-width: 768px) 45vw, 100vw"
                  className={`h-auto max-w-full ${screenClass(project.cover.opaque)}`}
                />
              </div>
            )}
            <div className="mt-auto flex">
              <ViewCaseLink slug={project.slug} name={project.name} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
