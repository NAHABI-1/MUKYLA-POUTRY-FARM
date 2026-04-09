import { cn } from "@/utils/cn";
import { Reveal } from "@/components/ui/Reveal";

export function SectionHeading({ eyebrow, title, description, align = "left", className }) {
  return (
    <Reveal
      className={cn(
        "max-w-3xl",
        align === "center" ? "mx-auto text-center" : "",
        className,
      )}
    >
      {eyebrow ? (
        <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-brand-700">{eyebrow}</p>
      ) : null}
      <h2 className="mt-4 font-serif text-3xl leading-tight font-semibold text-ink-950 sm:text-4xl lg:text-[2.65rem]">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-8 text-muted-600 sm:text-lg">{description}</p>
      ) : null}
    </Reveal>
  );
}

