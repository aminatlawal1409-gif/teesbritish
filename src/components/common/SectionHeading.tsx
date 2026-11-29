import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "left" | "center";
  variant?: "default" | "onDark";
  className?: string;
}

/** Consistent section heading block with optional eyebrow label and subtitle. */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  variant = "default",
  className,
}: SectionHeadingProps) {
  const onDark = variant === "onDark";
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" ? "items-center text-center mx-auto max-w-2xl" : "items-start text-left",
        className
      )}
    >
      {eyebrow && (
        <span className={onDark ? "eyebrow-on-navy" : "eyebrow-gold"}>
          <span className="h-1.5 w-1.5 rounded-full bg-current" />
          {eyebrow}
        </span>
      )}
      <h2
        className={cn(
          "font-sans text-display font-extrabold tracking-tight",
          onDark ? "text-white" : "text-ink"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "text-pretty text-base leading-relaxed sm:text-lg",
            onDark ? "text-white/70" : "text-ink-soft"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
