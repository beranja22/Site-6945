import { Eyebrow, Reveal } from "./reveal";

export function About() {
  return (
    <section id="o-nas" className="relative bg-cream text-char">
      <div className="mx-auto grid max-w-[1200px] items-center gap-14 px-6 py-24 md:grid-cols-[1.05fr_1fr] md:gap-20 md:px-12 md:py-40">
        <Reveal className="relative">
          <div className="relative aspect-[4/5] overflow-hidden">
            <img
              src="/images/testo.jpg"
              alt="Ruce pizzaiola formující těsto"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="absolute -bottom-8 -right-4 hidden w-56 border-8 border-cream sm:block md:-right-10 md:w-64">
            <img
              src="/images/pec-ohen.jpg"
              alt="Oheň v peci na dřevo"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="absolute -left-3 -top-6 hidden font-display text-[7rem] font-semibold leading-none text-brick/12 md:block">
            2012
          </div>
        </Reveal>

        <div>
          <Reveal>
            <Eyebrow tone="cream">Naše kuchyně</Eyebrow>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-6 font-display text-[clamp(2.2rem,5vw,3.6rem)] font-semibold leading-[1.02] tracking-tight">
              Malá pizzerie
              <br />s velkou pecí.
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-7 text-[15px] leading-[1.85] text-char/75 md:text-base">
              U Mikeše začalo v roce 2012 jako jedna pec, čtyři stoly a rozhodnutí nedělat kompromisy
              v surovinách. Od té doby se toho moc nezměnilo — přibyla jen zahrádka a fronta v pátek
              večer.
            </p>
          </Reveal>
          <Reveal delay={0.22}>
            <p className="mt-5 text-[15px] leading-[1.85] text-char/75 md:text-base">
              Těsto zaděláváme každé ráno a necháváme ho odpočívat dva dny. Mouku vozíme z Neapole,
              zeleninu bereme z Holešovické tržnice, šunku od řezníka Hejtmánka z Nuslí. Sýry krájíme
              ručně, omáčku neprocezujeme — patří do ní i kus rajčete.
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="mt-10 flex flex-wrap gap-x-12 gap-y-6 border-t border-char/12 pt-8">
              <div>
                <div className="font-display text-4xl font-semibold">14</div>
                <div className="mt-1 text-[11px] uppercase tracking-[0.22em] text-char/50">let u pece</div>
              </div>
              <div>
                <div className="font-display text-4xl font-semibold">90 s</div>
                <div className="mt-1 text-[11px] uppercase tracking-[0.22em] text-char/50">v peci</div>
              </div>
              <div>
                <div className="font-display text-4xl font-semibold">4,8</div>
                <div className="mt-1 text-[11px] uppercase tracking-[0.22em] text-char/50">hodnocení Google</div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
