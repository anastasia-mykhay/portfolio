import Image from "next/image";
import { BackToProjects } from "@/components/BackToProjects";
import { FirstScreen } from "../../FirstScreen";
import type { Case } from "../cases";
import { screenClass } from "../screenClass";
import { isPreviewImage } from "../preview";

/**
 * Верх сторінки кейсу: темна половина з назвою і половина кольору проєкту з обкладинкою.
 * Шапки сайту на цій сторінці немає, тому обидві половини починаються від краю вікна.
 * Від lg блок займає щонайменше всю висоту вікна, а якщо вміст вищий, росте.
 */
export function CaseHero({ project }: { project: Case }) {
  const { cover } = project;

  return (
    <FirstScreen
      aria-labelledby="case-title"
      className="relative bg-canvas-dark text-text-on-dark lg:grid lg:min-h-svh lg:grid-cols-2"
    >
      {/* 24 px від верхнього й лівого краю вікна, а не від max-w-page. */}
      <div data-enter="fade" className="absolute top-6 left-6">
        <BackToProjects />
      </div>

      {/*
        Від lg цей шар іде на всю ширину під кольоровою половиною: так лівий край
        назви стоїть на лінії max-w-page, як текст нижче. Поля pt-16 і pt-10 разом
        лишають місце для кнопки, а такі самі знизу тримають назву рівно посередині.
      */}
      <div className="px-6 pt-16 pb-12 lg:col-span-full lg:row-start-1 lg:flex lg:items-center lg:pb-16">
        <div className="mx-auto w-full max-w-page pt-10 lg:grid lg:grid-cols-2 lg:pb-10">
          {/* Винятки лише тут: text-display-l для h1 і text-step для підзаголовка. */}
          <h1 id="case-title" className="text-display-l lg:pr-10">
            <span data-enter="line-short" data-enter-at="0.1" className="block">
              {project.name}
            </span>
            {project.subtitle && (
              <span
                data-enter="text"
                data-enter-at="0.4"
                className="mt-3 ml-12 block text-step lg:ml-8 xl:ml-12"
              >
                {project.subtitle}
              </span>
            )}
          </h1>
        </div>
      </div>

      {/* Без обкладинки на телефоні кольорового блоку немає, від lg половина лишається. */}
      <div
        className={`flex items-center justify-center px-6 py-12 lg:col-start-2 lg:row-start-1 xl:px-10 ${
          cover ? "" : "max-lg:hidden"
        } ${project.fill}`}
      >
        {cover && (
          <Image
            data-enter="picture"
            data-enter-at="0.5"
            src={cover.src}
            unoptimized={isPreviewImage(cover.src)}
            alt={cover.alt}
            width={cover.width}
            height={cover.height}
            sizes="(min-width: 1024px) 50vw, 100vw"
            loading="eager"
            className={`h-auto max-w-full ${screenClass(cover.opaque)}`}
          />
        )}
      </div>
    </FirstScreen>
  );
}
