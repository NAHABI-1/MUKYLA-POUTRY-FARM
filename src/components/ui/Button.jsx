import { forwardRef } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/utils/cn";

const variants = {
  primary:
    "bg-brand-700 text-white shadow-[0_18px_32px_-22px_rgba(31,90,55,0.7)] hover:bg-brand-800 focus-visible:ring-brand-700",
  secondary:
    "border border-brand-700 bg-white text-brand-800 hover:bg-brand-50 focus-visible:ring-brand-700",
  ghost:
    "bg-transparent text-brand-800 hover:bg-brand-50 focus-visible:ring-brand-700",
};

const sizes = {
  md: "h-12 px-5 text-sm",
  lg: "h-13 px-6 text-sm",
};

export const Button = forwardRef(
  (
    {
      className,
      variant = "primary",
      size = "md",
      href,
      external = false,
      children,
      icon = false,
      ...props
    },
    ref,
  ) => {
    const sharedClassName = cn(
      "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-eggshell disabled:pointer-events-none disabled:opacity-70",
      variants[variant],
      sizes[size],
      className,
    );

    const content = (
      <>
        <span>{children}</span>
        {icon ? <ArrowRight className="h-4 w-4" /> : null}
      </>
    );

    if (href) {
      return (
        <a
          ref={ref}
          href={href}
          className={sharedClassName}
          target={external ? "_blank" : undefined}
          rel={external ? "noreferrer noopener" : undefined}
          {...props}
        >
          {content}
        </a>
      );
    }

    return (
      <button ref={ref} className={sharedClassName} {...props}>
        {content}
      </button>
    );
  },
);

Button.displayName = "Button";

