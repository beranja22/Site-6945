import { Eyebrow, Reveal } from "./reveal";

const shots = [
  { src: "/images/stul-pizzy.jpg", alt: "Stůl plný pizz shora", span: "md:col-span-2 md:row-span-2", ratio: "aspect-[4/3]" },
  { src: "/images/interier.jpg", alt: "Interiér pizzerie s teplým světlem", span: "", ratio: "aspect-[3/4]" },
  { src: "/images/pizza-prkynko.jpg", alt: "Pizza na dřevěném prkénku", span: "", ratio: "aspect-[3/4]" },
  { src: "/images/interier-2.jpg", alt: "Posezení u okna", span: "md:col-span-2", ratio: "aspect-[16/9]" },
  { src: "/images/margherita.jpg", alt: "Margherita z pece", span: "", ratio: "aspect-square" },
  { src: "/images/pec-ohen.jpg", alt: "Plameny v kupolové peci", span: "", ratio: "aspect-square" },
];

export function Gallery() {
  return (
    <section id="galerie" className="relative bg-cream-2 text-char">
      <div className="mx-auto max-w-[1200px] px-6 py-24 md:px-12 md:py-36">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Reveal>
              <Eyebrow tone="cream">U nás v podniku</Eyebrow>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-6 font-display text-[clamp(2.2rem,5.5vw,4rem)] font-semibold leading-[1] tracking-tight">
                Galerie
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.14}>
            <p className="max-w-sm text-sm leading-relaxed text-char/60">
              Dvacet osm míst uvnitř, dvanáct na zahrádce ve dvoře. Pec vidíte od většiny stolů —
              děti u ní stráví půlku večera.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {shots.map((s, i) => (
            <Reveal key={s.src} delay={(i % 3) * 0.07} className={s.span}>
              <figure className={`group h-full overflow-hidden bg-char/10 ${s.span ? "" : ""}`}>
                <img
                  src={s.src}
                  alt={s.alt}
                  loading="lazy"
                  className={`h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105 ${s.ratio}`}
                />
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
