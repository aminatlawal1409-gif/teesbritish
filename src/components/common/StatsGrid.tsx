import { stats } from "@/data/stats";
import { AnimatedCounter } from "@/components/common/AnimatedCounter";
import { cn } from "@/utils/cn";

interface StatsGridProps {
  variant?: "default" | "onDark" | "card";
  className?: string;
  columns?: 2 | 4;
}

/** Reusable animated statistics grid. Counts up when scrolled into view. */
export function StatsGrid({ variant = "default", className, columns = 4 }: StatsGridProps) {
  const onDark = variant === "onDark";
  const card = variant === "card";
  const gridCols =
    columns === 2 ? "grid-cols-2" : "grid-cols-2 sm:grid-cols-4";

  const content = (
    <div className={cn("grid gap-4", gridCols, className)}>
      {stats.map((s) => (
        <div
          key={s.id}
          className={cn(
            "flex flex-col gap-1.5 rounded-2xl p-5",
            card && "border border-navy/[0.06] bg-white shadow-card",
            !card && onDark && "border border-white/10 bg-white/5",
            !card && !onDark && "border border-navy/[0.06]"
          )}
        >
          <div
            className={cn(
              "font-sans text-3xl font-extrabold tracking-tight lg:text-4xl",
              onDark ? "text-white" : "text-navy"
            )}
          >
            <AnimatedCounter value={s.value} suffix={s.suffix} prefix={s.prefix} />
          </div>
          <div
            className={cn(
              "text-xs font-semibold uppercase tracking-wide",
              onDark ? "text-gold" : "text-ink-soft"
            )}
          >
            {s.label}
          </div>
        </div>
      ))}
    </div>
  );

  return content;
}
