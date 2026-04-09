import { cn } from "@/utils/cn";
import { business } from "@/data/siteData";

export function BrandLogo({
  className,
  imageClassName,
  textClassName,
  stacked = false,
  showText = true,
}) {
  return (
    <span className={cn("flex items-center gap-3", stacked && "flex-col items-start gap-4", className)}>
      <img
        src="/images/branding/mukyala-logo.png"
        alt={`${business.name} logo`}
        className={cn("h-14 w-14 shrink-0 object-contain", imageClassName)}
      />
      {showText ? (
        <span className={cn("min-w-0", textClassName)}>
          <span className="block font-serif text-lg font-semibold leading-tight text-current">
            {business.shortName}
          </span>
          <span className="block text-xs leading-5 text-current/70">{business.location}</span>
        </span>
      ) : null}
    </span>
  );
}

