import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/utils/cn";

interface SealBadgeProps {
  text?: string;
  size?: number;
  className?: string;
  /** Slowly rotate the outer ring. */
  spin?: boolean;
}

/**
 * Decorative gold circular seal with curved text and a centred star emblem.
 * Used as a floating badge on the hero and other feature compositions.
 */
export function SealBadge({
  text = "Excellence in Education",
  size = 140,
  className,
  spin = true,
}: SealBadgeProps) {
  const reduce = useReducedMotion();
  const id = "seal-path";

  return (
    <div
      className={cn("relative grid place-items-center", className)}
      style={{ width: size, height: size }}
      role="img"
      aria-label="Excellence in Education seal"
    >
      <motion.div
        className="absolute inset-0"
        animate={spin && !reduce ? { rotate: 360 } : undefined}
        transition={spin && !reduce ? { duration: 26, repeat: Infinity, ease: "linear" } : undefined}
      >
        <svg viewBox="0 0 100 100" className="h-full w-full">
          <defs>
            <linearGradient id="seal-gold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#FBD66B" />
              <stop offset="1" stopColor="#D89A12" />
            </linearGradient>
            <path
              id={id}
              d="M50,50 m-40,0 a40,40 0 1,1 80,0 a40,40 0 1,1 -80,0"
              fill="none"
            />
          </defs>
          <circle cx="50" cy="50" r="48" fill="#071B55" />
          <circle cx="50" cy="50" r="48" fill="none" stroke="url(#seal-gold)" strokeWidth="1.5" />
          <circle cx="50" cy="50" r="40" fill="none" stroke="url(#seal-gold)" strokeWidth="0.75" opacity="0.6" />
          <text className="seal-text" fill="url(#seal-gold)">
            <textPath href={`#${id}`} startOffset="0%">
              {text.toUpperCase()}  •  {text.toUpperCase()}  •
            </textPath>
          </text>
        </svg>
      </motion.div>

      {/* Centre emblem */}
      <div className="absolute flex h-14 w-14 items-center justify-center rounded-full bg-gold-gradient shadow-glow-gold">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 2l2.9 6.2 6.8.8-5 4.6 1.3 6.7L12 17.8 6 20.3l1.3-6.7-5-4.6 6.8-.8L12 2z"
            fill="#071B55"
          />
        </svg>
      </div>
    </div>
  );
}
