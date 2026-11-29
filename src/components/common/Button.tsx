import { type ButtonHTMLAttributes, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/utils/cn";

type Variant = "primary" | "secondary" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

interface BaseProps {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  iconRight?: ReactNode;
  children: ReactNode;
  className?: string;
}

const sizes: Record<Size, string> = {
  sm: "px-5 py-2.5 text-sm",
  md: "px-7 py-3.5 text-sm",
  lg: "px-8 py-4 text-base",
};

const variants: Record<Variant, string> = {
  primary: "btn-primary",
  secondary: "btn-secondary",
  outline: "btn-outline",
  ghost: "btn-ghost",
};

function classesFor(variant: Variant, size: Size, className?: string) {
  return cn(variants[variant], sizes[size], className);
}

/** Polymorphic button: renders as <button>, internal <Link>, or external <a>. */
export function Button({
  variant = "primary",
  size = "md",
  icon,
  iconRight,
  children,
  className,
  to,
  href,
  ...rest
}: BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { to?: string; href?: string }) {
  const reduce = useReducedMotion();
  const cls = classesFor(variant, size, className);
  const content = (
    <>
      {icon}
      <span>{children}</span>
      {iconRight}
    </>
  );

  const inner = reduce ? (
    <span className={cls}>{content}</span>
  ) : (
    <motion.span
      className={cls}
      whileHover={{ y: -2 }}
      whileTap={{ y: 0, scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 22 }}
    >
      {content}
    </motion.span>
  );

  if (to) {
    return (
      <Link to={to} className="inline-flex">
        {inner}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className="inline-flex" {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>
        {inner}
      </a>
    );
  }
  return (
    <button className="inline-flex" {...rest}>
      {inner}
    </button>
  );
}
