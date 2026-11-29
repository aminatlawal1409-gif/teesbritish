import { Link } from "react-router-dom";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Youtube, Clock } from "lucide-react";
import { company } from "@/data/company";
import { footerQuickLinks } from "@/data/navigation";
import { Logo } from "@/components/common/Logo";

const socials = [
  { label: "Facebook", href: company.social.facebook, Icon: Facebook },
  { label: "Instagram", href: company.social.instagram, Icon: Instagram },
  { label: "YouTube", href: company.social.youtube, Icon: Youtube },
  { label: "LinkedIn", href: company.social.linkedin, Icon: Linkedin },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-navy-900 text-white">
      {/* decorative top accent */}
      <div className="h-1 w-full bg-gold-gradient" />
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-30" />
      <div className="pointer-events-none absolute -right-20 top-10 h-72 w-72 rounded-full bg-royal/30 blur-3xl" />
      <div className="pointer-events-none absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />

      <div className="section-shell relative py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <Logo size={64} />
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/65">
              {company.about}
            </p>
            <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-gold/10 px-4 py-2 text-sm font-semibold text-gold ring-1 ring-gold/20">
              {company.motto}
            </p>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-white/90">Quick Links</h3>
            <ul className="mt-5 space-y-3">
              {footerQuickLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    to={l.href}
                    className="text-sm text-white/65 transition-colors hover:text-gold"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-white/90">Contact</h3>
            <ul className="mt-5 space-y-4 text-sm text-white/70">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>{company.contact.address}</span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <a href={`tel:${company.contact.phone.replace(/\s/g, "")}`} className="hover:text-gold">
                  {company.contact.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <a href={`mailto:${company.contact.email}`} className="break-all hover:text-gold">
                  {company.contact.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>{company.contact.officeHours}</span>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-white/90">Follow Us</h3>
            <p className="mt-5 text-sm text-white/65">
              Stay connected with school life, news and events.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-white/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/40 hover:bg-gold/10 hover:text-gold"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm text-white/55 sm:flex-row">
          <p>© {year} TEES British Academy. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="transition-colors hover:text-gold">Privacy Policy</a>
            <a href="#" className="transition-colors hover:text-gold">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
