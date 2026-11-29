import { useState } from "react";
import { cn } from "@/utils/cn";

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: "eager" | "lazy";
  /** Optional small label shown over the gradient fallback. */
  fallbackLabel?: string;
}

/**
 * Image with a branded gradient + crest placeholder shown while loading and
 * whenever a source fails to load. Guarantees the layout never shows a broken
 * image icon, even if a remote photo is unavailable.
 */
export function SmartImage({
  src,
  alt,
  className,
  imgClassName,
  loading = "lazy",
  fallbackLabel,
}: SmartImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <div className={cn("relative overflow-hidden bg-navy-gradient", className)}>
      {/* Placeholder / fallback layer */}
      {(failed || !loaded) && (
        <div className="absolute inset-0 flex items-center justify-center bg-navy-gradient">
          <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" />
          <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-gold/20 text-gold">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M3 7l9-4 9 4-9 4-9-4z"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path
                d="M7 9v5c0 1.7 2.2 3 5 3s5-1.3 5-3V9"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          {fallbackLabel && (
            <span className="absolute bottom-3 left-0 right-0 text-center text-[0.7rem] font-semibold uppercase tracking-widest text-white/60">
              {fallbackLabel}
            </span>
          )}
        </div>
      )}

      {!failed && (
        <img
          src={src}
          alt={alt}
          loading={loading}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={cn(
            "h-full w-full object-cover transition-opacity duration-700 ease-smooth",
            loaded ? "opacity-100" : "opacity-0",
            imgClassName
          )}
        />
      )}
    </div>
  );
}
