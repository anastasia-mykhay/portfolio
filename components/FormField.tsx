import { useId } from "react";

type FormFieldProps = {
  /** Мітка над полем, наприклад «Name». */
  label: string;
  /** Імʼя поля у формі: під ним значення надсилається. */
  name: string;
  /** Власний id, щоб на поле можна було послатися зі зведення помилок. Без нього створюється сам. */
  id?: string;
  /** Тип однорядкового поля. */
  type?: "text" | "email";
  /** Багаторядковий варіант, для повідомлення. */
  multiline?: boolean;
  /** Підказка браузеру, чим заповнити поле, наприклад «name» або «email». */
  autoComplete?: string;
  /** Вимога під полем, наприклад «Up to 1,000 characters». Поки є помилка, її місце займає помилка. */
  hint?: string;
  /** Текст помилки. З ним поле переходить у стан помилки. */
  error?: string;
  /** Початкове значення. */
  defaultValue?: string;
};

/** Поле форми з міткою, підказкою й помилкою. Лише для темного фону canvas-dark. */
export function FormField({
  label,
  name,
  id,
  type = "text",
  multiline = false,
  autoComplete,
  hint,
  error,
  defaultValue,
}: FormFieldProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const errorId = `${fieldId}-error`;
  const hintId = `${fieldId}-hint`;
  const describedBy = error ? errorId : hint ? hintId : undefined;

  /*
    Активне поле: одна товща лінія без проміжку. Контур 2 px лягає просто на межу,
    тому текст усередині не зсувається. У полі з помилкою він червоний.
  */
  const control = {
    id: fieldId,
    name,
    autoComplete,
    defaultValue,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy,
    className: `w-full rounded-field bg-transparent px-4 py-3 text-body text-text-on-dark transition-colors duration-200 focus-visible:outline-2 motion-reduce:transition-none ${
      error
        ? "border-2 border-error outline-error focus-visible:outline-offset-0"
        : "border border-text-muted-on-dark outline-accent hover:border-accent focus-visible:-outline-offset-1"
    }`,
  };

  return (
    <div className="flex flex-col gap-2 text-text-on-dark">
      <label htmlFor={fieldId} className="text-small">
        {label}
      </label>
      {multiline ? (
        <textarea {...control} rows={5} className={`${control.className} resize-y`} />
      ) : (
        <input {...control} type={type} />
      )}
      {/* Під полем: помилка, а без неї підказка. */}
      {error ? (
        <p id={errorId} className="flex gap-2 text-small text-error">
          {/* Іконка разом із текстом: колір не єдиний сигнал помилки. */}
          <span aria-hidden="true" className="flex h-lh shrink-0 items-center">
            <svg
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              className="size-4"
            >
              <circle cx="8" cy="8" r="7" />
              <path d="M8 4.5v4.5M8 11v.5" />
            </svg>
          </span>
          <span>
            <span className="sr-only">Error: </span>
            {error}
          </span>
        </p>
      ) : (
        hint && (
          <p id={hintId} className="text-small text-text-muted-on-dark">
            {hint}
          </p>
        )
      )}
    </div>
  );
}
