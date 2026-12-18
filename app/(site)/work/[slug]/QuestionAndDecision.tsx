import { Marker } from "@/components/Marker";
import type { Case } from "../cases";

/** Question і Decision, одне під одним, текстом трохи більшим за основний. Від lg у тій самій колонці, що й текст кейсу (CaseText). */
export function QuestionAndDecision({ project }: { project: Case }) {
  const items = [
    { title: "Question", text: project.question, marker: "hollow" },
    { title: "Decision", text: project.decision, marker: "filled" },
  ] as const;

  return (
    <div className="mx-auto w-full max-w-page lg:grid lg:grid-cols-12 lg:gap-x-6">
      <div className="flex flex-col gap-10 lg:col-span-8 lg:col-start-3">
        {items.map(
          ({ title, text, marker }) =>
            text && (
              <div key={title} className="flex flex-col gap-2">
                <h2
                  data-reveal="row"
                  className="flex items-center gap-4 text-label-strong uppercase"
                >
                  <Marker variant={marker} />
                  {title}
                </h2>
                {/* Виняток лише тут: text-body-l. Ширина така сама, як в абзаців CaseText. */}
                <p
                  data-reveal="row"
                  className="text-body-l md:max-w-5/6 xl:max-w-3/4"
                >
                  {text}
                </p>
              </div>
            ),
        )}
      </div>
    </div>
  );
}
