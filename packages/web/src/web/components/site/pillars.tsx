import { Clock8, Flame, Wheat } from "lucide-react";
import { Reveal } from "./reveal";

const pillars = [
  {
    icon: Clock8,
    title: "48 hodin",
    text: "Těsto zraje dva dny v chladu. Proto je kraj lehký a nenadýmá.",
  },
  {
    icon: Flame,
    title: "450 °C",
    text: "Kupolová pec na bukové dřevo. Pizza je hotová za devadesát vteřin.",
  },
  {
    icon: Wheat,
    title: "Mouka Caputo",
    text: "Rajčata San Marzano, mozzarella fior di latte, olivový olej z Puglie.",
  },
];

export function Pillars() {
  return (
    <section className="grain relative border-y border-cream/10 bg-char-2">
      <div className="mx-auto grid max-w-[1200px] gap-px px-6 md:grid-cols-3 md:px-12">
        {pillars.map((p, i) => (
          <Reveal
            key={p.title}
            delay={i * 0.1}
            className="relative py-12 md:px-8 md:py-16 md:first:pl-0 md:last:pr-0"
          >
            {i > 0 && <span className="absolute -left-px top-10 hidden h-[calc(100%-5rem)] w-px bg-cream/12 md:block" />}
            <p.icon className="h-6 w-6 text-brick" strokeWidth={1.5} />
            <h3 className="mt-5 font-display text-3xl font-semibold tracking-tight text-cream">{p.title}</h3>
            <p className="mt-2.5 max-w-xs text-sm leading-relaxed text-cream/60">{p.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
