import { cn } from "@/utils/cn";

export function SectionShell({ as: Component = "section", id, className, children }) {
  return (
    <Component id={id} className={cn("section-shell scroll-mt-24", className)}>
      {children}
    </Component>
  );
}

