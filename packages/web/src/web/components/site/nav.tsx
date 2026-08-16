import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { info } from "../../lib/restaurant";

const links = [
  { href: "#o-nas", label: "O nás" },
  { href: "#menu", label: "Menu" },
  { href: "#galerie", label: "Galerie" },
  { href: "#kontakt", label: "Kontakt" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-char/92 backdrop-blur-md shadow-[0_1px_0_rgba(244,233,216,0.12)]" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-6 py-4 md:px-12">
        <a href="#top" className="group flex items-baseline gap-2.5">
          <span className="font-display text-2xl font-semibold tracking-tight text-cream md:text-[28px]">
            U Mikeše
          </span>
          <span className="hidden text-[10px] uppercase tracking-[0.3em] text-sand sm:block">Pizzeria</span>
        </a>

        <nav className="hidden items-center gap-9 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative text-sm text-cream/80 transition-colors hover:text-cream after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-brick after:transition-all hover:after:w-full"
            >
              {l.label}
            </a>
          ))}
          <a
            href={info.phoneHref}
            className="inline-flex items-center gap-2 rounded-full bg-brick px-5 py-2.5 text-sm font-medium text-cream transition-all hover:-translate-y-0.5 hover:bg-[#a93a24] hover:shadow-[0_10px_28px_-12px_rgba(192,68,43,0.9)]"
          >
            <Phone className="h-4 w-4" />
            Rezervovat stůl
          </a>
        </nav>

        <button
          type="button"
          aria-label={open ? "Zavřít menu" : "Otevřít menu"}
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center border border-cream/25 text-cream md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-cream/10 bg-char/97 px-6 pb-6 pt-2 backdrop-blur-md md:hidden">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block border-b border-cream/10 py-3.5 font-display text-xl text-cream"
            >
              {l.label}
            </a>
          ))}
          <a
            href={info.phoneHref}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brick px-5 py-3 font-medium text-cream"
          >
            <Phone className="h-4 w-4" />
            {info.phone}
          </a>
        </div>
      )}
    </header>
  );
}
