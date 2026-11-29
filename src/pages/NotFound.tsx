import { Home, ArrowLeft } from "lucide-react";
import { Button } from "@/components/common/Button";

export default function NotFound() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-navy-radial px-6 text-center text-white">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-20" />
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-royal/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />

      <div className="relative">
        <img src="/logo.png" alt="TEES British Academy" className="mx-auto h-20 w-auto object-contain drop-shadow-lg" />
        <p className="mt-8 font-display text-7xl font-bold text-gradient-gold sm:text-8xl">404</p>
        <h1 className="mt-4 font-sans text-2xl font-bold text-white">Page not found</h1>
        <p className="mx-auto mt-3 max-w-md text-white/70">
          The page you're looking for doesn't exist or has moved.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button to="/" variant="primary" icon={<Home className="h-5 w-5" />}>Back to Home</Button>
          <Button to="/contact" variant="secondary" icon={<ArrowLeft className="h-5 w-5" />}>Contact Us</Button>
        </div>
      </div>
    </section>
  );
}
