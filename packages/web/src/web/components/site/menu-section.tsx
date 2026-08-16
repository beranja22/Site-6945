import { menu, type MenuItem } from "../../lib/restaurant";
import { Eyebrow, Reveal } from "./reveal";

function Row({ item, className = "" }: { item: MenuItem; className?: string }) {
  return (
    <li className={`group flex items-baseline gap-3 py-4 ${className}`}>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1.5">
          <h4 className="font-display text-lg font-semibold tracking-tight text-cream transition-colors group-hover:text-ember md:text-xl">
            {item.name}
          </h4>
          {item.tags?.map((t) => (
            <span
              key={t}
              className="rounded-full border border-cream/25 px-2.5 py-0.5 text-[10px] uppercase tracking-[0.16em] text-cream/60"
            >
              {t}
            </span>
          ))}
        </div>
        <p className="mt-1 text-sm leading-relaxed text-cream/50">{item.desc}</p>
      </div>
      <div className="dotted-lead hidden h-3 flex-1 self-end text-cream/25 sm:block" />
      <div className="shrink-0 font-display text-lg font-semibold text-cream md:text-xl">
        {item.price} <span className="text-sm font-medium text-cream/45">Kč</span>
      </div>
    </li>
  );
}

export function MenuSectionBlock() {
  const [pizza, ...rest] = menu;

  return (
    <section id="menu" className="grain relative bg-char">
      <div className="absolute inset-x-0 top-0 h-px bg-cream/10" />
      <div className="mx-auto max-w-[1200px] px-6 py-24 md:px-12 md:py-36">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Reveal>
              <Eyebrow>Jídelní lístek</Eyebrow>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-6 font-display text-[clamp(2.2rem,5.5vw,4rem)] font-semibold leading-[1] tracking-tight text-cream">
                Co pečeme
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.14}>
            <p className="max-w-xs text-sm leading-relaxed text-cream/55">
              {pizza.note} Lístek měníme podle sezóny — na tabuli u baru najdete týdenní speciál.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-14">
          <h3 className="mb-2 font-display text-2xl font-semibold text-ember">{pizza.title}</h3>
          <ul className="grid md:grid-cols-2 md:gap-x-16">
            {pizza.items.map((item) => (
              <Row key={item.name} item={item} className="border-b border-cream/10" />
            ))}
          </ul>
        </Reveal>

        <div className="mt-20 grid gap-14 md:grid-cols-3 md:gap-12">
          {rest.map((section, i) => (
            <Reveal key={section.id} delay={i * 0.08}>
              <h3 className="mb-1 font-display text-2xl font-semibold text-ember">{section.title}</h3>
              {section.note && <p className="mb-2 text-xs text-cream/45">{section.note}</p>}
              <ul className="divide-y divide-cream/10">
                {section.items.map((item) => (
                  <Row key={item.name} item={item} />
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-16 border-t border-cream/10 pt-6 text-xs leading-relaxed text-cream/40">
            Informace o alergenech vám rádi sdělíme u stolu. Ceny jsou uvedeny včetně DPH. Platíme
            kartou i hotově, stravenkové karty přijímáme.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
