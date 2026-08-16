import { Mail, MapPin, Phone } from "lucide-react";
import { hours, info } from "../../lib/restaurant";
import { Eyebrow, Reveal } from "./reveal";

const todayIndex = () => {
  const d = new Date().getDay(); // 0 = neděle
  if (d === 1) return 0;
  if (d >= 2 && d <= 4) return 1;
  if (d === 5) return 2;
  if (d === 6) return 3;
  return 4;
};

export function Contact() {
  const today = todayIndex();

  return (
    <section id="kontakt" className="relative bg-cream text-char">
      <div className="mx-auto max-w-[1200px] px-6 py-24 md:px-12 md:py-36">
        <div className="grid gap-14 md:grid-cols-[1fr_1.1fr] md:gap-20">
          <div>
            <Reveal>
              <Eyebrow tone="cream">Kde nás najdete</Eyebrow>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-6 font-display text-[clamp(2.2rem,5.5vw,4rem)] font-semibold leading-[1] tracking-tight">
                Stavte se
              </h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="mt-6 max-w-md text-[15px] leading-[1.85] text-char/70">
                Rezervace bereme telefonicky do 21:00, na větší skupiny nad šest lidí nám raději
                napište e-mail. Bez rezervace to jde taky — u baru se vždycky něco uvolní.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-10 space-y-5">
                <a href={info.phoneHref} className="group flex items-start gap-4">
                  <Phone className="mt-1 h-5 w-5 text-brick" strokeWidth={1.6} />
                  <span>
                    <span className="block text-[11px] uppercase tracking-[0.22em] text-char/45">Telefon</span>
                    <span className="font-display text-xl font-semibold group-hover:text-brick">
                      {info.phone}
                    </span>
                  </span>
                </a>
                <a href={`mailto:${info.email}`} className="group flex items-start gap-4">
                  <Mail className="mt-1 h-5 w-5 text-brick" strokeWidth={1.6} />
                  <span>
                    <span className="block text-[11px] uppercase tracking-[0.22em] text-char/45">E-mail</span>
                    <span className="font-display text-xl font-semibold group-hover:text-brick">
                      {info.email}
                    </span>
                  </span>
                </a>
                <a
                  href={info.mapLink}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-start gap-4"
                >
                  <MapPin className="mt-1 h-5 w-5 text-brick" strokeWidth={1.6} />
                  <span>
                    <span className="block text-[11px] uppercase tracking-[0.22em] text-char/45">Adresa</span>
                    <span className="font-display text-xl font-semibold group-hover:text-brick">
                      {info.street}
                    </span>
                    <span className="block text-sm text-char/60">{info.city}</span>
                  </span>
                </a>
              </div>
            </Reveal>
          </div>

          <div>
            <Reveal delay={0.1}>
              <div className="border border-char/15 bg-cream-2/60 p-7 md:p-9">
                <h3 className="font-display text-2xl font-semibold">Otevírací doba</h3>
                <ul className="mt-5 divide-y divide-char/10">
                  {hours.map((h, i) => (
                    <li
                      key={h.day}
                      className={`flex items-baseline justify-between gap-4 py-3 ${
                        i === today ? "text-char" : "text-char/60"
                      }`}
                    >
                      <span className="flex items-center gap-2.5 text-sm">
                        {i === today && <span className="h-1.5 w-1.5 rounded-full bg-brick" />}
                        {h.day}
                      </span>
                      <span className="dotted-lead hidden h-3 flex-1 self-end text-char/25 sm:block" />
                      <span className={`text-sm ${i === today ? "font-medium" : ""}`}>{h.time}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-xs leading-relaxed text-char/50">
                  Kuchyň zavírá 45 minut před koncem. Zahrádka ve dvoře otevřená za sucha do 22:00.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="mt-6 aspect-[16/10] overflow-hidden border border-char/15 grayscale-[0.25]">
                <iframe
                  title="Mapa — U Mikeše"
                  src={info.mapEmbed}
                  className="h-full w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
