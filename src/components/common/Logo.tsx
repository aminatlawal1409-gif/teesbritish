import { cn } from "@/utils/cn";

interface LogoProps {
  /** Extra classes on the wrapper. */
  className?: string;
  /** Show the school name text alongside the crest image. */
  showText?: boolean;
  /** "default" = dark text on light bg; "onDark" = white/gold text on dark bg. */
  variant?: "default" | "onDark";
  /** Height of the logo crest image in pixels. Width scales automatically. */
  size?: number;
}

/**
 * Official TEES British Academy logo.
 *
 * Uses the real PNG crest from /public/logo.png.
 * The `showText` prop is kept for backward-compatibility but the PNG already
 * includes the full school name and motto, so it defaults to false.
 */
export function Logo({
  className,
  showText = false,
  variant = "default",
  size = 52,
}: LogoProps) {
  const onDark = variant === "onDark";

  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <img
        src="/logo.png"
        alt="TEES British Academy crest"
        height={size}
        width="auto"
        style={{ height: size, width: "auto" }}
        className="shrink-0 object-contain drop-shadow-md"
        loading="eager"
        decoding="async"
      />
      {showText && (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              "font-display text-[1.05rem] font-bold tracking-tight",
              onDark ? "text-white" : "text-navy"
            )}
          >
            TEES
          </span>
          <span
            className={cn(
              "text-[0.62rem] font-semibold uppercase tracking-[0.22em]",
              onDark ? "text-gold" : "text-royal"
            )}
          >
            British Academy
          </span>
        </span>
      )}
    </span>
  );
}

/**
 * Standalone crest image — used anywhere a compact emblem is needed
 * (footer, 404, etc.) without the wordmark.
 */
export function Crest({
  className,
  size = 48,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <img
      src="/logo.png"
      alt="TEES British Academy crest"
      height={size}
      width="auto"
      style={{ height: size, width: "auto" }}
      className={cn("shrink-0 object-contain", className)}
      loading="eager"
      decoding="async"
    />
  );
}
