import Link from "next/link";

/**
 * Посилання «View case» у картці кейсу. Натискається вся картка: псевдоелемент
 * after накриває найближчий батьківський елемент із relative, і контур фокуса
 * йде навколо нього. Картка має клас group, щоб лінія товщала на ховер.
 */
export function ViewCaseLink({ slug, name }: { slug: string; name: string }) {
  return (
    <Link
      href={`/work/${slug}`}
      className="self-start py-1 text-label uppercase underline decoration-1 underline-offset-8 transition-all duration-200 motion-reduce:transition-none group-hover:decoration-2 after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-text"
    >
      View case<span className="sr-only">: {name}</span>
    </Link>
  );
}
