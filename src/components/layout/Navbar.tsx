import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import { navLinks } from "@/data/navigation";
import { useScrolled } from "@/hooks/useScrollPosition";
import { cn } from "@/utils/cn";
import { Logo } from "@/components/common/Logo";
import { Button } from "@/components/common/Button";

export function Navbar() {
  const scrolled = useScrolled(24);
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  // Transparent over the hero only on the home page at the very top.
  const solid = scrolled || !isHome;

  // Close mobile menu on route change.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-smooth",
        solid
          ? "bg-navy/95 backdrop-blur-md shadow-soft-lg border-b border-white/10"
          : "bg-transparent"
      )}
    >
      <div className="section-shell flex h-[4.5rem] items-center justify-between gap-4 lg:h-[5rem]">
        <Link to="/" aria-label="TEES British Academy home" className="rounded-xl">
          <Logo size={48} variant="onDark" />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <NavLink to={link.href} end={link.href === "/"}>
                  {({ isActive }) => (
                    <span
                      className={cn(
                        "relative inline-flex items-center px-3.5 py-2 text-sm font-semibold transition-colors",
                        isActive ? "text-gold" : "text-white/80 hover:text-white"
                      )}
                    >
                      {link.label}
                      <span
                        className={cn(
                          "absolute -bottom-0.5 left-3.5 right-3.5 h-0.5 rounded-full bg-gold transition-all duration-300 ease-smooth",
                          isActive ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"
                        )}
                      />
                    </span>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden lg:block">
          <Button to="/admissions" variant="primary" size="sm" iconRight={<ArrowRight className="h-4 w-4" />}>
            Apply Now
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white backdrop-blur-md transition hover:bg-white/10 lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden"
          >
            <div className="mx-4 mb-4 overflow-hidden rounded-3xl border border-white/10 bg-navy-900/98 p-3 shadow-soft-lg backdrop-blur-xl">
              <ul className="flex flex-col">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <NavLink to={link.href} end={link.href === "/"}>
                      {({ isActive }) => (
                        <span
                          className={cn(
                            "flex items-center justify-between rounded-2xl px-4 py-3.5 text-base font-semibold transition-colors",
                            isActive
                              ? "bg-gold/15 text-gold"
                              : "text-white/85 hover:bg-white/5 hover:text-white"
                          )}
                        >
                          {link.label}
                          <ArrowRight className="h-4 w-4 opacity-50" />
                        </span>
                      )}
                    </NavLink>
                  </li>
                ))}
              </ul>
              <div className="mt-3 px-1 pb-1">
                <Button to="/admissions" variant="primary" className="w-full" iconRight={<ArrowRight className="h-4 w-4" />}>
                  Apply Now
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
