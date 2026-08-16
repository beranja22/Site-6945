import { motion } from "motion/react";
import { ArrowDown, Flame, Phone } from "lucide-react";
import { info } from "../../lib/restaurant";

const rise = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, delay: 0.15 + i * 0.09, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export function Hero() {
  return (
    <section id="top" className="grain relative min-h-[100svh] overflow-hidden bg-char">
      <div className="absolute inset-0">
        <img
          src="/images/hero-pec.jpg"
          alt="Pizza vytažená z pece na dřevo"
          className="kenburns h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-char via-char/55 to-char/80" />
        <div className="absolute inset-0 bg-[radial-gradient(70%_50%_at_50%_38%,rgba(232,132,42,0.22),transparent_70%)]" />
      </div>

      <div className="relative mx-auto flex min-h-[100svh] max-w-[1200px] flex-col justify-end px-6 pb-16 pt-32 md:px-12 md:pb-24">
        <motion.div initial="hidden" animate="show" className="max-w-3xl">
          <motion.div custom={0} variants={rise} className="mb-7 flex items-center gap-3">
            <Flame className="h-4 w-4 text-ember" />
            <span className="text-[11px] uppercase tracking-[0.32em] text-cream/70">
              Praha 5 — Smíchov · od roku 2012
            </span>
          </motion.div>

          <motion.h1
            custom={1}
            variants={rise}
            className="font-display text-[clamp(3rem,9vw,6.5rem)] font-semibold leading-[0.92] tracking-tight text-cream"
          >
            Pizza z pece
            <br />
            na <span className="italic text-ember">dřevo</span>.
          </motion.h1>

          <motion.p
            custom={2}
            variants={rise}
            className="mt-7 max-w-xl text-base leading-relaxed text-cream/75 md:text-lg"
          >
            Těsto kvašené 48 hodin, rajčata San Marzano, fior di latte a 90 vteřin v peci rozpálené
            na 450 °C. Nic víc k tomu netřeba.
          </motion.p>

          <motion.div custom={3} variants={rise} className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={info.phoneHref}
              className="inline-flex items-center gap-2.5 rounded-full bg-brick px-7 py-3.5 font-medium text-cream transition-all hover:-translate-y-0.5 hover:bg-[#a93a24] hover:shadow-[0_16px_40px_-16px_rgba(192,68,43,1)]"
            >
              <Phone className="h-4 w-4" />
              Rezervovat na {info.phone}
            </a>
            <a
              href="#menu"
              className="inline-flex items-center gap-2.5 rounded-full border border-cream/30 px-7 py-3.5 font-medium text-cream transition-colors hover:border-cream hover:bg-cream/5"
            >
              Prohlédnout menu
            </a>
          </motion.div>

          <motion.div
            custom={4}
            variants={rise}
            className="mt-14 flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-cream/45"
          >
            <ArrowDown className="h-4 w-4 animate-bounce" />
            Dnes pečeme do 22:00
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
