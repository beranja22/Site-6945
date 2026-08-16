import { Facebook, Instagram, Phone } from "lucide-react";
import { info } from "../../lib/restaurant";

export function Footer() {
  return (
    <footer className="grain relative bg-char">
      <div className="mx-auto max-w-[1200px] px-6 py-16 md:px-12 md:py-20">
        <div className="flex flex-col gap-10 border-b border-cream/12 pb-12 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="font-display text-4xl font-semibold tracking-tight text-cream md:text-5xl">
              U Mikeše
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-cream/55">
              {info.street}, {info.city}. Pizza z pece na dřevo od roku 2012.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={info.phoneHref}
              className="inline-flex items-center gap-2 rounded-full bg-brick px-6 py-3 text-sm font-medium text-cream transition-all hover:-translate-y-0.5 hover:bg-[#a93a24]"
            >
              <Phone className="h-4 w-4" />
              Rezervovat
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/25 text-cream/80 transition-colors hover:border-cream hover:text-cream"
            >
              <Instagram className="h-4.5 w-4.5" />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/25 text-cream/80 transition-colors hover:border-cream hover:text-cream"
            >
              <Facebook className="h-4.5 w-4.5" />
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-8 text-xs text-cream/40 md:flex-row md:items-center md:justify-between">
          <span>© {new Date().getFullYear()} Pizzeria U Mikeše · IČO 24680135</span>
          <div className="flex gap-6">
            <a href="#menu" className="transition-colors hover:text-cream">
              Menu
            </a>
            <a href="#kontakt" className="transition-colors hover:text-cream">
              Kontakt
            </a>
            <a href={`mailto:${info.email}`} className="transition-colors hover:text-cream">
              {info.email}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
