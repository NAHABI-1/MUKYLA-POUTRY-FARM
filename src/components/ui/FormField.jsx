import { cn } from "@/utils/cn";

const fieldBaseClassName =
  "w-full rounded-2xl border border-line-300 bg-white px-4 py-3.5 text-sm text-ink-950 outline-none transition placeholder:text-muted-600/75 focus:border-brand-700 focus:ring-4 focus:ring-brand-700/10";

export function FormField({
  label,
  name,
  type = "text",
  placeholder,
  register,
  rules,
  errors,
  rows = 5,
  options = [],
}) {
  const error = errors?.[name]?.message;

  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-ink-950">{label}</span>
      {type === "textarea" ? (
        <textarea
          {...register(name, rules)}
          rows={rows}
          placeholder={placeholder}
          className={cn(fieldBaseClassName, "resize-none")}
        />
      ) : null}

      {type === "select" ? (
        <select {...register(name, rules)} className={fieldBaseClassName} defaultValue="">
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ) : null}

      {type !== "textarea" && type !== "select" ? (
        <input
          {...register(name, rules)}
          type={type}
          placeholder={placeholder}
          className={fieldBaseClassName}
        />
      ) : null}

      {error ? <span className="mt-2 block text-sm text-danger-500">{error}</span> : null}
    </label>
  );
}

